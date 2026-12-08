// AI 时代人格态度倾向测试（AITI v3）前端交互与海报生成逻辑

(function () {
  const STORAGE_KEY = 'aiti_progress_v3';
  const OPTION_LABELS = ['A', 'B', 'C', 'D'];

  const state = {
    mode: 'full', // 'full' | 'quick'
    currentIdx: 0,
    answers: {},
    inQuiz: false,
    lastResult: null,
    activeCampFilter: 'all',
    isAdvancing: false
  };

  const $ = (id) => document.getElementById(id);

  function activeQuestions() {
    return window.AITI.Engine.getQuestions(state.mode);
  }

  function showView(viewId) {
    ['viewLanding', 'viewQuiz', 'viewResult'].forEach((id) => {
      $(id).classList.toggle('active', id === viewId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mode: state.mode,
          currentIdx: state.currentIdx,
          answers: state.answers,
          inQuiz: state.inQuiz
        })
      );
    } catch (_) {}
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.answers === 'object') return parsed;
    } catch (_) {}
    return null;
  }

  function clearProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  // ==================== 首页渲染 ====================
  function renderLandingModules() {
    const { MODULES, DIMENSIONS } = window.AITI;
    const container = $('modulesPreview');
    container.innerHTML = MODULES.map((m, idx) => {
      const dims = DIMENSIONS.filter((d) => d.module === m.id);
      return `
        <div class="module-mini-card" style="--mod-color:${m.color}">
          <span class="mod-badge">MODULE 0${idx + 1} · ${m.en}</span>
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
          <div class="module-dim-chips">
            ${dims.map((d) => `<span class="dim-chip">${d.name}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== 答题流程 ====================
  function startQuiz(mode = 'full', forceReset = false) {
    const saved = loadProgress();
    const qs = window.AITI.Engine.getQuestions(mode);
    const canResume =
      !forceReset &&
      saved &&
      saved.mode === mode &&
      Object.keys(saved.answers || {}).length > 0 &&
      Object.keys(saved.answers || {}).length < qs.length;

    state.mode = mode;
    if (canResume) {
      state.answers = saved.answers || {};
      state.currentIdx = Math.min(saved.currentIdx || 0, qs.length - 1);
      showToast('已从上次停下的题目继续');
    } else {
      state.answers = {};
      state.currentIdx = 0;
      clearProgress();
    }

    state.inQuiz = true;
    state.isAdvancing = false;
    saveProgress();
    showView('viewQuiz');
    renderQuestion();
  }

  function renderQuestion() {
    const questions = activeQuestions();
    const q = questions[state.currentIdx];
    const total = questions.length;
    const numStr = String(state.currentIdx + 1).padStart(2, '0');
    const totalStr = String(total).padStart(2, '0');

    $('quizTag').textContent = q.tag;
    $('quizModePill').textContent = state.mode === 'quick' ? '快速版 · 15 题' : '完整版 · 27 题';
    $('quizCounter').textContent = `${numStr} / ${totalStr}`;
    $('quizProgressBar').style.width = `${((state.currentIdx + 1) / total) * 100}%`;
    $('questionIdLabel').textContent = `QUESTION #${numStr}`;
    $('questionPrompt').textContent = q.prompt;

    const picked = state.answers[q.id];
    const optionsEl = $('optionsList');
    optionsEl.innerHTML = q.options
      .map((opt, idx) => {
        const selectedClass = picked === idx ? 'selected' : '';
        return `
          <button class="option-btn ${selectedClass}" type="button" data-idx="${idx}">
            <span class="option-key">${OPTION_LABELS[idx]}</span>
            <span class="option-text">${opt.text}</span>
          </button>
        `;
      })
      .join('');

    optionsEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        chooseOption(Number(btn.dataset.idx));
      });
    });

    $('btnPrevQuestion').disabled = state.currentIdx === 0;
  }

  function chooseOption(optIdx) {
    if (state.isAdvancing) return;
    const questions = activeQuestions();
    const q = questions[state.currentIdx];
    state.answers[q.id] = optIdx;
    saveProgress();

    $('optionsList')
      .querySelectorAll('.option-btn')
      .forEach((btn, idx) => {
        btn.classList.toggle('selected', idx === optIdx);
      });

    state.isAdvancing = true;
    setTimeout(() => {
      state.isAdvancing = false;
      if (state.currentIdx < questions.length - 1) {
        state.currentIdx += 1;
        saveProgress();
        renderQuestion();
      } else {
        finishQuiz();
      }
    }, 180);
  }

  function finishQuiz() {
    state.inQuiz = false;
    clearProgress();
    const result = window.AITI.Engine.evaluate(state.answers, state.mode);
    state.lastResult = result;
    renderResult(result);
    showView('viewResult');
  }

  // ==================== 结果页渲染 ====================
  function fillRelationBtn(btnEl, arch, subtitleText) {
    if (!arch) {
      btnEl.hidden = true;
      return;
    }
    btnEl.hidden = false;
    btnEl.style.setProperty('--pill-color', arch.accent);
    btnEl.innerHTML = `
      <span class="rp-code">${arch.code}</span>
      <span class="rp-name">${arch.name}</span>
      <span class="rp-sub">${subtitleText}</span>
    `;
    btnEl.onclick = () => openArchetypeDetail(arch.id);
  }

  function renderResult(res) {
    const { CAMPS } = window.AITI;
    const p = res.primary;
    const camp = CAMPS[p.camp] || CAMPS.vibe;

    $('viewResult').style.setProperty('--accent', p.accent);

    const quizLabel = res.quizMode === 'quick' ? '快速版 15 题' : '完整版 27 题';
    const modeMap = {
      regular: `常规档案判定 · ${quizLabel}`,
      hidden: `★ 隐藏彩蛋触发 · ${quizLabel}`,
      fallback: `⚡ 兜底档案触发 · ${quizLabel}`
    };

    $('resModeBadge').textContent = modeMap[res.resultMode];
    $('resSignature').textContent = res.signature;
    $('resCampName').textContent = `${camp.badge} · ${camp.name}`;
    $('resCode').textContent = p.code;
    $('resMatchPct').textContent =
      res.resultMode === 'hidden'
        ? '彩蛋命中'
        : res.resultMode === 'fallback'
        ? '超纲样本'
        : `${res.primaryMatchPct}%`;
    $('resName').textContent = p.name;
    $('resTagline').textContent = p.tagline;
    $('resQuote').textContent = `“${p.quote}”`;

    $('resPortrait').textContent = p.portrait;
    $('resSymptoms').innerHTML = p.symptoms.map((s) => `<li>${s}</li>`).join('');
    $('resPrescription').textContent = p.prescription;

    $('resSecondaryHeading').textContent =
      res.resultMode === 'regular'
        ? '你的 B 面潜藏人格'
        : '抛开彩蛋，你的常规底层人格';
    fillRelationBtn(
      $('resSecondaryBtn'),
      res.secondary,
      `契合度 ${res.secondaryMatchPct}% · 点击查看档案`
    );

    $('resTop3Wrap').innerHTML = res.topThree
      .map(
        (item, idx) => `
        <div class="top3-row">
          <span>#${idx + 1} ${item.archetype.name} (${item.archetype.code})</span>
          <strong>${item.matchPct}%</strong>
        </div>
      `
      )
      .join('');

    const allySub = res.allyMatchPct
      ? `同频 ${res.allyMatchPct}% · 聊 AI 最投缘`
      : '聊 AI 最投缘';
    const nemSub = res.nemesisModule
      ? `在「${res.nemesisModule.name}」上最不对付`
      : '饭桌必吵架';
    fillRelationBtn($('resAllyBtn'), res.ally, allySub);
    fillRelationBtn($('resNemesisBtn'), res.nemesis, nemSub);

    const extraBox = $('resExtraHiddenBox');
    if (res.triggeredHidden.length > 1) {
      extraBox.hidden = false;
      $('resExtraHiddenList').innerHTML = res.triggeredHidden
        .map(
          (h) => `
          <button class="relation-pill" type="button" data-arch-id="${h.id}" style="--pill-color:${h.accent}">
            <span class="rp-code">${h.code}</span>
            <span class="rp-name">${h.name}</span>
          </button>
        `
        )
        .join('');
      $('resExtraHiddenList')
        .querySelectorAll('button')
        .forEach((b) => {
          b.addEventListener('click', () => openArchetypeDetail(b.dataset.archId));
        });
    } else {
      extraBox.hidden = true;
    }

    // 仅在本人测出结果后展示个人 12 维特征坐标
    $('resModulesBreakdown').innerHTML = res.moduleStats
      .map(
        (mod) => `
        <div class="mod-box" style="--mod-color:${mod.color}">
          <div class="mod-box-head">
            <h4>${mod.name}</h4>
            <span class="mono-mini">${mod.en}</span>
          </div>
          ${mod.dims
            .map(
              (d) => `
            <div class="dim-row">
              <div class="dim-row-top">
                <strong>${d.name}</strong>
                <span class="level-badge level-${d.level}">${d.level} · ${d.percent}%</span>
              </div>
              <div class="dim-bar-track">
                <div class="dim-bar-fill" style="width:${Math.max(8, d.percent)}%"></div>
              </div>
              <div class="dim-poles">
                <span>${d.lowLabel}</span>
                <span>${d.highLabel}</span>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `
      )
      .join('');
  }

  // ==================== 人格图鉴（不展示底层特征向量） ====================
  function openGallery(initialCamp = 'all') {
    state.activeCampFilter = initialCamp;
    renderGalleryTabs();
    renderGalleryCards();
    $('galleryModal').hidden = false;
  }

  function renderGalleryTabs() {
    const { CAMPS, ARCHETYPES } = window.AITI;
    const tabs = [
      { id: 'all', label: `全部 (${ARCHETYPES.length})` },
      ...Object.values(CAMPS).map((c) => ({
        id: c.id,
        label: `${c.name} (${ARCHETYPES.filter((a) => a.camp === c.id).length})`
      }))
    ];

    $('galleryTabs').innerHTML = tabs
      .map(
        (t) => `
        <button class="tab-btn ${state.activeCampFilter === t.id ? 'active' : ''}" type="button" data-camp="${t.id}">
          ${t.label}
        </button>
      `
      )
      .join('');

    $('galleryTabs')
      .querySelectorAll('.tab-btn')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeCampFilter = btn.dataset.camp;
          renderGalleryTabs();
          renderGalleryCards();
        });
      });
  }

  function renderGalleryCards() {
    const { ARCHETYPES } = window.AITI;
    const list =
      state.activeCampFilter === 'all'
        ? ARCHETYPES
        : ARCHETYPES.filter((a) => a.camp === state.activeCampFilter);

    const kindLabel = {
      regular: '常规原型',
      hidden: '★ 隐藏彩蛋',
      fallback: '⚡ 兜底人格'
    };

    $('galleryGrid').innerHTML = list
      .map(
        (a) => `
        <button class="gallery-card" type="button" data-arch-id="${a.id}" style="--card-accent:${a.accent}">
          <div class="gc-top">
            <span class="gc-code">${a.code}</span>
            <span class="gc-kind">${kindLabel[a.kind] || ''}</span>
          </div>
          <div class="gc-name">${a.name}</div>
          <div class="gc-tagline">${a.tagline}</div>
        </button>
      `
      )
      .join('');

    $('galleryGrid')
      .querySelectorAll('.gallery-card')
      .forEach((card) => {
        card.addEventListener('click', () => openArchetypeDetail(card.dataset.archId));
      });
  }

  function openArchetypeDetail(archId) {
    const { ARCHETYPES, CAMPS } = window.AITI;
    const arch = ARCHETYPES.find((a) => a.id === archId);
    if (!arch) return;
    const camp = CAMPS[arch.camp];

    $('detailCamp').textContent = `${camp.badge} · ${arch.code}`;
    $('detailName').textContent = arch.name;
    $('detailBody').innerHTML = `
      <p style="font-size:16px;font-weight:800;margin:0 0 10px;color:${arch.accent}">${arch.tagline}</p>
      <p style="margin:0 0 14px;padding:10px 14px;background:#F7F3EA;border-left:4px solid ${arch.accent};font-weight:700;font-size:14px;">“${arch.quote}”</p>
      <p style="margin:0 0 16px;font-size:14.5px;line-height:1.8;">${arch.portrait}</p>
      <div class="mono-mini" style="margin-bottom:8px;">确诊症状</div>
      <ul class="symptoms-list" style="--accent:${arch.accent}">
        ${arch.symptoms.map((s) => `<li>${s}</li>`).join('')}
      </ul>
      <div class="prescription-box" style="margin-top:16px;">
        <span class="mono-mini">碳基生存处方</span>
        <p>${arch.prescription}</p>
      </div>
    `;

    $('detailModal').hidden = false;
  }

  // ==================== 文字战报复制 ====================
  function copyShareText() {
    const res = state.lastResult;
    if (!res) return;
    const p = res.primary;
    const modeTag = res.quizMode === 'quick' ? '快速版' : '完整版';
    const text = [
      `【AITI · AI 时代人格态度普查（${modeTag}）】`,
      `我的鉴定结果：${p.code}「${p.name}」`,
      `${p.tagline}`,
      `态度坐标：${res.signature}（${
        res.resultMode === 'regular' ? `契合度 ${res.primaryMatchPct}%` : '特殊档案触发'
      }）`,
      `高频口头禅：“${p.quote}”`,
      `灵魂搭子：${res.ally ? res.ally.name : '-'} ｜ 天生死对头：${res.nemesis ? res.nemesis.name : '-'}`
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('文字战报已复制'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('文字战报已复制');
    } catch (_) {
      showToast('复制失败，请手动截图分享');
    }
    document.body.removeChild(ta);
  }

  // ==================== Canvas 高清海报生成（动态计算高度，无多余留白） ====================
  function splitWrappedLines(ctx, text, maxWidth, maxLines = 10) {
    const chars = Array.from(text);
    const lines = [];
    let line = '';

    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        if (lines.length + 1 >= maxLines) {
          lines.push(line.slice(0, -1) + '…');
          return lines;
        }
        lines.push(line);
        line = chars[i];
      } else {
        line = testLine;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawLines(ctx, lines, x, y, lineHeight) {
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, x, y + idx * lineHeight);
    });
    return y + lines.length * lineHeight;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderPosterDataUrl(res) {
    const { CAMPS } = window.AITI;
    const p = res.primary;
    const camp = CAMPS[p.camp];

    const W = 900;
    const pad = 42;
    const cardW = W - pad * 2;
    const innerX = pad + 44;
    const innerW = cardW - 88;
    const sans = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif';
    const mono = 'ui-monospace, Consolas, Menlo, monospace';

    // 第一遍：精确测量各动态文本行数与总高度，彻底消除块间多余空白
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = 1600;
    const ctx = canvas.getContext('2d');

    ctx.font = `700 24px ${sans}`;
    const taglineLines = splitWrappedLines(ctx, p.tagline, innerW, 3);

    ctx.font = `700 21px ${sans}`;
    const quoteLines = splitWrappedLines(ctx, `“${p.quote}”`, innerW - 44, 2);
    const quoteBoxH = 54 + quoteLines.length * 30 + 18;

    ctx.font = `500 20px ${sans}`;
    const symptomItems = p.symptoms.map((sym) =>
      splitWrappedLines(ctx, sym, innerW - 38, 2)
    );

    ctx.font = `500 20px ${sans}`;
    const prescLines = splitWrappedLines(ctx, p.prescription, innerW - 48, 3);
    const prescBoxH = 54 + prescLines.length * 30 + 20;

    // 计算动态垂直坐标
    const topMetaY = pad + 60;
    const dashY = topMetaY + 30;
    const campY = dashY + 42;
    const stampY = campY + 28;
    const nameY = stampY + 142;
    const taglineY = nameY + 44;
    const quoteBoxY = taglineY + taglineLines.length * 36 + 14;
    const symHeadY = quoteBoxY + quoteBoxH + 42;
    let symCurY = symHeadY + 32;
    symptomItems.forEach((lines) => {
      symCurY += lines.length * 30 + 14;
    });
    const specHeadY = symCurY + 20;
    const specGridY = specHeadY + 24;
    const specBottomY = specGridY + 2 * 68;
    const footY = specBottomY + 24;
    const bottomTextY = footY + prescBoxH + 38;
    const cardH = bottomTextY + 32 - pad;
    const H = cardH + pad * 2;

    // 设定最终精确画布高度并开始绘制
    canvas.height = H;

    // 纸张底色 + 点阵纹理
    ctx.fillStyle = '#F4F0E8';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(23, 23, 26, 0.1)';
    for (let gx = 20; gx < W; gx += 26) {
      for (let gy = 20; gy < H; gy += 26) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }

    // 主档案卡阴影 + 白底
    ctx.fillStyle = '#17171A';
    roundRect(ctx, pad + 8, pad + 8, cardW, cardH, 16);
    ctx.fill();

    ctx.fillStyle = '#FCFBF7';
    ctx.strokeStyle = '#17171A';
    ctx.lineWidth = 4;
    roundRect(ctx, pad, pad, cardW, cardH, 16);
    ctx.fill();
    ctx.stroke();

    // 顶部主题色条
    ctx.save();
    roundRect(ctx, pad, pad, cardW, cardH, 16);
    ctx.clip();
    ctx.fillStyle = p.accent;
    ctx.fillRect(pad, pad, cardW, 14);
    ctx.restore();

    const headText =
      res.quizMode === 'quick'
        ? 'AITI · 态度鉴定档案（快速版）'
        : 'AITI · 硅基纪元态度鉴定档案';

    ctx.fillStyle = '#17171A';
    roundRect(ctx, innerX, topMetaY - 24, 330, 34, 6);
    ctx.fill();
    ctx.fillStyle = '#FCFBF7';
    ctx.font = `700 17px ${mono}`;
    ctx.fillText(headText, innerX + 14, topMetaY - 1);

    ctx.strokeStyle = '#17171A';
    ctx.lineWidth = 2;
    roundRect(ctx, innerX + innerW - 220, topMetaY - 24, 220, 34, 6);
    ctx.stroke();
    ctx.fillStyle = '#17171A';
    ctx.font = `700 16px ${mono}`;
    ctx.textAlign = 'center';
    ctx.fillText(res.signature, innerX + innerW - 110, topMetaY - 1);
    ctx.textAlign = 'left';

    ctx.save();
    ctx.setLineDash([7, 7]);
    ctx.strokeStyle = 'rgba(23,23,26,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(innerX, dashY);
    ctx.lineTo(innerX + innerW, dashY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = p.accent;
    ctx.font = `800 20px ${sans}`;
    ctx.fillText(`${camp.badge} · ${camp.name}`, innerX, campY);

    ctx.save();
    ctx.translate(innerX + 135, stampY + 40);
    ctx.rotate(-0.04);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 5;
    roundRect(ctx, -135, -38, 270, 76, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.accent;
    ctx.font = `900 42px ${mono}`;
    ctx.textAlign = 'center';
    ctx.fillText(p.code, 0, 15);
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#757582';
    ctx.font = `700 18px ${sans}`;
    ctx.fillText(
      res.resultMode === 'regular' ? '原型契合度' : '特殊判定',
      innerX + 305,
      stampY + 28
    );
    ctx.fillStyle = '#17171A';
    ctx.font = `900 40px ${mono}`;
    ctx.fillText(
      res.resultMode === 'regular'
        ? `${res.primaryMatchPct}%`
        : res.resultMode === 'hidden'
        ? 'HIDDEN'
        : '404',
      innerX + 305,
      stampY + 72
    );

    ctx.fillStyle = '#17171A';
    ctx.font = `900 50px ${sans}`;
    ctx.fillText(p.name, innerX, nameY);

    ctx.fillStyle = '#17171A';
    ctx.font = `700 24px ${sans}`;
    drawLines(ctx, taglineLines, innerX, taglineY, 36);

    // 口头禅卡片
    ctx.fillStyle = '#F4F0E8';
    ctx.strokeStyle = '#17171A';
    ctx.lineWidth = 2.5;
    roundRect(ctx, innerX, quoteBoxY, innerW, quoteBoxH, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.accent;
    ctx.fillRect(innerX, quoteBoxY, 8, quoteBoxH);

    ctx.fillStyle = '#757582';
    ctx.font = `700 15px ${mono}`;
    ctx.fillText('OVERHEARD // 高频口头禅', innerX + 26, quoteBoxY + 30);
    ctx.fillStyle = '#17171A';
    ctx.font = `700 21px ${sans}`;
    drawLines(ctx, quoteLines, innerX + 26, quoteBoxY + 64, 30);

    // 确诊症状
    ctx.fillStyle = '#757582';
    ctx.font = `700 16px ${mono}`;
    ctx.fillText('SYMPTOMS // 确诊症状', innerX, symHeadY);

    let sy = symHeadY + 32;
    symptomItems.forEach((lines) => {
      ctx.fillStyle = p.accent;
      roundRect(ctx, innerX, sy - 20, 24, 24, 5);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `900 16px ${sans}`;
      ctx.fillText('✓', innerX + 5, sy - 2);

      ctx.fillStyle = '#17171A';
      ctx.font = `500 20px ${sans}`;
      drawLines(ctx, lines, innerX + 38, sy - 1, 30);
      sy += lines.length * 30 + 14;
    });

    // 四大板块坐标
    ctx.fillStyle = '#757582';
    ctx.font = `700 16px ${mono}`;
    ctx.fillText('SPECTRUM // 你的四大板块坐标', innerX, specHeadY);

    const colW = (innerW - 24) / 2;
    res.moduleStats.forEach((mod, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = innerX + col * (colW + 24);
      const by = specGridY + row * 68;

      ctx.fillStyle = '#17171A';
      ctx.font = `800 19px ${sans}`;
      ctx.fillText(mod.name, bx, by + 20);

      const sig = mod.dims.map((d) => d.level).join('');
      ctx.fillStyle = mod.color;
      ctx.font = `800 17px ${mono}`;
      ctx.textAlign = 'right';
      ctx.fillText(`${sig} · ${mod.avgPct}%`, bx + colW, by + 20);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#17171A';
      ctx.lineWidth = 2;
      roundRect(ctx, bx, by + 32, colW, 16, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = mod.color;
      roundRect(ctx, bx + 2, by + 34, Math.max(16, ((colW - 4) * mod.avgPct) / 100), 12, 6);
      ctx.fill();
    });

    // 碳基生存处方黑条（紧跟在四大板块下方，间距均匀）
    ctx.fillStyle = '#17171A';
    roundRect(ctx, innerX, footY, innerW, prescBoxH, 12);
    ctx.fill();

    ctx.fillStyle = '#FDBA74';
    ctx.font = `700 15px ${mono}`;
    ctx.fillText('PRESCRIPTION // 碳基生存处方', innerX + 24, footY + 32);

    ctx.fillStyle = '#FCFBF7';
    ctx.font = `500 20px ${sans}`;
    drawLines(ctx, prescLines, innerX + 24, footY + 66, 30);

    // 底部搭子与死对头
    ctx.fillStyle = '#757582';
    ctx.font = `700 16px ${sans}`;
    const allyName = res.ally ? `${res.ally.code} ${res.ally.name}` : '-';
    const nemName = res.nemesis ? `${res.nemesis.code} ${res.nemesis.name}` : '-';
    ctx.fillText(`灵魂搭子：${allyName}   ｜   天生死对头：${nemName}`, innerX, bottomTextY);

    return canvas.toDataURL('image/png');
  }

  function openPosterModal() {
    if (!state.lastResult) return;
    const dataUrl = renderPosterDataUrl(state.lastResult);
    $('posterImg').src = dataUrl;
    const dl = $('btnDownloadPoster');
    dl.href = dataUrl;
    dl.download = `AITI-${state.lastResult.primary.code}-${state.lastResult.primary.name}.png`;
    $('posterModal').hidden = false;
  }

  // ==================== 事件绑定与初始化 ====================
  function bindEvents() {
    $('btnHome').addEventListener('click', () => {
      state.inQuiz = false;
      saveProgress();
      showView('viewLanding');
    });

    $('btnStartFull').addEventListener('click', () => startQuiz('full', false));
    $('btnStartQuick').addEventListener('click', () => startQuiz('quick', false));

    $('btnPrevQuestion').addEventListener('click', () => {
      if (state.currentIdx > 0) {
        state.currentIdx -= 1;
        saveProgress();
        renderQuestion();
      }
    });

    $('btnQuitQuiz').addEventListener('click', () => {
      if (confirm('确定要清空当前进度、重新开始吗？')) {
        startQuiz(state.mode, true);
      }
    });

    $('btnRetake').addEventListener('click', () => startQuiz(state.mode, true));
    $('btnCopyText').addEventListener('click', copyShareText);
    $('btnMakePoster').addEventListener('click', openPosterModal);

    $('btnOpenGallery').addEventListener('click', () => openGallery('all'));
    $('btnLandingGallery').addEventListener('click', () => openGallery('all'));
    $('btnResultGallery').addEventListener('click', () => openGallery('all'));

    $('btnCloseGallery').addEventListener('click', () => ($('galleryModal').hidden = true));
    $('btnCloseDetail').addEventListener('click', () => ($('detailModal').hidden = true));
    $('btnClosePoster').addEventListener('click', () => ($('posterModal').hidden = true));
    $('btnClosePoster2').addEventListener('click', () => ($('posterModal').hidden = true));

    ['galleryModal', 'detailModal', 'posterModal'].forEach((id) => {
      $(id).addEventListener('click', (e) => {
        if (e.target === $(id)) $(id).hidden = true;
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('detailModal').hidden) {
          $('detailModal').hidden = true;
          return;
        }
        if (!$('posterModal').hidden) {
          $('posterModal').hidden = true;
          return;
        }
        if (!$('galleryModal').hidden) {
          $('galleryModal').hidden = true;
          return;
        }
      }

      const quizActive = $('viewQuiz').classList.contains('active');
      const modalOpen =
        !$('galleryModal').hidden || !$('detailModal').hidden || !$('posterModal').hidden;
      if (!quizActive || modalOpen) return;

      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const q = activeQuestions()[state.currentIdx];
        if (q && q.options[idx]) chooseOption(idx);
      } else if (e.key === 'Backspace' && state.currentIdx > 0) {
        e.preventDefault();
        state.currentIdx -= 1;
        saveProgress();
        renderQuestion();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderLandingModules();
    bindEvents();

    // 若用户答题中途刷新页面，直接无缝回到上次那道题继续
    const saved = loadProgress();
    if (saved && saved.inQuiz) {
      const mode = saved.mode === 'quick' ? 'quick' : 'full';
      const qs = window.AITI.Engine.getQuestions(mode);
      const count = Object.keys(saved.answers || {}).length;
      if (count > 0 && count < qs.length) {
        state.mode = mode;
        state.answers = saved.answers;
        state.currentIdx = Math.min(saved.currentIdx || 0, qs.length - 1);
        state.inQuiz = true;
        showView('viewQuiz');
        renderQuestion();
      }
    }
  });
})();
