(function () {
  const BANK = window.LISAN_BANK || { questions: [] };
  const STUDY = window.LISAN_STUDY || { chapters: [], flashcards: [], pc_drills: [], hints: {} };
  const ALL_QS = BANK.questions || [];
  const CHAPTERS = STUDY.chapters || [];
  const FLASHCARDS = STUDY.flashcards || [];
  const PC_DRILLS = STUDY.pc_drills || [];
  const HINTS = STUDY.hints || {};

  const STORE_Q = 'hit_lisan_26fall_progress_v1';
  const STORE_META = 'hit_lisan_26fall_study_v2';

  const SOURCE_LABELS = {
    all: '全部',
    exam_main: '本部真题/模拟',
    hw_26fall: '26秋作业',
    textbook_example: '教材例题',
    textbook_exercise: '章末习题',
    ppt_example: 'PPT例题',
    exam_old: '旧分科真题',
  };

  const KIND_LABELS = {
    def: '定义',
    thm: '定理/公式',
    pattern: '证明套路',
    trap: '易错辨析',
  };

  const STAGES = [
    { id: 1, title: '阶段一 · 集合、映射、关系与势', date: '12.22 – 12.24', chapters: [1, 2, 3, 4] },
    { id: 2, title: '阶段二 · 图论、树、网络流与平面着色', date: '12.25 – 12.28', chapters: [6, 7, 8, 9] },
    { id: 3, title: '阶段三 · PC 形式证明与近世代数', date: '12.29 – 12.31', chapters: [5, 10] },
    { id: 4, title: '阶段四 · 本部整卷实战与错题回炉', date: '1.1 – 1.3', chapters: [] },
  ];

  const EXAMS = [
    { key: '2025a', label: '2025 秋 A 卷回忆', prefix: 'exam_2025a_' },
    { key: '2024sim', label: '2024 秋本部模拟', prefix: 'exam_2024sim_' },
    { key: '2023a', label: '2023 秋 A 卷', prefix: 'exam_2023a_' },
    { key: '2025wt', label: '2025 秋问天模拟', prefix: 'exam_2025wt_' },
  ];

  let qProg = loadJson(STORE_Q, {});
  let sProg = loadJson(STORE_META, { chDone: {}, fcLevel: {}, pcDone: {} });

  let ui = {
    view: 'roadmap',
    noteCh: 1,
    noteKind: 'all',
    noteSearch: '',
    pcIdx: 0,
    pcStep: 0,
    pcMode: 'step', // 'step' | 'guess'
    pcRevealed: {},
    fcCh: 'all',
    fcIdx: 0,
    fcFlipped: false,
    bankExam: null,
    bankSource: 'all',
    bankCh: 'all',
    bankStatus: 'all',
    bankType: 'all',
    bankSort: 'default',
    bankSearch: '',
    bankPage: 1,
    bankPageSize: 15,
    bankShowAllAns: false,
    drawerTab: 'logic',
    timerSec: 7200,
    timerRunning: false,
  };
  let timerHandle = null;

  function loadJson(k, fb) {
    try { return JSON.parse(localStorage.getItem(k) || 'null') || fb; } catch { return fb; }
  }
  function saveQ() { localStorage.setItem(STORE_Q, JSON.stringify(qProg)); }
  function saveS() { localStorage.setItem(STORE_META, JSON.stringify(sProg)); }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }
  function fmtLines(s) {
    const lines = String(s || '').split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length <= 1) return fmt(s);
    const items = lines.map(raw => {
      const isBullet = /^[-•·]\s+/.test(raw);
      const clean = isBullet ? raw.replace(/^[-•·]\s+/, '') : raw;
      let html = fmt(clean);
      // Subtle highlight for short Chinese lead labels like "公理：" "定理：" "步骤："
      html = html.replace(/^([\u4e00-\u9fffA-Za-z0-9()（）]{1,8}[：:])/, '<span class="note-lead">$1</span>');
      return `<div class="note-line ${isBullet || lines.length >= 3 ? 'is-bullet' : ''}">${html}</div>`;
    });
    return `<div class="note-lines">${items.join('')}</div>`;
  }
  function renderMath(el) {
    if (typeof window.renderMathInElement === 'function' && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    }
  }

  function updateCountdown() {
    const now = new Date();
    let exam = new Date(now.getFullYear(), 0, 4, 9, 0, 0);
    if (now > exam) exam = new Date(now.getFullYear() + 1, 0, 4, 9, 0, 0);
    const days = Math.max(0, Math.ceil((exam - now) / 86400000));
    document.getElementById('countdownBadge').textContent = `距 1.4 考试 ${days} 天`;
  }

  function switchView(v) {
    ui.view = v;
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.view === v));
    document.querySelectorAll('.view').forEach(s => s.classList.toggle('hidden', s.id !== `view-${v}`));
    renderCurrent();
    window.scrollTo(0, 0);
  }

  function jumpToBank({ ch = 'all', source = 'all', search = '', exam = null, status = 'all' }) {
    ui.bankCh = ch;
    ui.bankSource = source;
    ui.bankSearch = search;
    ui.bankExam = exam;
    ui.bankStatus = status;
    ui.bankPage = 1;
    switchView('bank');
  }

  function jumpToNotes(ch) {
    ui.noteCh = Number(ch) || 1;
    ui.noteKind = 'all';
    ui.noteSearch = '';
    switchView('notes');
  }

  // ==================== VIEW 1: ROADMAP ====================
  function renderRoadmap() {
    const el = document.getElementById('view-roadmap');
    const doneQ = ALL_QS.filter(q => qProg[q.id]?.done).length;
    const wrongQ = ALL_QS.filter(q => qProg[q.id]?.wrong).length;
    const doneCh = Object.values(sProg.chDone || {}).filter(Boolean).length;
    const pct = Math.round((doneCh / 10) * 100);

    const chMap = new Map(CHAPTERS.map(c => [c.chapter, c]));
    const chQCount = {};
    const chExamCount = {};
    for (const q of ALL_QS) {
      chQCount[q.chapter] = (chQCount[q.chapter] || 0) + 1;
      if (q.source_type === 'exam_main' || q.source_type === 'hw_26fall') {
        chExamCount[q.chapter] = (chExamCount[q.chapter] || 0) + 1;
      }
    }

    let html = `
      <div class="card summary-bar">
        <div class="summary-metrics">
          <div class="metric"><span class="metric-v">${doneCh}/10</span><span class="metric-l">章节完成</span></div>
          <div class="metric"><span class="metric-v">${doneQ}/${ALL_QS.length}</span><span class="metric-l">已掌握题目</span></div>
          <div class="metric"><span class="metric-v">${wrongQ}</span><span class="metric-l">错题星标</span></div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span class="muted" style="font-size:12px;">${pct}%</span>
        </div>
      </div>
    `;

    for (const st of STAGES) {
      html += `<div class="stage-block"><div class="stage-hd"><span class="stage-title">${st.title}</span><span class="stage-date">${st.date}</span></div>`;
      if (st.chapters.length > 0) {
        html += `<div class="grid-2">`;
        for (const cNum of st.chapters) {
          const ch = chMap.get(cNum) || { chapter: cNum, title: `第${cNum}章`, summary_line: '', cards: [], exam_weight: '' };
          const isDone = !!sProg.chDone[cNum];
          const chDoneQ = ALL_QS.filter(q => q.chapter === cNum && qProg[q.id]?.done).length;
          html += `
            <div class="ch-card ${isDone ? 'ch-done' : ''}">
              <div class="ch-card-top">
                <span class="ch-card-title">${esc(ch.title)}</span>
                <span class="tag-pill">${esc(ch.exam_weight || '')}</span>
              </div>
              <div class="ch-card-meta">${esc(ch.summary_line)}</div>
              <div class="ch-card-meta">笔记 ${(ch.cards || []).length} 卡 · 真题/作业 ${chExamCount[cNum] || 0} 题 · 已掌握 ${chDoneQ}/${chQCount[cNum] || 0}</div>
              <div class="ch-card-actions">
                <button class="btn btn-sm btn-accent" data-act="note" data-ch="${cNum}">看笔记</button>
                <button class="btn btn-sm" data-act="core" data-ch="${cNum}">刷真题/作业</button>
                ${cNum === 5 ? `<button class="btn btn-sm" data-act="pc">PC 逐行练</button>` : ''}
                <button class="btn btn-sm btn-done ${isDone ? 'active' : ''}" data-act="toggle-ch" data-ch="${cNum}">${isDone ? '✓ 已通关' : '标记通关'}</button>
              </div>
            </div>
          `;
        }
        html += `</div>`;
      } else {
        html += `<div class="grid-2">`;
        for (const ex of EXAMS) {
          const cnt = ALL_QS.filter(q => q.id.startsWith(ex.prefix)).length;
          const dcnt = ALL_QS.filter(q => q.id.startsWith(ex.prefix) && qProg[q.id]?.done).length;
          html += `
            <div class="ch-card">
              <div class="ch-card-top">
                <span class="ch-card-title">${ex.label}</span>
                <span class="tag-pill">${dcnt}/${cnt} 已掌握</span>
              </div>
              <div class="ch-card-actions">
                <button class="btn btn-sm btn-accent" data-act="exam" data-exam="${ex.key}">进入 120 分钟模考</button>
              </div>
            </div>
          `;
        }
        html += `
          <div class="ch-card">
            <div class="ch-card-top"><span class="ch-card-title">错题本与高频回炉</span><span class="tag-pill">${wrongQ} 题</span></div>
            <div class="ch-card-actions">
              <button class="btn btn-sm" data-act="wrong">只刷错题</button>
              <button class="btn btn-sm" data-act="fc">快刷概念闪卡</button>
            </div>
          </div>
        `;
        html += `</div>`;
      }
      html += `</div>`;
    }

    el.innerHTML = html;
    el.querySelectorAll('[data-act]').forEach(btn => {
      btn.onclick = () => {
        const act = btn.dataset.act;
        const ch = btn.dataset.ch;
        if (act === 'note') jumpToNotes(ch);
        else if (act === 'core') jumpToBank({ ch, source: 'exam_main' });
        else if (act === 'pc') switchView('pc');
        else if (act === 'exam') jumpToBank({ exam: btn.dataset.exam });
        else if (act === 'wrong') jumpToBank({ status: 'wrong' });
        else if (act === 'fc') switchView('flashcards');
        else if (act === 'toggle-ch') {
          sProg.chDone[ch] = !sProg.chDone[ch];
          saveS();
          renderRoadmap();
        }
      };
    });
  }

  // ==================== VIEW 2: NOTES ====================
  function renderNotes() {
    const el = document.getElementById('view-notes');
    const cur = CHAPTERS.find(c => c.chapter === ui.noteCh) || CHAPTERS[0];
    if (!cur) { el.innerHTML = `<div class="card">笔记数据未加载。</div>`; return; }

    const kw = ui.noteSearch.trim().toLowerCase();
    const cards = (cur.cards || []).filter(c => {
      if (ui.noteKind !== 'all' && c.kind !== ui.noteKind) return false;
      if (kw && !`${c.title} ${c.core} ${c.detail || ''}`.toLowerCase().includes(kw)) return false;
      return true;
    });

    const sideHtml = CHAPTERS.map(c => `
      <button class="list-btn ${c.chapter === cur.chapter ? 'active' : ''}" data-nch="${c.chapter}">
        <span>${esc(c.title)}</span>
        <span class="cnt-pill">${(c.cards || []).length}</span>
      </button>
    `).join('');

    const cardsHtml = cards.map(c => {
      const lineCount = String(c.core || '').split('\n').filter(Boolean).length;
      const isWide = lineCount >= 7 || String(c.core || '').length >= 260;
      return `
      <article class="note-card k-${c.kind} ${isWide ? 'is-wide' : ''}">
        <div class="note-card-hd">
          <div class="note-card-title">${fmt(c.title)}</div>
          <span class="tag-pill">${KIND_LABELS[c.kind] || c.kind}</span>
        </div>
        <div class="note-core">${fmtLines(c.core)}</div>
        ${c.detail ? `<details class="note-detail"><summary>证明骨架 / 展开细节</summary><div class="note-detail-body">${fmtLines(c.detail)}</div></details>` : ''}
        <div class="note-card-ft">
          <button class="btn btn-xs" data-practice-kw="${esc(c.search_kw || '')}" data-practice-ch="${cur.chapter}">练相关题 →</button>
        </div>
      </article>
    `;
    }).join('');

    const csRows = (cur.cheatsheet || []).map(r => `
      <tr><td style="width:28%;font-weight:500;">${fmt(r.label)}</td><td>${fmtLines(r.formula)}</td></tr>
    `).join('');

    el.innerHTML = `
      <div class="split-layout">
        <aside class="sidebar">
          <div class="panel">
            <input id="noteSearchInput" class="input-box" type="search" placeholder="筛选本章概念/公式..." value="${esc(ui.noteSearch)}" />
          </div>
          <div class="panel">
            <div class="panel-hd">章节目录</div>
            <div class="list-nav">${sideHtml}</div>
          </div>
        </aside>
        <div>
          <div class="toolbar">
            <div>
              <strong style="font-size:16px;">${esc(cur.title)}</strong>
              <span class="muted" style="margin-left:8px;font-size:13px;">${esc(cur.summary_line)}</span>
            </div>
            <div class="chip-row">
              ${['all', 'def', 'thm', 'pattern', 'trap'].map(k => `
                <button class="chip ${ui.noteKind === k ? 'active' : ''}" data-nkind="${k}">${k === 'all' ? '全部' : KIND_LABELS[k]}</button>
              `).join('')}
              <button class="btn btn-sm btn-accent" id="btnNoteGoBank">刷本章题库</button>
            </div>
          </div>
          ${cardsHtml ? `<div class="note-grid">${cardsHtml}</div>` : `<div class="card muted">当前筛选无卡片。</div>`}
          ${csRows ? `
            <div class="card" style="margin-top:16px;">
              <div class="panel-hd">本章公式速查表</div>
              <table class="formula-table"><tbody>${csRows}</tbody></table>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    el.querySelectorAll('[data-nch]').forEach(b => b.onclick = () => { ui.noteCh = Number(b.dataset.nch); ui.noteSearch = ''; renderNotes(); });
    el.querySelectorAll('[data-nkind]').forEach(b => b.onclick = () => { ui.noteKind = b.dataset.nkind; renderNotes(); });
    el.querySelectorAll('[data-practice-ch]').forEach(b => b.onclick = () => jumpToBank({ ch: b.dataset.practiceCh, search: b.dataset.practiceKw }));
    document.getElementById('btnNoteGoBank').onclick = () => jumpToBank({ ch: String(cur.chapter) });
    document.getElementById('noteSearchInput').oninput = e => { ui.noteSearch = e.target.value; renderNotes(); };
    renderMath(el);
  }

  // ==================== VIEW 3: PC DRILLS ====================
  function renderPC() {
    const el = document.getElementById('view-pc');
    if (!PC_DRILLS.length) { el.innerHTML = `<div class="card">暂无 PC 练习数据。</div>`; return; }
    const d = PC_DRILLS[ui.pcIdx] || PC_DRILLS[0];
    const ch5 = CHAPTERS.find(c => c.chapter === 5);
    const axioms = (ch5?.cheatsheet || []).slice(0, 18);

    const listHtml = PC_DRILLS.map((item, i) => `
      <button class="list-btn ${i === ui.pcIdx ? 'active' : ''}" data-pci="${i}">
        <span>${i + 1}. ${esc(item.title)}</span>
        ${sProg.pcDone[item.id] ? `<span class="cnt-pill">✓</span>` : ''}
      </button>
    `).join('');

    const stepsHtml = (d.steps || []).map((st, idx) => {
      if (ui.pcMode === 'step') {
        if (idx >= ui.pcStep) return '';
        return `
          <div class="pc-step-row">
            <span class="pc-step-no">(${st.no})</span>
            <div>$${esc(st.formula)}$</div>
            <span class="pc-step-reason">${fmt(st.reason)}</span>
          </div>
        `;
      } else {
        const rev = !!ui.pcRevealed[`${d.id}_${idx}`];
        return `
          <div class="pc-step-row">
            <span class="pc-step-no">(${st.no})</span>
            <div>${rev ? `$${esc(st.formula)}$` : `<span class="pc-mask" data-rev="${idx}">点击揭示本步公式</span>`}</div>
            <span class="pc-step-reason">${fmt(st.reason)}</span>
          </div>
        `;
      }
    }).join('');

    el.innerHTML = `
      <div class="split-layout">
        <aside class="sidebar">
          <div class="panel">
            <div class="panel-hd">PC 高频证明（${PC_DRILLS.length} 题）</div>
            <div class="list-nav">${listHtml}</div>
          </div>
        </aside>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <details class="card">
            <summary style="cursor:pointer;font-weight:600;font-size:13px;color:var(--text-2);">展开公理 $A_1,A_2,A_3$ 与 $T_1 \\sim T_{15}$ 速查条</summary>
            <div style="margin-top:10px;max-height:260px;overflow:auto;">
              <table class="formula-table"><tbody>
                ${axioms.map(a => `<tr><td style="width:22%;font-weight:500;">${fmt(a.label)}</td><td>${fmt(a.formula)}</td></tr>`).join('')}
              </tbody></table>
            </div>
          </details>

          <div class="card">
            <div class="toolbar">
              <div>
                <div style="font-weight:700;font-size:15px;">${esc(d.title)}</div>
                <div class="muted" style="font-size:12.5px;margin-top:2px;">限制：${esc(d.constraint)}</div>
              </div>
              <div class="chip-row">
                <button class="chip ${ui.pcMode === 'step' ? 'active' : ''}" data-pcmode="step">逐行揭示</button>
                <button class="chip ${ui.pcMode === 'guess' ? 'active' : ''}" data-pcmode="guess">看依据猜公式</button>
              </div>
            </div>
            <div style="padding:10px 12px;background:var(--surface-2);border:1px solid var(--border);border-radius:6px;margin-bottom:10px;">
              <strong>目标：</strong> $${esc(d.goal)}$
            </div>
            <details class="note-detail" style="margin-bottom:12px;">
              <summary>构造思路提示</summary>
              <div class="note-detail-body">${fmt(d.idea)}</div>
            </details>

            <div style="border:1px solid var(--border);border-radius:6px;margin-bottom:12px;">
              ${stepsHtml || `<div class="muted" style="padding:16px;text-align:center;font-size:13px;">点击下方「下一步」逐步推演（共 ${(d.steps || []).length} 步）</div>`}
            </div>

            <div class="q-actions">
              ${ui.pcMode === 'step' ? `
                <button class="btn btn-sm btn-accent" id="btnPcNext" ${ui.pcStep >= (d.steps || []).length ? 'disabled' : ''}>下一步 (${ui.pcStep}/${(d.steps || []).length})</button>
                <button class="btn btn-sm" id="btnPcAll">展开全部</button>
                <button class="btn btn-sm" id="btnPcReset">重头来过</button>
              ` : `
                <button class="btn btn-sm btn-accent" id="btnPcRevAll">全部揭示</button>
                <button class="btn btn-sm" id="btnPcHideAll">全部遮挡</button>
              `}
              <button class="btn btn-sm btn-done ${sProg.pcDone[d.id] ? 'active' : ''}" id="btnPcDone">${sProg.pcDone[d.id] ? '✓ 已练熟' : '标记已练熟'}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-pci]').forEach(b => b.onclick = () => { ui.pcIdx = Number(b.dataset.pci); ui.pcStep = 0; renderPC(); });
    el.querySelectorAll('[data-pcmode]').forEach(b => b.onclick = () => { ui.pcMode = b.dataset.pcmode; ui.pcStep = 0; renderPC(); });
    el.querySelectorAll('[data-rev]').forEach(s => s.onclick = () => { ui.pcRevealed[`${d.id}_${s.dataset.rev}`] = true; renderPC(); });
    const nextBtn = document.getElementById('btnPcNext');
    if (nextBtn) nextBtn.onclick = () => { ui.pcStep = Math.min((d.steps || []).length, ui.pcStep + 1); renderPC(); };
    const allBtn = document.getElementById('btnPcAll');
    if (allBtn) allBtn.onclick = () => { ui.pcStep = (d.steps || []).length; renderPC(); };
    const rstBtn = document.getElementById('btnPcReset');
    if (rstBtn) rstBtn.onclick = () => { ui.pcStep = 0; renderPC(); };
    const revAll = document.getElementById('btnPcRevAll');
    if (revAll) revAll.onclick = () => { (d.steps || []).forEach((_, i) => ui.pcRevealed[`${d.id}_${i}`] = true); renderPC(); };
    const hideAll = document.getElementById('btnPcHideAll');
    if (hideAll) hideAll.onclick = () => { (d.steps || []).forEach((_, i) => delete ui.pcRevealed[`${d.id}_${i}`]); renderPC(); };
    document.getElementById('btnPcDone').onclick = () => {
      sProg.pcDone[d.id] = !sProg.pcDone[d.id];
      saveS();
      renderPC();
    };
    renderMath(el);
  }

  // ==================== VIEW 4: FLASHCARDS ====================
  function getFilteredFC() {
    let list = FLASHCARDS.map((f, idx) => ({ ...f, _id: `fc_${f.chapter}_${idx}` }));
    if (ui.fcCh !== 'all') list = list.filter(f => String(f.chapter) === String(ui.fcCh));
    return list;
  }

  function renderFlashcards() {
    const el = document.getElementById('view-flashcards');
    const list = getFilteredFC();
    if (ui.fcIdx >= list.length) ui.fcIdx = 0;
    const cur = list[ui.fcIdx];

    const chChips = `<button class="chip ${ui.fcCh === 'all' ? 'active' : ''}" data-fcch="all">全部 (${FLASHCARDS.length})</button>` +
      CHAPTERS.map(c => {
        const cnt = FLASHCARDS.filter(f => f.chapter === c.chapter).length;
        return `<button class="chip ${String(ui.fcCh) === String(c.chapter) ? 'active' : ''}" data-fcch="${c.chapter}">第${c.chapter}章 (${cnt})</button>`;
      }).join('');

    const mastered = list.filter(f => sProg.fcLevel[f._id] === 3).length;

    el.innerHTML = `
      <div class="fc-stage">
        <div class="chip-row">${chChips}</div>
        ${cur ? `
          <div class="fc-card" id="fcCard">
            <div class="fc-label">
              <span>第 ${cur.chapter} 章 · ${ui.fcIdx + 1} / ${list.length}</span>
              <span>已掌握 ${mastered}/${list.length} · 空格翻转</span>
            </div>
            <div class="fc-front">${fmt(cur.front)}</div>
            ${ui.fcFlipped ? `<hr class="fc-divider" /><div class="fc-back">${fmtLines(cur.back)}</div>` : `<div class="muted" style="margin-top:20px;font-size:12.5px;">点击卡片或按 Space 显示结论</div>`}
          </div>
          <div class="fc-controls">
            <div class="q-actions">
              <button class="btn btn-sm" id="fcPrev">上一张</button>
              <button class="btn btn-sm" id="fcNext">下一张</button>
            </div>
            <div class="q-actions">
              <button class="btn btn-sm ${sProg.fcLevel[cur._id] === 1 ? 'btn-wrong active' : ''}" data-fclvl="1">1 不会</button>
              <button class="btn btn-sm ${sProg.fcLevel[cur._id] === 2 ? 'btn-wrong active' : ''}" data-fclvl="2">2 模糊</button>
              <button class="btn btn-sm ${sProg.fcLevel[cur._id] === 3 ? 'btn-done active' : ''}" data-fclvl="3">3 掌握</button>
            </div>
          </div>
        ` : `<div class="card muted">本章暂无闪卡。</div>`}
      </div>
    `;

    el.querySelectorAll('[data-fcch]').forEach(b => b.onclick = () => { ui.fcCh = b.dataset.fcch; ui.fcIdx = 0; ui.fcFlipped = false; renderFlashcards(); });
    const card = document.getElementById('fcCard');
    if (card) card.onclick = () => { ui.fcFlipped = !ui.fcFlipped; renderFlashcards(); };
    const prev = document.getElementById('fcPrev');
    if (prev) prev.onclick = () => { ui.fcIdx = (ui.fcIdx - 1 + list.length) % list.length; ui.fcFlipped = false; renderFlashcards(); };
    const next = document.getElementById('fcNext');
    if (next) next.onclick = () => { ui.fcIdx = (ui.fcIdx + 1) % list.length; ui.fcFlipped = false; renderFlashcards(); };
    el.querySelectorAll('[data-fclvl]').forEach(b => b.onclick = () => {
      sProg.fcLevel[cur._id] = Number(b.dataset.fclvl);
      saveS();
      ui.fcIdx = (ui.fcIdx + 1) % list.length;
      ui.fcFlipped = false;
      renderFlashcards();
    });
    renderMath(el);
  }

  // ==================== VIEW 5: QUESTION BANK & EXAMS ====================
  function fmtTimer(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getFilteredQuestions() {
    if (ui.bankExam) {
      const ex = EXAMS.find(e => e.key === ui.bankExam);
      if (ex) return ALL_QS.filter(q => q.id.startsWith(ex.prefix));
    }
    const kw = ui.bankSearch.trim().toLowerCase();
    let list = ALL_QS.filter(q => {
      if (ui.bankSource !== 'all' && q.source_type !== ui.bankSource) return false;
      if (ui.bankCh !== 'all' && String(q.chapter) !== String(ui.bankCh)) return false;
      if (ui.bankType !== 'all' && q.q_type !== ui.bankType) return false;
      const p = qProg[q.id] || {};
      if (ui.bankStatus === 'imp3' && q.importance < 3) return false;
      if (ui.bankStatus === 'done' && !p.done) return false;
      if (ui.bankStatus === 'undone' && p.done) return false;
      if (ui.bankStatus === 'wrong' && !p.wrong) return false;
      if (kw) {
        const hay = `${q.question} ${q.answer} ${q.source_detail} ${(q.tags || []).join(' ')} ${q.note || ''}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    if (ui.bankSort === 'imp_desc') {
      list = [...list].sort((a, b) => (b.importance - a.importance) || (a.chapter - b.chapter));
    }
    return list;
  }

  function renderBank() {
    const el = document.getElementById('view-bank');
    const filtered = getFilteredQuestions();
    const totalPages = Math.max(1, Math.ceil(filtered.length / ui.bankPageSize));
    if (ui.bankPage > totalPages) ui.bankPage = totalPages;
    const start = (ui.bankPage - 1) * ui.bankPageSize;
    const pageItems = filtered.slice(start, start + ui.bankPageSize);

    const srcCounts = { all: ALL_QS.length };
    const chCounts = {};
    for (const q of ALL_QS) {
      srcCounts[q.source_type] = (srcCounts[q.source_type] || 0) + 1;
      chCounts[q.chapter] = (chCounts[q.chapter] || 0) + 1;
    }

    const examChips = `<button class="chip ${!ui.bankExam ? 'active' : ''}" data-ex="">全量题库</button>` +
      EXAMS.map(e => `<button class="chip ${ui.bankExam === e.key ? 'active' : ''}" data-ex="${e.key}">${e.label}</button>`).join('');

    const qCards = pageItems.map((q, i) => {
      const idx = start + i + 1;
      const p = qProg[q.id] || {};
      const h = HINTS[q.id];
      const isExam = q.source_type === 'exam_main';
      return `
        <article class="q-card ${p.done ? 'is-done' : ''} ${p.wrong ? 'is-wrong' : ''}" data-qid="${esc(q.id)}">
          <div class="q-hd">
            <div class="q-badges">
              <span class="tag-pill ${isExam ? 'q-badge-exam' : ''}">${SOURCE_LABELS[q.source_type] || q.source_type}</span>
              <span class="tag-pill">${esc(q.q_type)}</span>
              <span class="tag-pill">第${q.chapter}章</span>
              ${q.importance >= 3 ? `<span class="tag-pill">高频</span>` : ''}
            </div>
            <span class="q-source">#${idx} · ${esc(q.source_detail)}</span>
          </div>
          <div class="q-body">${fmt(q.question)}</div>
          <div class="q-actions">
            ${h?.h1 ? `<button class="btn btn-xs btn-h1">提示1·思路</button>` : ''}
            ${h?.h2 ? `<button class="btn btn-xs btn-h2">提示2·骨架</button>` : ''}
            <button class="btn btn-xs btn-accent btn-ans">${ui.bankShowAllAns ? '收起解答' : '完整解答'}</button>
            <button class="btn btn-xs btn-go-note" data-ch="${q.chapter}">看第${q.chapter}章笔记</button>
            <button class="btn btn-xs btn-done ${p.done ? 'active' : ''}">${p.done ? '✓ 已掌握' : '掌握'}</button>
            <button class="btn btn-xs btn-wrong ${p.wrong ? 'active' : ''}">${p.wrong ? '★ 错题' : '错题'}</button>
          </div>
          ${h?.h1 ? `<div class="hint-box box-h1 hidden"><strong>思路提示：</strong>${fmt(h.h1)}</div>` : ''}
          ${h?.h2 ? `<div class="hint-box box-h2 hidden"><strong>证明骨架：</strong>\n${fmt(h.h2)}</div>` : ''}
          <div class="ans-box ${ui.bankShowAllAns ? '' : 'hidden'}">
            <div style="font-size:12px;font-weight:600;color:var(--accent);margin-bottom:4px;">参考解答</div>
            <div>${fmt(q.answer)}</div>
            ${q.note ? `<div class="ans-note"><strong>提示：</strong>${fmt(q.note)}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    el.innerHTML = `
      <div class="exam-bar">
        <div class="chip-row">${examChips}</div>
        ${ui.bankExam ? `
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="timer-val" id="examTimer">${fmtTimer(ui.timerSec)}</span>
            <button class="btn btn-xs" id="btnTimerToggle">${ui.timerRunning ? '暂停' : '开始计时'}</button>
            <button class="btn btn-xs" id="btnTimerReset">重置</button>
          </div>
        ` : `<button class="btn btn-xs" id="btnToggleAllAns">${ui.bankShowAllAns ? '全部收起解答' : '全部展开解答'}</button>`}
      </div>

      <div class="split-layout">
        <aside class="sidebar">
          <div class="panel">
            <input id="bankSearchInput" class="input-box" type="search" placeholder="搜题干、标签、定理..." value="${esc(ui.bankSearch)}" />
          </div>
          <div class="panel">
            <div class="panel-hd">题源</div>
            <div class="chip-row">
              ${Object.keys(SOURCE_LABELS).map(k => `<button class="chip ${ui.bankSource === k ? 'active' : ''}" data-bsrc="${k}">${SOURCE_LABELS[k]} (${srcCounts[k] || 0})</button>`).join('')}
            </div>
          </div>
          <div class="panel">
            <div class="panel-hd">状态</div>
            <div class="chip-row">
              ${[['all', '全部'], ['imp3', '高频'], ['undone', '未掌握'], ['wrong', '错题'], ['done', '已掌握']].map(([k, l]) =>
                `<button class="chip ${ui.bankStatus === k ? 'active' : ''}" data-bst="${k}">${l}</button>`
              ).join('')}
            </div>
          </div>
          <div class="panel">
            <div class="panel-hd">章节</div>
            <div class="list-nav">
              <button class="list-btn ${ui.bankCh === 'all' ? 'active' : ''}" data-bch="all"><span>全部章节</span><span class="cnt-pill">${ALL_QS.length}</span></button>
              ${CHAPTERS.map(c => `<button class="list-btn ${String(ui.bankCh) === String(c.chapter) ? 'active' : ''}" data-bch="${c.chapter}"><span>${esc(c.title)}</span><span class="cnt-pill">${chCounts[c.chapter] || 0}</span></button>`).join('')}
            </div>
          </div>
        </aside>

        <div>
          <div class="toolbar">
            <span class="muted" style="font-size:13px;">共 ${filtered.length} 题</span>
            <div style="display:flex;gap:8px;">
              <select class="select-sm" id="bankTypeSel">
                ${['all', '证明题', '计算题', '简答题', '构造题', '选择题', '填空题'].map(t => `<option value="${t}" ${ui.bankType === t ? 'selected' : ''}>${t === 'all' ? '全部题型' : t}</option>`).join('')}
              </select>
              <select class="select-sm" id="bankSortSel">
                <option value="default" ${ui.bankSort === 'default' ? 'selected' : ''}>默认顺序</option>
                <option value="imp_desc" ${ui.bankSort === 'imp_desc' ? 'selected' : ''}>高频优先</option>
              </select>
            </div>
          </div>
          <div class="q-list">${qCards || `<div class="card muted">无匹配题目。</div>`}</div>
          ${totalPages > 1 ? `
            <div class="pagination">
              <button class="btn btn-sm" id="bPrev" ${ui.bankPage <= 1 ? 'disabled' : ''}>上一页</button>
              <span class="muted" style="font-size:13px;">${ui.bankPage} / ${totalPages}</span>
              <button class="btn btn-sm" id="bNext" ${ui.bankPage >= totalPages ? 'disabled' : ''}>下一页</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    el.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { ui.bankExam = b.dataset.ex || null; ui.bankPage = 1; renderBank(); });
    el.querySelectorAll('[data-bsrc]').forEach(b => b.onclick = () => { ui.bankExam = null; ui.bankSource = b.dataset.bsrc; ui.bankPage = 1; renderBank(); });
    el.querySelectorAll('[data-bst]').forEach(b => b.onclick = () => { ui.bankExam = null; ui.bankStatus = b.dataset.bst; ui.bankPage = 1; renderBank(); });
    el.querySelectorAll('[data-bch]').forEach(b => b.onclick = () => { ui.bankExam = null; ui.bankCh = b.dataset.bch; ui.bankPage = 1; renderBank(); });
    document.getElementById('bankSearchInput').oninput = e => { ui.bankExam = null; ui.bankSearch = e.target.value; ui.bankPage = 1; renderBank(); };
    document.getElementById('bankTypeSel').onchange = e => { ui.bankType = e.target.value; ui.bankPage = 1; renderBank(); };
    document.getElementById('bankSortSel').onchange = e => { ui.bankSort = e.target.value; ui.bankPage = 1; renderBank(); };

    const tAll = document.getElementById('btnToggleAllAns');
    if (tAll) tAll.onclick = () => { ui.bankShowAllAns = !ui.bankShowAllAns; renderBank(); };

    const tTog = document.getElementById('btnTimerToggle');
    if (tTog) tTog.onclick = () => {
      ui.timerRunning = !ui.timerRunning;
      if (ui.timerRunning) {
        timerHandle = setInterval(() => {
          if (ui.timerSec > 0) ui.timerSec--;
          const tv = document.getElementById('examTimer');
          if (tv) tv.textContent = fmtTimer(ui.timerSec);
        }, 1000);
      } else { clearInterval(timerHandle); }
      renderBank();
    };
    const tRst = document.getElementById('btnTimerReset');
    if (tRst) tRst.onclick = () => { clearInterval(timerHandle); ui.timerRunning = false; ui.timerSec = 7200; renderBank(); };

    el.querySelectorAll('.q-card').forEach(card => {
      const qid = card.dataset.qid;
      const b1 = card.querySelector('.btn-h1'), x1 = card.querySelector('.box-h1');
      const b2 = card.querySelector('.btn-h2'), x2 = card.querySelector('.box-h2');
      const ba = card.querySelector('.btn-ans'), xa = card.querySelector('.ans-box');
      if (b1 && x1) b1.onclick = () => { const h = x1.classList.toggle('hidden'); if (!h) renderMath(x1); };
      if (b2 && x2) b2.onclick = () => { const h = x2.classList.toggle('hidden'); if (!h) renderMath(x2); };
      if (ba && xa) ba.onclick = () => {
        const h = xa.classList.toggle('hidden');
        ba.textContent = h ? '完整解答' : '收起解答';
        if (!h) renderMath(xa);
      };
      card.querySelector('.btn-go-note').onclick = e => jumpToNotes(e.target.dataset.ch);
      card.querySelector('.btn-done').onclick = () => {
        qProg[qid] = { ...(qProg[qid] || {}), done: !qProg[qid]?.done };
        saveQ(); renderBank();
      };
      card.querySelector('.btn-wrong').onclick = () => {
        qProg[qid] = { ...(qProg[qid] || {}), wrong: !qProg[qid]?.wrong };
        saveQ(); renderBank();
      };
    });

    const bp = document.getElementById('bPrev'), bn = document.getElementById('bNext');
    if (bp) bp.onclick = () => { ui.bankPage--; renderBank(); window.scrollTo(0, 0); };
    if (bn) bn.onclick = () => { ui.bankPage++; renderBank(); window.scrollTo(0, 0); };
    renderMath(el);
  }

  // ==================== FORMULA DRAWER ====================
  const DRAWER_GROUPS = [
    { key: 'logic', label: 'PC 公理与逻辑', chs: [5] },
    { key: 'set', label: '集合/映射/关系/势', chs: [1, 2, 3, 4] },
    { key: 'graph', label: '图论/树/平面着色', chs: [6, 7, 8, 9] },
    { key: 'alg', label: '半群与群', chs: [10] },
  ];

  function renderDrawer() {
    const tabsEl = document.getElementById('drawerTabs');
    tabsEl.innerHTML = DRAWER_GROUPS.map(g =>
      `<button class="chip ${ui.drawerTab === g.key ? 'active' : ''}" data-dtab="${g.key}">${g.label}</button>`
    ).join('');
    tabsEl.querySelectorAll('[data-dtab]').forEach(b => b.onclick = () => { ui.drawerTab = b.dataset.dtab; renderDrawer(); });

    const grp = DRAWER_GROUPS.find(g => g.key === ui.drawerTab) || DRAWER_GROUPS[0];
    const bodyEl = document.getElementById('drawerBody');
    let html = '';
    for (const cNum of grp.chs) {
      const ch = CHAPTERS.find(c => c.chapter === cNum);
      if (!ch || !(ch.cheatsheet || []).length) continue;
      html += `<div class="panel-hd" style="margin-top:10px;">${esc(ch.title)}</div>`;
      html += `<table class="formula-table" style="margin-bottom:12px;"><tbody>`;
      html += ch.cheatsheet.map(r => `<tr><td style="width:30%;font-weight:500;">${fmt(r.label)}</td><td>${fmtLines(r.formula)}</td></tr>`).join('');
      html += `</tbody></table>`;
    }
    bodyEl.innerHTML = html || `<div class="muted">暂无数据</div>`;
    renderMath(bodyEl);
  }

  function toggleDrawer(open) {
    const d = document.getElementById('formulaDrawer');
    const b = document.getElementById('drawerBackdrop');
    const isOpen = typeof open === 'boolean' ? open : d.classList.contains('hidden');
    d.classList.toggle('hidden', !isOpen);
    b.classList.toggle('hidden', !isOpen);
    if (isOpen) renderDrawer();
  }

  function renderCurrent() {
    if (ui.view === 'roadmap') renderRoadmap();
    else if (ui.view === 'notes') renderNotes();
    else if (ui.view === 'pc') renderPC();
    else if (ui.view === 'flashcards') renderFlashcards();
    else if (ui.view === 'bank') renderBank();
  }

  // Global bindings & hotkeys
  document.getElementById('mainNav').querySelectorAll('.nav-tab').forEach(b => b.onclick = () => switchView(b.dataset.view));
  document.getElementById('btnOpenDrawer').onclick = () => toggleDrawer(true);
  document.getElementById('btnCloseDrawer').onclick = () => toggleDrawer(false);
  document.getElementById('drawerBackdrop').onclick = () => toggleDrawer(false);

  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'f' || e.key === 'F') { toggleDrawer(); return; }
    if (e.key === 'Escape') { toggleDrawer(false); return; }
    if (ui.view === 'flashcards') {
      const list = getFilteredFC();
      if (!list.length) return;
      const cur = list[ui.fcIdx];
      if (e.code === 'Space') { e.preventDefault(); ui.fcFlipped = !ui.fcFlipped; renderFlashcards(); }
      else if (['1', '2', '3'].includes(e.key)) {
        sProg.fcLevel[cur._id] = Number(e.key); saveS();
        ui.fcIdx = (ui.fcIdx + 1) % list.length; ui.fcFlipped = false; renderFlashcards();
      }
    }
  });

  updateCountdown();
  renderCurrent();
})();
