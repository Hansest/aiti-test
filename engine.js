// AI 时代人格态度倾向测试（AITI v3）双模式计分与原型匹配引擎
// 支持 'full'（27 题完整版）与 'quick'（15 题快速版）

(function () {
  window.AITI = window.AITI || {};

  const LEVEL_SIGN = { L: -1, M: 0, H: 1 };
  const CORE_WEIGHT = 1.75;
  const BASE_WEIGHT = 1.0;
  // 最高余弦相似度低于此阈值且未触发隐藏彩蛋时，落入 404 幻觉溢出体
  const FALLBACK_SIM_THRESHOLD = 0.24;

  function getQuestions(mode = 'full') {
    const all = window.AITI.QUESTIONS || [];
    if (mode === 'quick') {
      return all.filter((q) => q.quick);
    }
    return all;
  }

  function scoreToLevel(rawSum, count) {
    if (count <= 1) {
      if (rawSum <= 1) return 'L';
      if (rawSum >= 4) return 'H';
      return 'M';
    }
    // 默认每维 2 题，总分 2~8
    if (rawSum <= 4) return 'L';
    if (rawSum === 5) return 'M';
    return 'H';
  }

  function scoreToCentered(rawSum, count) {
    const min = count * 1;
    const max = count * 4;
    const mid = (min + max) / 2;
    const half = (max - min) / 2;
    return half > 0 ? (rawSum - mid) / half : 0;
  }

  function scoreToPercent(rawSum, count) {
    const min = count * 1;
    const max = count * 4;
    if (max <= min) return 50;
    return Math.round(((rawSum - min) / (max - min)) * 100);
  }

  function evaluate(answers, mode = 'full') {
    const { DIMENSIONS, MODULES, ARCHETYPES } = window.AITI;
    const activeQuestions = getQuestions(mode);

    const rawByDim = {};
    const countByDim = {};
    DIMENSIONS.forEach((d) => {
      rawByDim[d.id] = 0;
      countByDim[d.id] = 0;
    });

    const triggeredHidden = [];

    activeQuestions.forEach((q) => {
      if (!q.hiddenKey && q.dim) {
        countByDim[q.dim] += 1;
      }
      const optIdx = answers[q.id];
      if (optIdx === undefined || optIdx === null) return;
      const opt = q.options[optIdx];
      if (!opt) return;

      if (q.hiddenKey) {
        if (opt.trigger) {
          triggeredHidden.push(opt.trigger);
        }
      } else if (q.dim) {
        rawByDim[q.dim] += opt.score;
      }
    });

    const dimStats = DIMENSIONS.map((d) => {
      const cnt = countByDim[d.id] || 1;
      const defaultMid = cnt * 2.5;
      const raw = rawByDim[d.id] || defaultMid;
      return {
        ...d,
        raw,
        count: cnt,
        level: scoreToLevel(raw, cnt),
        centered: scoreToCentered(raw, cnt),
        percent: scoreToPercent(raw, cnt)
      };
    });

    const dimMap = {};
    dimStats.forEach((ds) => {
      dimMap[ds.id] = ds;
    });

    const signature = MODULES.map((m) =>
      dimStats
        .filter((d) => d.module === m.id)
        .map((d) => d.level)
        .join('')
    ).join('-');

    const regularArchetypes = ARCHETYPES.filter((a) => a.kind === 'regular');
    const ranked = regularArchetypes
      .map((arch) => {
        let dot = 0;
        let userNormSq = 0;
        let archNormSq = 0;
        const coreSet = new Set(arch.coreDims || []);

        DIMENSIONS.forEach((d) => {
          const w = coreSet.has(d.id) ? CORE_WEIGHT : BASE_WEIGHT;
          const u = dimMap[d.id].centered;
          const v = LEVEL_SIGN[arch.vector[d.id]] || 0;
          dot += w * u * v;
          userNormSq += w * u * u;
          archNormSq += w * v * v;
        });

        let cosine = 0;
        if (userNormSq > 1e-6 && archNormSq > 1e-6) {
          cosine = dot / (Math.sqrt(userNormSq) * Math.sqrt(archNormSq));
        }

        const matchPct = Math.max(
          25,
          Math.min(99, Math.round(52 + cosine * 47))
        );

        return {
          archetype: arch,
          cosine,
          matchPct
        };
      })
      .sort((a, b) => b.cosine - a.cosine);

    const bestRegular = ranked[0];
    const secondRegular = ranked[1];
    const thirdRegular = ranked[2];

    const byId = {};
    ARCHETYPES.forEach((a) => {
      byId[a.id] = a;
    });

    let primary = bestRegular.archetype;
    let primaryMatchPct = bestRegular.matchPct;
    let resultMode = 'regular';
    let secondary = secondRegular.archetype;
    let secondaryMatchPct = secondRegular.matchPct;

    if (triggeredHidden.length > 0) {
      const priority = ['HER', 'GPU', 'OUTSRC'];
      const chosenId =
        priority.find((id) => triggeredHidden.includes(id)) || triggeredHidden[0];
      primary = byId[chosenId];
      primaryMatchPct = 99;
      resultMode = 'hidden';
      secondary = bestRegular.archetype;
      secondaryMatchPct = bestRegular.matchPct;
    } else if (bestRegular.cosine < FALLBACK_SIM_THRESHOLD) {
      primary = byId['404'];
      primaryMatchPct = bestRegular.matchPct;
      resultMode = 'fallback';
      secondary = bestRegular.archetype;
      secondaryMatchPct = bestRegular.matchPct;
    }

    // ==================== 动态匹配「天生死对头」与「灵魂搭子」 ====================
    // 1. 死对头：提取用户立场最鲜明（偏离中立最远）的 Top 5 维度，找在这些维度上唱反调且整体余弦为负的人格，
    //    并严格排除主格、B面潜藏人格及常规 Top 3，彻底杜绝「B面 = 死对头」撞车。
    const excludedNem = new Set([
      primary.id,
      secondary.id,
      bestRegular.archetype.id,
      secondRegular.archetype.id
    ]);
    if (thirdRegular) excludedNem.add(thirdRegular.archetype.id);

    const cosMap = {};
    ranked.forEach((item) => {
      cosMap[item.archetype.id] = item.cosine;
    });

    const topSalientDims = [...DIMENSIONS]
      .sort(
        (a, b) =>
          Math.abs(dimMap[b.id].centered) - Math.abs(dimMap[a.id].centered)
      )
      .slice(0, 5);

    const nemCandidates = regularArchetypes
      .filter((arch) => !excludedNem.has(arch.id))
      .map((arch) => {
        let topClash = 0;
        const modClash = {};
        MODULES.forEach((m) => {
          modClash[m.id] = 0;
        });

        topSalientDims.forEach((d) => {
          const u = dimMap[d.id].centered;
          const v = LEVEL_SIGN[arch.vector[d.id]] || 0;
          const c = -u * v; // 正值代表与用户核心立场针锋相对
          topClash += c;
          modClash[d.module] += c;
        });

        const cos = cosMap[arch.id] || 0;
        const score = topClash + -cos * 2.2;
        const topModEntry = Object.entries(modClash).sort((a, b) => b[1] - a[1])[0];
        const clashModule = MODULES.find((m) => m.id === topModEntry[0]) || MODULES[0];

        return {
          archetype: arch,
          score,
          cos,
          clashModule
        };
      });

    // 优先在整体呈负相关（cos < 0）的候选里取冲突分最高者；极端全中立情况则退回全体候选
    const negCandidates = nemCandidates.filter((item) => item.cos < 0);
    const nemPool = negCandidates.length > 0 ? negCandidates : nemCandidates;
    nemPool.sort((a, b) => b.score - a.score);
    const chosenNem = nemPool[0] || null;
    const nemesis = chosenNem ? chosenNem.archetype : null;
    const nemesisModule = chosenNem ? chosenNem.clashModule : null;

    // 2. 灵魂搭子：排除主格、B面潜藏人格与死对头，按用户实际余弦同频度排序，
    //    并给主格设定好的叙事搭子一个温和加成（+0.12），兼顾真实同频与阵营化学反应。
    const excludedAlly = new Set([primary.id, secondary.id]);
    if (nemesis) excludedAlly.add(nemesis.id);

    const allyRanked = ranked
      .filter((item) => !excludedAlly.has(item.archetype.id))
      .map((item) => ({
        archetype: item.archetype,
        score: item.cosine + (item.archetype.id === primary.ally ? 0.12 : 0),
        matchPct: item.matchPct
      }))
      .sort((a, b) => b.score - a.score);

    const chosenAlly = allyRanked[0] || null;
    const ally = chosenAlly ? chosenAlly.archetype : null;

    const moduleStats = MODULES.map((m) => {
      const dims = dimStats.filter((d) => d.module === m.id);
      const avgPct = Math.round(
        dims.reduce((acc, item) => acc + item.percent, 0) / dims.length
      );
      return {
        ...m,
        avgPct,
        dims
      };
    });

    return {
      quizMode: mode,
      questionCount: activeQuestions.length,
      resultMode,
      primary,
      primaryMatchPct,
      secondary,
      secondaryMatchPct,
      bestRegular: bestRegular.archetype,
      bestRegularPct: bestRegular.matchPct,
      topThree: [bestRegular, secondRegular, thirdRegular],
      triggeredHidden: triggeredHidden.map((id) => byId[id]).filter(Boolean),
      signature,
      dimStats,
      moduleStats,
      ally,
      allyMatchPct: chosenAlly ? chosenAlly.matchPct : null,
      nemesis,
      nemesisModule
    };
  }

  window.AITI.Engine = {
    getQuestions,
    evaluate,
    scoreToLevel,
    scoreToCentered,
    scoreToPercent
  };
})();
