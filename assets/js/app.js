/* 非参数统计复习站 · 交互逻辑 */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const searchInput = document.getElementById('searchInput');
  const searchForm = document.getElementById('searchForm');
  const topbarTitle = document.getElementById('topbarTitle');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('sidebarScrim');
  const menuButton = document.getElementById('menuButton');
  const sidebarClose = document.getElementById('sidebarClose');
  const backToTop = document.getElementById('backToTop');
  const STORAGE_KEY = 'np-review-mastered-v1';

  const SAMPLE_QUESTIONS = [
    '某校抽取 16 名学生进行体测，成绩如下。请用顺序统计量构造中位数的 95% 置信区间。',
    '两组独立样本，比较两种治疗方案患者的住院天数中位数是否相同，数据明显偏态。',
    '三位推销员向同一批 12 位客户推销，满意记 1、不满意记 0，检验三位推销员的推销效果是否相同。',
    '某序列按时间排列，问机器装多装少是否随机。',
    '检验两个有序变量是否存在单调相关，不要求正态分布。',
    '多组独立样本，剂量越高指标越大，检验是否存在递增趋势。'
  ];

  const state = {
    mastered: loadMastered(),
    diagnosis: null,
    quiz: null,
    exampleFilter: 'all',
    methodFilter: 'all',
    testFilter: 'all',
    searchQuery: ''
  };

  function loadMastered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveMastered() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.mastered]));
    } catch (e) {
      /* localStorage 不可用时静默降级 */
    }
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripTags(html) {
    return String(html || '')
      .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/\$\$?/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function excerpt(text, max) {
    const s = stripTags(text);
    return s.length > max ? s.slice(0, max) + '…' : s;
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function chapterName(no) {
    const c = CHAPTERS.find((x) => x.no === Number(no));
    return c ? c.name : '';
  }

  function methodCountByChapter(no) {
    return METHODS.filter((m) => m.chapter === Number(no)).length;
  }

  function examplesForMethod(id) {
    return CALC_BANK.filter((q) => q.methodIds.includes(id));
  }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#/, '') || '/home';
    const parts = raw.split('?');
    const path = parts[0] || '/home';
    return { path, params: new URLSearchParams(parts[1] || '') };
  }

  function go(hash) {
    if (window.location.hash === hash) {
      renderRoute({ scroll: false });
    } else {
      window.location.hash = hash;
    }
  }

  function section(icon, title, content, extraClass) {
    return `
      <section class="content-card ${extraClass || ''}">
        <div class="section-heading">
          <span class="section-icon" aria-hidden="true">${icon}</span>
          <h2>${title}</h2>
        </div>
        <div class="prose">${content}</div>
      </section>
    `;
  }

  function methodCard(m) {
    return `
      <a class="method-card" href="#/method/${m.id}">
        <div class="method-card-top">
          <span class="method-no">${String(m.no).padStart(2, '0')}</span>
          <span class="chapter-chip">第 ${m.chapter} 章</span>
        </div>
        <h3>${m.title}</h3>
        <p class="method-en">${m.subtitle}</p>
        <div class="tag-row">
          ${m.tags.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join('')}
          ${m.exam === false ? '<span class="tag exam-off">不考计算</span>' : ''}
        </div>
        <p class="method-quick">${m.role || '计算/简答'} · ${m.keywords.slice(0, 3).join(' · ')}</p>
        <span class="card-link">查看判定与步骤 <span aria-hidden="true">→</span></span>
      </a>
    `;
  }

  function exampleCard(q) {
    return `
      <a class="example-card" href="#/example/${q.id}">
        <div class="example-meta">
          <span class="type-badge ${q.type}">${q.type === 'short' ? '10 分题' : '15 分题'}</span>
          ${q.examEligible === false ? '<span class="type-badge off">拓展·不考数值</span>' : ''}
          <span class="source-label">${q.source}</span>
        </div>
        <h3>${q.title}</h3>
        <p class="example-question">${q.summary || excerpt(q.question, 120)}</p>
        <div class="tag-row">
          ${q.methodIds.map((id) => `<span class="tag">${METHOD_BY_ID[id] ? METHOD_BY_ID[id].title : id}</span>`).join('')}
        </div>
        <span class="card-link">看完整解答 <span aria-hidden="true">→</span></span>
      </a>
    `;
  }

  /* ------------------------------ 首页 ------------------------------ */

  function renderHome() {
    const featuredIds = ['score-ci-ow', 'wmw-3.1', 'cochran-4.8', 'sign-2.4'];
    const featured = featuredIds.map((id) => CALC_BANK.find((q) => q.id === id)).filter(Boolean);
    const hot = ['sign', 'wmw', 'kw', 'friedman', 'multiple-comparison', 'median-reg'];
    const hotMethods = hot.map((id) => METHOD_BY_ID[id]).filter(Boolean);

    return `
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">王星《非参数统计（第二版）》 · 第 1—8 章</span>
          <h1>按老师重点，<br><em>顺着顺序抄。</em></h1>
          <p class="hero-lede">按任课教师画的重点顺序整理：先概念，再方法、公式与易错点；计算题只留书后例题与作业题，随机生成类与线性分位回归数值计算单独标注。</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/focus">打开复习重点 <span aria-hidden="true">→</span></a>
            <a class="btn btn-ghost" href="#/tests">看课堂测试解析</a>
          </div>
          <div class="hero-proof">
            <span><strong>${METHODS.length}</strong> 个方法/笔记</span>
            <span><strong>${TEST_BANK.length}</strong> 道课堂测试</span>
            <span><strong>${SHORT_ANSWERS.length}</strong> 个简答必背</span>
          </div>
        </div>
        <aside class="hero-panel" aria-label="答题路径">
          <div class="panel-pin">答题路径</div>
          <div class="path-step">
            <span class="path-num">01</span>
            <div><strong>看数据与设计</strong><small>单样本 / 配对 / 两独立 / 多组 / 区组？</small></div>
          </div>
          <div class="path-line"></div>
          <div class="path-step">
            <span class="path-num">02</span>
            <div><strong>判问题类型</strong><small>位置、尺度、随机性、分布、相关，还是区间估计？</small></div>
          </div>
          <div class="path-line"></div>
          <div class="path-step">
            <span class="path-num">03</span>
            <div><strong>写统计量与判断</strong><small>假设 → 统计量 → 临界值/p 值 → 结论</small></div>
          </div>
          <div class="hero-panel-note">
            <span>最快入口</span>
            <a href="#/methods">方法笔记 <span aria-hidden="true">↗</span></a>
          </div>
        </aside>
      </section>

      <section class="focus-banner">
        <div>
          <span class="eyebrow">TEACHER'S ORDER</span>
          <h2>考试范围已经收紧：按老师顺序复习，别在随机题上耗时间</h2>
          <p>计算题 2×10 + 4×15，简答 2 题；计算题从书后例题与作业题里抽。线性分位回归数值、Bootstrap 数值、Moses 随机分组不考具体计算。</p>
        </div>
        <div class="focus-banner-actions">
          <a class="btn btn-primary" href="#/focus">重点顺序 + 不考清单 <span aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" href="#/tests">${TEST_BANK.length} 道课堂测试</a>
        </div>
      </section>

      <section class="home-section">
        <div class="section-intro">
          <div>
            <span class="eyebrow">THREE SECONDS</span>
            <h2>拿到题，先问三个问题</h2>
          </div>
          <p>80% 的选错，不是公式不会，而是抽样结构和问题类型没看清。</p>
        </div>
        <div class="workflow-grid">
          <article class="workflow-card">
            <span class="workflow-no">A</span>
            <h3>样本结构</h3>
            <p>独立还是配对？两组还是多组？有没有区组？先画清设计，再谈检验。</p>
            <a href="#/methods">按结构找方法 →</a>
          </article>
          <article class="workflow-card accent">
            <span class="workflow-no">B</span>
            <h3>检验目标</h3>
            <p>位置、尺度、随机性、分布拟合、独立性，还是单调相关？目标不同，方法完全不同。</p>
            <a href="#/diagnose">粘贴题干诊断 →</a>
          </article>
          <article class="workflow-card">
            <span class="workflow-no">C</span>
            <h3>数据形态</h3>
            <p>连续/有序/二分类？有没有结、异常值、小样本？这些决定是否要精确检验或校正。</p>
            <a href="#/examples">看例题怎么处理 →</a>
          </article>
        </div>
      </section>

      <section class="home-section">
        <div class="section-intro">
          <div>
            <span class="eyebrow">CHAPTER MAP</span>
            <h2>按章节找笔记</h2>
          </div>
          <p>第 1 章补齐顺序统计量、分位数、秩与结；第 2—8 章按老师重点顺序排列。</p>
        </div>
        <div class="chapter-grid">
          ${CHAPTERS.map((c) => {
            const count = methodCountByChapter(c.no);
            return `
              <a class="chapter-card ${c.no === 1 ? 'chapter-concepts' : ''}" href="#/methods?chapter=${c.no}">
                <span class="chapter-no">${String(c.no).padStart(2, '0')}</span>
                <div>
                  <h3>${c.name}</h3>
                  <p>${c.desc}</p>
                  <span class="chapter-foot">${count} 个方法 →</span>
                </div>
              </a>`;
          }).join('')}
        </div>
      </section>

      <section class="home-section">
        <div class="section-intro">
          <div>
            <span class="eyebrow">HIGH FREQUENCY</span>
            <h2>高频方法，先拿下这些</h2>
          </div>
          <p>计算题里最常出现的，不是最偏的，而是结构最典型的。</p>
        </div>
        <div class="hot-grid">
          ${hotMethods.map((m) => `
            <a class="hot-card" href="#/method/${m.id}">
              <span class="hot-index">${String(m.no).padStart(2, '0')}</span>
              <h3>${m.title}</h3>
              <p>${m.keywords.slice(0, 3).join(' / ')}</p>
              <span class="card-link">打开模板 →</span>
            </a>
          `).join('')}
        </div>
      </section>

      <section class="home-section">
        <div class="section-intro">
          <div>
            <span class="eyebrow">WORKED EXAMPLES</span>
            <h2>把一道题写完整</h2>
          </div>
          <a class="text-link" href="#/examples">全部例题 →</a>
        </div>
        <div class="example-grid">
          ${featured.map(exampleCard).join('')}
        </div>
      </section>

      <section class="home-cta">
        <div>
          <span class="eyebrow light">EXAM MODE</span>
          <h2>6 道计算 + 2 道简答，按考试结构刷一套</h2>
          <p>计算题 2×10 + 4×15 = 100 分；简答用于背诵自查。答完可逐题自评。</p>
        </div>
        <a class="btn btn-light" href="#/quiz">进入自测刷题 <span aria-hidden="true">→</span></a>
      </section>
    `;
  }

  /* ------------------------------ 方法笔记 ------------------------------ */

  function renderMethods(params) {
    const chapterParam = params.get('chapter');
    const chapter = chapterParam && /^\d$/.test(chapterParam) ? Number(chapterParam) : null;
    const chapters = CHAPTERS;
    let list = METHODS;
    if (chapter) list = list.filter((m) => m.chapter === chapter);

    return `
      <header class="page-head">
        <span class="eyebrow">METHOD NOTES</span>
        <h1>方法笔记</h1>
        <p>${METHODS.length} 个方法/笔记，按老师画的重点顺序排列。每个方法仍按固定模板：判定、原理、步骤、注意、例题；不考数值的只保留思想与公式。</p>
      </header>

      <div class="filter-bar" role="group" aria-label="按章节筛选方法">
        <a class="filter-chip ${!chapter ? 'active' : ''}" href="#/methods">全部 <span>${METHODS.length}</span></a>
        ${chapters.map((c) => `
          <a class="filter-chip ${chapter === c.no ? 'active' : ''}" href="#/methods?chapter=${c.no}">
            第 ${c.no} 章 <span>${methodCountByChapter(c.no)}</span>
          </a>
        `).join('')}
      </div>

      ${[1, 2, 3, 4, 5, 6, 7, 8].map((no) => {
        const group = list.filter((m) => m.chapter === Number(no));
        if (!group.length) return '';
        return `
          <section class="method-group">
            <div class="group-head">
              <div>
                <span class="chapter-label">CHAPTER ${String(no).padStart(2, '0')}</span>
                <h2>第 ${no} 章 · ${chapterName(no)}</h2>
              </div>
              <span class="group-count">${group.length} 个方法</span>
            </div>
            <div class="method-grid">
              ${group.map(methodCard).join('')}
            </div>
          </section>
        `;
      }).join('')}
    `;
  }

  /* ------------------------------ 方法详情 ------------------------------ */

  function renderMethod(id) {
    const m = METHOD_BY_ID[id];
    if (!m) return renderNotFound('没有找到这个方法');
    const isMastered = state.mastered.has(m.id);
    const related = examplesForMethod(m.id);
    const prev = METHODS.find((x) => x.no === m.no - 1);
    const next = METHODS.find((x) => x.no === m.no + 1);

    return `
      <article class="method-page">
        <nav class="crumbs" aria-label="面包屑">
          <a href="#/methods">方法笔记</a><span>/</span>
          <a href="#/methods?chapter=${m.chapter}">第 ${m.chapter} 章</a><span>/</span>
          <span>${m.title}</span>
        </nav>

        <header class="method-hero">
          <div class="method-hero-main">
            <span class="eyebrow">METHOD ${String(m.no).padStart(2, '0')} · CHAPTER ${String(m.chapter).padStart(2, '0')}</span>
            <h1>${m.title}</h1>
            <p class="method-subtitle">${m.subtitle}</p>
            <div class="tag-row">
              <span class="tag role-tag">${m.role || '计算/简答'}</span>
              ${m.exam === false ? '<span class="tag exam-off">不考数值</span>' : ''}
              ${m.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
            </div>
          </div>
          <button class="master-button ${isMastered ? 'is-mastered' : ''}" type="button"
            data-action="toggle-mastered" data-id="${m.id}">
            <span aria-hidden="true">${isMastered ? '✓' : '○'}</span>
            <span>${isMastered ? '已掌握' : '标记已掌握'}</span>
          </button>
        </header>

        <div class="method-layout">
          <div class="method-main">
            ${section('✅', '适用场景判定', m.scene, 'method-scene')}
            ${section('🔍', '基本原理', m.principle)}
            ${section('📝', '完整计算步骤', m.steps)}
            ${section('⚠️', '注意事项', m.notes)}
            <section class="content-card example-inline">
              <div class="section-heading">
                <span class="section-icon" aria-hidden="true">📌</span>
                <h2>例题</h2>
              </div>
              <div class="inline-example-head">
                <div>
                  <h3>${m.example.title}</h3>
                  <span class="source-label">${m.example.source}</span>
                </div>
              </div>
              <div class="inline-question"><strong>题目：</strong>${m.example.question}</div>
              <div class="prose">${m.example.answer}</div>
            </section>
          </div>

          <aside class="method-aside">
            <div class="aside-card">
              <span class="aside-label">题干关键词</span>
              <div class="keyword-cloud">
                ${m.keywords.map((k) => `<span>${k}</span>`).join('')}
              </div>
              <p class="aside-tip">看到这些词，先在脑子里问：样本结构和检验目标分别是什么？</p>
            </div>

            <div class="aside-card">
              <span class="aside-label">关联例题</span>
              ${related.length ? related.slice(0, 3).map((q) => `
                <a class="aside-link" href="#/example/${q.id}">
                  <span>${q.title}</span><small>${q.source}</small>
                </a>
              `).join('') : '<p class="aside-tip">这个方法暂无独立题库例题，先掌握模板。</p>'}
            </div>

            <div class="aside-card aside-memory">
              <span class="aside-label">一句话记忆</span>
              <p>${m.principle ? '' : ''}${m.keywords.slice(0, 3).join(' · ')}：先看设计，再选统计量。</p>
            </div>
          </aside>
        </div>

        <nav class="method-pager" aria-label="上一个和下一个方法">
          ${prev ? `<a href="#/method/${prev.id}"><small>← 上一个</small><strong>${prev.title}</strong></a>` : '<span></span>'}
          ${next ? `<a class="next" href="#/method/${next.id}"><small>下一个 →</small><strong>${next.title}</strong></a>` : '<span></span>'}
        </nav>
      </article>
    `;
  }

  /* ------------------------------ 例题 ------------------------------ */

  function renderExamples() {
    const examItems = CALC_BANK.filter((q) => q.examEligible !== false);
    const items = CALC_BANK.filter((q) => {
      if (state.exampleFilter === 'exam') return q.examEligible !== false;
      return state.exampleFilter === 'all' || q.type === state.exampleFilter;
    });
    return `
      <header class="page-head">
        <span class="eyebrow">WORKED EXAMPLES</span>
        <h1>例题精讲</h1>
        <p>题目来自课程习题、第六周置信区间作业与教材型补例。标注“不考数值”的是随机生成/计算量过大的拓展题；自测卷只从考试计算题里抽。</p>
      </header>

      <div class="filter-bar" role="group" aria-label="按题型筛选例题">
        <button class="filter-chip ${state.exampleFilter === 'all' ? 'active' : ''}" type="button" data-action="example-filter" data-value="all">全部 <span>${CALC_BANK.length}</span></button>
        <button class="filter-chip ${state.exampleFilter === 'exam' ? 'active' : ''}" type="button" data-action="example-filter" data-value="exam">可考计算 <span>${examItems.length}</span></button>
        <button class="filter-chip ${state.exampleFilter === 'short' ? 'active' : ''}" type="button" data-action="example-filter" data-value="short">10 分题 <span>${CALC_BANK.filter((q) => q.type === 'short').length}</span></button>
        <button class="filter-chip ${state.exampleFilter === 'long' ? 'active' : ''}" type="button" data-action="example-filter" data-value="long">15 分题 <span>${CALC_BANK.filter((q) => q.type === 'long').length}</span></button>
        <button class="filter-chip random-chip" type="button" data-action="random-example">随机翻一题 ↻</button>
      </div>

      <div class="example-grid">
        ${items.map(exampleCard).join('')}
      </div>
    `;
  }

  function renderExample(id) {
    const q = CALC_BANK.find((x) => x.id === id);
    if (!q) return renderNotFound('没有找到这道例题');
    const related = q.methodIds.map((mid) => METHOD_BY_ID[mid]).filter(Boolean);
    return `
      <article class="example-page">
        <nav class="crumbs" aria-label="面包屑">
          <a href="#/examples">例题精讲</a><span>/</span><span>${q.title}</span>
        </nav>
        <header class="example-head">
          <div class="example-meta">
            <span class="type-badge ${q.type}">${q.type === 'short' ? '10 分题' : '15 分题'}</span>
            ${q.examEligible === false ? '<span class="type-badge off">拓展·不考数值</span>' : ''}
            <span class="source-label">${q.source}</span>
            <span class="source-label">${q.level}</span>
          </div>
          <h1>${q.title}</h1>
          <div class="tag-row">
            ${related.map((m) => `<a class="tag tag-link" href="#/method/${m.id}">${m.title}</a>`).join('')}
          </div>
        </header>

        <section class="question-panel">
          <span class="panel-label">题目</span>
          <div class="prose">${q.question}</div>
        </section>

        <section class="content-card solution-panel">
          <div class="section-heading">
            <span class="section-icon" aria-hidden="true">✎</span>
            <h2>完整解答</h2>
          </div>
          <div class="prose">${q.solution}</div>
        </section>

        <div class="result-strip">
          <span class="result-label">最终结论</span>
          <div class="prose">${q.result}</div>
        </div>

        <div class="example-actions">
          <a class="btn btn-ghost" href="#/examples">← 返回例题列表</a>
          <a class="btn btn-primary" href="#/quiz">用这套结构刷一套卷 <span aria-hidden="true">→</span></a>
        </div>
      </article>
    `;
  }

  /* ------------------------------ 做题诊断 ------------------------------ */

  function scoreDiagnosis(text) {
    const compact = text.replace(/\s+/g, '');
    const results = DIAGNOSE_RULES.map((rule) => {
      const strong = rule.strong.filter((k) => compact.includes(k.replace(/\s+/g, '')));
      const weak = rule.weak.filter((k) => compact.includes(k.replace(/\s+/g, '')));
      let score = strong.length * 4 + weak.length;
      return { id: rule.id, score, strong, weak };
    });

    const add = (id, n, predicate) => {
      const r = results.find((x) => x.id === id);
      if (r && predicate) r.score += n;
    };
    const has = (re) => re.test(compact);

    add('wmw', 3, has(/两组|两独立|两个独立/) && has(/位置|中位数|秩和|分布/));
    add('brown-mood', 4, has(/两组|两独立|两个独立/) && has(/中位数|偏态|不要求正态/));
    add('kw', 3, has(/三组|三个|3组|多组|k组|各组/) && has(/独立/) && has(/位置|差异|比较/));
    add('friedman', 3, has(/随机区组|配伍|重复测量/) && has(/处理|药物|方法|组别/));
    add('cochran', 2, has(/随机区组|配伍|同一批/) && has(/0|1|二分类|满意|有效/));
    add('sign', 2, has(/配对|前后|同一批/) && has(/差值|符号|正负/));
    add('wilcoxon-signed', 2, has(/配对|前后|同一批/) && has(/差值|符号秩|对称/));
    add('runs', 2, has(/是否随机|随机性|随机排列/));
    add('cox-stuart', 2, has(/趋势|上升|下降/) && has(/时间|年|序列|顺序/));
    add('ci-order', 2, has(/中位数/) && has(/置信区间/) && has(/顺序|次序|分位数/));
    add('ci-walsh', 2, has(/Walsh|成对平均/));
    add('ci-bootstrap', 2, has(/Bootstrap|自助|重抽/));
    add('contingency', 2, has(/两个分类变量|两个变量|变量.*独立/) && has(/列联表|分类/));
    add('homogeneity', 2, has(/多个总体|各地区|各地区|不同地区|各组.*分布/));
    add('fisher', 2, has(/2×2|2x2|四格表/) && has(/小样本|期望.*5|精确/));

    return results
      .filter((r) => r.strong.length || r.weak.length)
      .sort((a, b) => b.score - a.score || b.strong.length - a.strong.length)
      .slice(0, 4);
  }

  function confidenceText(score) {
    if (score >= 12) return '高';
    if (score >= 7) return '较高';
    if (score >= 4) return '中等';
    return '偏低';
  }

  function renderDiagnose() {
    const hasResult = Boolean(state.diagnosis);
    return `
      <header class="page-head">
        <span class="eyebrow">DIAGNOSE FIRST</span>
        <h1>做题诊断</h1>
        <p>粘贴题干，先提取“样本结构 + 检验目标 + 数据形态”，再输出判定依据与答题模板。这里给的是方法选择与书写骨架；具体数值解答请对照例题精讲。</p>
      </header>

      <div class="diagnose-layout">
        <div class="diagnose-main">
          <section class="diagnose-form-card">
            <div class="form-head">
              <div>
                <span class="aside-label">题干输入</span>
                <h2>把题目粘进来</h2>
              </div>
              <button class="btn btn-primary" type="button" data-action="diagnose-run">开始判定 <span aria-hidden="true">→</span></button>
            </div>
            <textarea id="diagnoseInput" rows="6" placeholder="例：某研究将 20 名受试者按年龄配成 10 个区组，每个区组内随机分配 3 种药物，比较疗效等级是否不同……">${hasResult ? esc(state.diagnosis.text) : ''}</textarea>
            <div class="sample-row">
              <span>试试：</span>
              ${SAMPLE_QUESTIONS.map((q, i) => `<button type="button" class="sample-chip" data-action="sample" data-index="${i}">${excerpt(q, 28)}</button>`).join('')}
            </div>
          </section>

          ${hasResult ? renderDiagnosisResult() : `
            <section class="diagnose-empty">
              <span class="empty-mark" aria-hidden="true">⌕</span>
              <h2>等待题干</h2>
              <p>可以直接粘贴你的作业题，也可以点上面的示例体验。识别结果会给出“最可能的方法 + 匹配到的关键词 + 完整答题模板”。</p>
            </section>
          `}
        </div>

        <aside class="diagnose-aside">
          <div class="map-card">
            <span class="aside-label">方法选择地图</span>
            <div class="map-list">
              <a href="#/method/sign"><span>单样本 / 配对中位数</span><strong>符号检验</strong></a>
              <a href="#/method/wilcoxon-signed"><span>对称中心 / 配对差值</span><strong>Wilcoxon 符号秩</strong></a>
              <a href="#/method/runs"><span>序列是否随机</span><strong>游程检验</strong></a>
              <a href="#/method/wmw"><span>两组独立、比较位置</span><strong>W-M-W</strong></a>
              <a href="#/method/brown-mood"><span>两组独立、比较中位数</span><strong>Brown-Mood</strong></a>
              <a href="#/method/kw"><span>三组及以上独立</span><strong>Kruskal-Wallis</strong></a>
              <a href="#/method/jt"><span>多组且有序</span><strong>Jonckheere-Terpstra</strong></a>
              <a href="#/method/friedman"><span>随机区组 / 配伍</span><strong>Friedman</strong></a>
              <a href="#/method/cochran"><span>随机区组 + 0/1</span><strong>Cochran Q</strong></a>
              <a href="#/method/contingency"><span>两个分类变量</span><strong>列联表卡方</strong></a>
              <a href="#/method/ridit"><span>有序分类 / 等级资料</span><strong>Ridit</strong></a>
              <a href="#/method/spearman"><span>单调相关</span><strong>Spearman / Kendall</strong></a>
            </div>
          </div>
          <div class="aside-note">
            <strong>识别规则</strong>
            <p>先看“设计”，再看“目标”，最后看“数据形态”。题干里的“配对”“区组”“有序”“小样本”往往比统计量名字更关键。</p>
          </div>
        </aside>
      </div>
    `;
  }

  function renderDiagnosisResult() {
    const d = state.diagnosis;
    if (d.lowConfidence || !d.top) {
      return `
        <section class="diagnose-result low">
          <div class="result-top">
            <span class="aside-label">判定结果</span>
            <h2>信息还不够，先别急着套公式</h2>
            <p>没有匹配到足够强的方法关键词。请补充：单样本/配对/两独立/多组？比较位置、尺度、分布还是随机性？数据是连续、有序还是 0/1？</p>
            <div class="tag-row">
              ${d.alternatives.length ? d.alternatives.map((x) => `<a class="tag tag-link" href="#/method/${x.id}">可能是：${METHOD_BY_ID[x.id].title}</a>`).join('') : ''}
            </div>
          </div>
        </section>
      `;
    }

    const m = METHOD_BY_ID[d.top.id];
    const conf = Math.round(Math.min(0.97, 0.58 + d.top.score * 0.035) * 100);
    return `
      <section class="diagnose-result">
        <div class="result-top">
          <div>
            <span class="aside-label">判定结果</span>
            <h2>${m.title} <small>${m.subtitle}</small></h2>
            <p class="result-reason">匹配到强信号关键词，且题干结构与该方法适用场景一致。</p>
          </div>
          <div class="confidence">
            <span>${conf}%</span>
            <small>匹配度 · ${confidenceText(d.top.score)}</small>
          </div>
        </div>
        <div class="evidence">
          <span class="evidence-label">判定依据</span>
          <div class="tag-row">
            ${d.top.strong.map((k) => `<span class="tag strong">${k}</span>`).join('')}
            ${d.top.weak.map((k) => `<span class="tag">${k}</span>`).join('')}
          </div>
          ${d.alternatives.length ? `
            <div class="alternatives">
              <span>还需对比：</span>
              ${d.alternatives.map((x) => `<a href="#/method/${x.id}">${METHOD_BY_ID[x.id].title}</a>`).join('')}
            </div>
          ` : ''}
        </div>
        <div class="result-actions">
          <a class="btn btn-primary" href="#/method/${m.id}">查看方法详解 <span aria-hidden="true">→</span></a>
          ${examplesForMethod(m.id)[0] ? `<a class="btn btn-ghost" href="#/example/${examplesForMethod(m.id)[0].id}">看数值例题</a>` : ''}
        </div>
      </section>

      <section class="content-card diagnose-template">
        <div class="section-heading">
          <span class="section-icon" aria-hidden="true">📝</span>
          <h2>按模板写解答</h2>
        </div>
        <div class="prose">
          <blockquote><strong>第一步：</strong>${m.scene}</blockquote>
          ${m.steps}
        </div>
      </section>
      <section class="content-card">
        <div class="section-heading">
          <span class="section-icon" aria-hidden="true">⚠️</span>
          <h2>收尾前检查</h2>
        </div>
        <div class="prose">${m.notes}</div>
      </section>
    `;
  }

  /* ------------------------------ 自测刷题 ------------------------------ */

  function makeQuiz() {
    const short = shuffle(CALC_BANK.filter((q) => q.type === 'short' && q.examEligible !== false)).slice(0, 2);
    const long = shuffle(CALC_BANK.filter((q) => q.type === 'long' && q.examEligible !== false)).slice(0, 4);
    const shortQ = shuffle(SHORT_ANSWERS).slice(0, 2);
    return {
      short,
      long,
      shortQ,
      revealed: false,
      scores: {},
      id: Date.now()
    };
  }

  function quizTotal(quiz) {
    let total = 0;
    quiz.short.forEach((q) => { if (quiz.scores[q.id] != null) total += quiz.scores[q.id]; });
    quiz.long.forEach((q) => { if (quiz.scores[q.id] != null) total += quiz.scores[q.id]; });
    return total;
  }

  function scoreButtons(q, points, current) {
    const choices = [
      { label: '满分', value: points },
      { label: '一半', value: points / 2 },
      { label: '0 分', value: 0 }
    ];
    return `
      <div class="score-row" role="group" aria-label="自评得分">
        <span>自评：</span>
        ${choices.map((c) => `
          <button type="button" class="score-btn ${current === c.value ? 'active' : ''}"
            data-action="quiz-score" data-id="${q.id}" data-value="${c.value}">${c.label}</button>
        `).join('')}
      </div>
    `;
  }

  function quizQuestion(q, index, points, label, quiz) {
    const shown = quiz.revealed;
    const current = quiz.scores[q.id];
    return `
      <article class="paper-question">
        <div class="question-head">
          <span class="q-no">${index}</span>
          <div>
            <h3>${q.title}</h3>
            <span class="points">${label} · ${points} 分 · ${q.source}</span>
          </div>
        </div>
        <div class="prose question-text">${q.question}</div>
        ${shown ? `
          <div class="answer-box">
            <span class="answer-label">参考答案</span>
            <div class="prose">${q.solution}</div>
            <div class="mini-result">${q.result}</div>
            ${scoreButtons(q, points, current)}
          </div>
        ` : '<div class="answer-hidden">答案将在交卷后展开</div>'}
      </article>
    `;
  }

  function renderQuiz() {
    if (!state.quiz) {
      return `
        <header class="page-head">
          <span class="eyebrow">EXAM MODE</span>
          <h1>自测刷题</h1>
          <p>按照考试结构生成一套卷：6 道计算题（2 道 10 分 + 4 道 15 分，共 100 分），另附 2 道简答用于背诵自查。</p>
        </header>
        <div class="quiz-intro-grid">
          <section class="quiz-intro-main">
            <span class="aside-label">模拟卷结构</span>
            <h2>2×10 + 4×15 = 100</h2>
            <div class="exam-structure">
              <div><span>计算题 I</span><strong>2 题 × 10 分</strong><small>符号、游程、拟合优度等基础题</small></div>
              <div><span>计算题 II</span><strong>4 题 × 15 分</strong><small>W-M-W、置信区间、多组、区组等综合题</small></div>
              <div><span>简答题</span><strong>2 题 · 不计分</strong><small>概念背诵自查，答题后展开要点</small></div>
            </div>
            <button class="btn btn-primary btn-lg" type="button" data-action="quiz-generate">生成一套自测卷 <span aria-hidden="true">→</span></button>
            <p class="fine-print">计算题从 ${CALC_BANK.filter((q) => q.examEligible !== false).length} 道可考例题与 ${SHORT_ANSWERS.length} 个简答中随机抽取；随机重抽样/不考数值的拓展题不会进入自测卷。计算题可逐题自评，简答只展示背诵要点。</p>
          </section>
          <aside class="quiz-intro-side">
            <div class="aside-note">
              <strong>先写什么？</strong>
              <p>每道计算题至少写四行：① 假设；② 统计量及计算；③ 临界值或 p 值；④ 结合题意的结论。只写“拒绝/不拒绝”会丢过程分。</p>
            </div>
            <div class="aside-note">
              <strong>简答怎么背？</strong>
              <p>先记“关键词骨架”，再补一句解释。比如 Friedman：区组内编秩 + Q 统计量 + df=k−1。</p>
            </div>
          </aside>
        </div>
      `;
    }

    const quiz = state.quiz;
    const total = quizTotal(quiz);
    let n = 0;
    const shortHtml = quiz.short.map((q) => {
      n += 1;
      return quizQuestion(q, n, 10, '计算题', quiz);
    }).join('');
    const longHtml = quiz.long.map((q) => {
      n += 1;
      return quizQuestion(q, n, 15, '计算题', quiz);
    }).join('');
    const shortQHtml = quiz.shortQ.map((q, i) => `
      <article class="paper-question short-q">
        <div class="question-head">
          <span class="q-no">${i + 1}</span>
          <div>
            <h3>${q.title}</h3>
            <span class="points">简答 · 不计入 100 分</span>
          </div>
        </div>
        <div class="prose question-text">${q.question}</div>
        ${quiz.revealed ? `
          <div class="answer-box">
            <span class="answer-label">背诵要点</span>
            <ul class="point-list">${q.points.map((p) => `<li>${p}</li>`).join('')}</ul>
            <div class="memory-line"><strong>记忆：</strong>${q.memory}</div>
          </div>
        ` : '<div class="answer-hidden">交卷后展开背诵要点</div>'}
      </article>
    `).join('');

    return `
      <div class="quiz-paper" id="quizPaper">
        <header class="paper-head">
          <div>
            <span class="eyebrow">MOCK EXAM</span>
            <h1>非参数统计 · 模拟自测卷</h1>
            <p>计算题 100 分 · 简答 2 题（不计分） · 建议用时 90 分钟</p>
          </div>
          <div class="paper-total">
            <span>当前自评</span>
            <strong>${total} <small>/ 100</small></strong>
            <small>${total >= 90 ? '很稳，继续保持' : total >= 75 ? '不错，补齐易错点' : total >= 60 ? '及格线附近' : '建议再刷一套'}</small>
          </div>
        </header>

        <div class="paper-toolbar">
          ${!quiz.revealed
            ? '<button class="btn btn-primary" type="button" data-action="quiz-reveal">交卷并查看答案 <span aria-hidden="true">→</span></button>'
            : '<button class="btn btn-ghost" type="button" data-action="quiz-generate">换一套 <span aria-hidden="true">↻</span></button>'}
          <button class="btn btn-ghost" type="button" data-action="print">打印试卷</button>
        </div>

        <section class="paper-part">
          <div class="part-head">
            <h2>一、计算题（2 题 × 10 分）</h2>
            <span>共 20 分</span>
          </div>
          ${shortHtml}
        </section>

        <section class="paper-part">
          <div class="part-head">
            <h2>二、计算题（4 题 × 15 分）</h2>
            <span>共 60 分</span>
          </div>
          ${longHtml}
        </section>

        <section class="paper-part">
          <div class="part-head">
            <h2>三、简答题（2 题）</h2>
            <span>背诵自查 · 不计入 100 分</span>
          </div>
          ${shortQHtml}
        </section>
      </div>
    `;
  }

  /* ------------------------------ 简答背诵 ------------------------------ */

  function renderShort() {
    return `
      <header class="page-head">
        <span class="eyebrow">KEY CONCEPTS</span>
        <h1>简答背诵</h1>
        <p>覆盖第 1—8 章的高频概念题。先看问题，尝试自己说一遍，再展开要点核对；最后用“一句话记忆”收口。</p>
      </header>
      <div class="toolbar-row">
        <button class="btn btn-ghost" type="button" data-action="short-open-all">全部展开</button>
        <button class="btn btn-ghost" type="button" data-action="short-close-all">全部收起</button>
        <button class="btn btn-primary" type="button" data-action="short-random">随机抽一题 <span aria-hidden="true">↻</span></button>
      </div>
      <div class="short-grid">
        ${SHORT_ANSWERS.map((q, i) => `
          <details class="short-card" ${i === 0 && false ? 'open' : ''}>
            <summary>
              <span class="short-index">${String(i + 1).padStart(2, '0')}</span>
              <span class="short-title">${q.title}</span>
              <span class="short-arrow" aria-hidden="true">+</span>
            </summary>
            <div class="short-body">
              <p class="short-question">${q.question}</p>
              <ul class="point-list">${q.points.map((p) => `<li>${p}</li>`).join('')}</ul>
              <div class="memory-line"><strong>一句话记忆：</strong>${q.memory}</div>
            </div>
          </details>
        `).join('')}
      </div>
      <div class="short-tip">
        <strong>怎么用：</strong>先遮住要点，用“问题 → 要点 → 记忆句”的顺序口述；能说出 3 个关键词，再展开核对。考场简答按“定义 + 区别/优点 + 一句总结”组织。
      </div>
    `;
  }

  /* ------------------------------ 老师重点 ------------------------------ */

  function renderFocus() {
    const excluded = EXAM_EXCLUDED;
    const excludedExamples = CALC_BANK.filter((q) => q.examEligible === false);
    return `
      <header class="page-head">
        <span class="eyebrow">TEACHER'S ORDER</span>
        <h1>老师重点顺序</h1>
        <p>按任课教师画的顺序整理：第 1 章概念 → 第 2 章单样本 → 第 3 章两样本 → 第 4 章多组 → 第 5 章分类 → 第 6 章相关/回归 → 第 7—8 章密度与回归。开卷时先按这个顺序翻。</p>
      </header>

      <div class="focus-grid">
        <section class="focus-card accent">
          <span class="eyebrow">EXAM STRUCTURE</span>
          <h2>2×10 + 4×15 + 2 简答</h2>
          <div class="focus-stats">
            <div><strong>2</strong><span>道 10 分计算</span></div>
            <div><strong>4</strong><span>道 15 分计算</span></div>
            <div><strong>2</strong><span>道简答</span></div>
          </div>
          <p>计算题从书后例题和作业题中抽；随机生成类与计算量过大的题不考具体数值。</p>
        </section>
        <section class="focus-card">
          <span class="eyebrow">OPEN-BOOK TEMPLATE</span>
          <h2>计算题就抄这四行</h2>
          <ol class="focus-lines">
            <li><strong>假设：</strong>写 $H_0$、$H_1$，并注明单侧/双侧。</li>
            <li><strong>统计量：</strong>写公式、符号含义、代入数据。</li>
            <li><strong>临界值/p 值：</strong>写自由度、临界值或软件 p 值。</li>
            <li><strong>结论：</strong>拒绝/不拒绝，回到实际问题用一句话回答。</li>
          </ol>
        </section>
      </div>

      <section class="focus-order">
        <div class="section-intro compact">
          <div><span class="eyebrow">ORDER</span><h2>按老师顺序过一遍</h2></div>
          <p>标“不考计算”的只看思想、公式和适用场景；其余优先背步骤。</p>
        </div>
        ${CHAPTERS.map((c) => {
          const group = METHODS.filter((m) => m.chapter === c.no);
          if (!group.length) return '';
          return `
            <div class="focus-chapter">
              <div class="focus-chapter-head">
                <span class="chapter-label">CHAPTER ${String(c.no).padStart(2, '0')}</span>
                <h3>${c.name}</h3>
              </div>
              <div class="focus-rows">
                ${group.map((m) => `
                  <a class="focus-row ${m.exam === false ? 'off' : ''}" href="#/method/${m.id}">
                    <span class="focus-no">${String(m.no).padStart(2, '0')}</span>
                    <span class="focus-row-main">
                      <strong>${m.title}</strong>
                      <small>${m.role || '计算/简答'} · ${m.keywords.slice(0, 3).join(' / ')}</small>
                    </span>
                    ${m.exam === false ? '<span class="tag exam-off">不考计算</span>' : '<span class="focus-arrow">→</span>'}
                  </a>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </section>

      <section class="excluded-panel">
        <div class="section-intro compact">
          <div><span class="eyebrow">SKIP THE MATH</span><h2>这些不考具体数值</h2></div>
          <p>只记“是什么、为什么、怎么用”，不要背随机结果。</p>
        </div>
        <div class="excluded-grid">
          ${excluded.map((x) => `
            <a class="excluded-card" href="#/method/${x.methodId}">
              <strong>${x.title}</strong>
              <p>${x.reason}</p>
            </a>
          `).join('')}
        </div>
        ${excludedExamples.length ? `
          <div class="excluded-examples">
            <span>拓展例题（不进自测卷）：</span>
            ${excludedExamples.map((q) => `<a href="#/example/${q.id}">${q.title}</a>`).join('')}
          </div>
        ` : ''}
      </section>

      <section class="selection-panel">
        <div class="section-intro compact">
          <div><span class="eyebrow">QUICK SELECT</span><h2>简答：方法怎么选</h2></div>
          <a class="text-link" href="#/short">更多简答 →</a>
        </div>
        <div class="selection-grid">
          ${SELECTION_GUIDE.map((g) => `
            <article class="selection-card">
              <h3>${g.title}</h3>
              <p>${g.body}</p>
            </article>
          `).join('')}
        </div>
        <div class="focus-shortcuts">
          <a class="btn btn-primary" href="#/tests">看 ${TEST_BANK.length} 道课堂测试解析 <span aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" href="#/short">背简答</a>
          <a class="btn btn-ghost" href="#/quiz">刷一套自测卷</a>
        </div>
      </section>
    `;
  }

  /* ------------------------------ 课堂测试 ------------------------------ */

  function testCard(q, index) {
    const typeLabel = q.type === 'fill' ? '填空' : q.type === 'judge' ? '判断' : '单选';
    const options = q.options && q.options.length ? `
      <ol class="test-options">
        ${q.options.map((o, i) => `<li><span>${String.fromCharCode(65 + i)}</span>${o}</li>`).join('')}
      </ol>
    ` : '';
    return `
      <details class="test-card" id="test-${q.id}">
        <summary>
          <span class="test-no">${String(index).padStart(2, '0')}</span>
          <span class="test-summary-main">
            <strong>${q.topic}</strong>
            <small>${q.source} · 第 ${q.ch} 章</small>
          </span>
          <span class="test-type ${q.type}">${typeLabel}</span>
        </summary>
        <div class="test-body">
          <div class="prose test-question">${q.question}</div>
          ${options}
          <div class="test-answer">
            <span>答案</span>
            <div><strong>${q.answer}</strong>${q.explanation ? `<div class="prose">${q.explanation}</div>` : ''}</div>
          </div>
          <div class="tag-row">
            ${q.methodIds.map((id) => METHOD_BY_ID[id] ? `<a class="tag tag-link" href="#/method/${id}">${METHOD_BY_ID[id].title}</a>` : '').join('')}
          </div>
        </div>
      </details>
    `;
  }

  function renderTests(params) {
    const chapterParam = params.get('chapter');
    const chapter = chapterParam && /^\d$/.test(chapterParam) ? Number(chapterParam) : null;
    const list = TEST_BANK.filter((q) => !chapter || q.ch === chapter);
    let n = 0;
    return `
      <header class="page-head">
        <span class="eyebrow">CLASS TEST REVIEW</span>
        <h1>课堂测试解析</h1>
        <p>把这次上传的课堂测试按章节整理：先自己做，再点开看答案和解析。${TEST_BANK.length} 道题覆盖符号检验、游程、顺序统计量、W-M-W、J-T、Friedman、Cochran、分类数据、Kappa、中位数/分位数回归等。</p>
      </header>

      <div class="filter-bar" role="group" aria-label="按章节筛选测试题">
        <a class="filter-chip ${!chapter ? 'active' : ''}" href="#/tests">全部 <span>${TEST_BANK.length}</span></a>
        ${TEST_CHAPTERS.map((no) => `
          <a class="filter-chip ${chapter === no ? 'active' : ''}" href="#/tests?chapter=${no}">
            第 ${no} 章 <span>${TEST_BANK.filter((q) => q.ch === no).length}</span>
          </a>
        `).join('')}
      </div>

      <div class="test-list">
        ${list.map((q) => { n += 1; return testCard(q, n); }).join('')}
      </div>
    `;
  }

  /* ------------------------------ 搜索 ------------------------------ */

  function renderSearch(params) {
    const q = (params.get('q') || '').trim();
    state.searchQuery = q;
    if (!q) {
      return `
        <header class="page-head">
          <span class="eyebrow">SEARCH</span>
          <h1>站内搜索</h1>
          <p>输入方法名、题干关键词或概念，例如“Friedman”“区组”“中位数置信区间”“游程”。</p>
        </header>
        <div class="empty-state">
          <h2>还没有关键词</h2>
          <p>试试上方搜索框，或从方法笔记开始。</p>
          <a class="btn btn-primary" href="#/methods">打开方法笔记 →</a>
        </div>
      `;
    }

    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = (text) => {
      const hay = String(text || '').toLowerCase();
      return terms.every((t) => hay.includes(t));
    };

    const methods = METHODS.filter((m) => matches([
      m.title, m.subtitle, m.tags.join(' '), m.keywords.join(' '), m.scene, m.principle, m.notes
    ].join(' '))).sort((a, b) => {
      const score = (m) => {
        const title = m.title.toLowerCase();
        const subtitle = m.subtitle.toLowerCase();
        const meta = [m.keywords.join(' '), m.tags.join(' ')].join(' ').toLowerCase();
        let s = 0;
        if (terms.every((t) => title.includes(t))) s += 100;
        if (terms.every((t) => subtitle.includes(t))) s += 50;
        if (terms.every((t) => meta.includes(t))) s += 20;
        return s;
      };
      return score(b) - score(a) || a.no - b.no;
    });
    const examples = CALC_BANK.filter((x) => matches([
      x.title, x.source, x.question, x.solution, x.result, x.methodIds.map((id) => METHOD_BY_ID[id]?.title || '').join(' ')
    ].join(' ')));
    const shorts = SHORT_ANSWERS.filter((x) => matches([x.title, x.question, x.points.join(' '), x.memory].join(' ')));
    const tests = TEST_BANK.filter((x) => matches([x.topic, x.source, x.question, x.answer, x.explanation, (x.options || []).join(' ')].join(' ')));

    return `
      <header class="page-head">
        <span class="eyebrow">SEARCH</span>
        <h1>搜索：<span class="search-query">${esc(q)}</span></h1>
        <p>找到 ${methods.length} 个方法、${examples.length} 道例题、${tests.length} 道课堂测试、${shorts.length} 条简答。</p>
      </header>

      ${!methods.length && !examples.length && !tests.length && !shorts.length ? `
        <div class="empty-state">
          <h2>没有匹配结果</h2>
          <p>换一个更短的关键词，或直接去方法笔记按章节找。</p>
          <a class="btn btn-primary" href="#/methods">打开方法笔记 →</a>
        </div>
      ` : ''}

      ${methods.length ? `
        <section class="search-section">
          <div class="section-intro compact"><div><span class="eyebrow">METHODS</span><h2>方法</h2></div></div>
          <div class="method-grid">${methods.map(methodCard).join('')}</div>
        </section>
      ` : ''}

      ${examples.length ? `
        <section class="search-section">
          <div class="section-intro compact"><div><span class="eyebrow">EXAMPLES</span><h2>例题</h2></div></div>
          <div class="example-grid">${examples.map(exampleCard).join('')}</div>
        </section>
      ` : ''}

      ${tests.length ? `
        <section class="search-section">
          <div class="section-intro compact"><div><span class="eyebrow">CLASS TESTS</span><h2>课堂测试</h2></div></div>
          <div class="search-short-list">
            ${tests.slice(0, 12).map((x) => `
              <a href="#/tests" class="search-short-item">
                <strong>${x.topic}</strong>
                <span>${x.source} · 第 ${x.ch} 章</span>
              </a>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${shorts.length ? `
        <section class="search-section">
          <div class="section-intro compact"><div><span class="eyebrow">SHORT ANSWERS</span><h2>简答</h2></div></div>
          <div class="search-short-list">
            ${shorts.map((x) => `
              <a href="#/short" class="search-short-item">
                <strong>${x.title}</strong>
                <span>${excerpt(x.question, 90)}</span>
              </a>
            `).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  function renderNotFound(message) {
    return `
      <div class="empty-state">
        <span class="empty-mark" aria-hidden="true">∅</span>
        <h2>${message}</h2>
        <p>可能是链接写错了，或者内容已调整。</p>
        <a class="btn btn-primary" href="#/home">回到首页 →</a>
      </div>
    `;
  }

  function renderRoute(options) {
    const opts = options || {};
    const { path, params } = parseRoute();
    let html = '';
    let title = '';

    if (path === '/home' || path === '/') {
      html = renderHome(); title = '学习首页';
    } else if (path === '/focus') {
      html = renderFocus(); title = '老师重点';
    } else if (path === '/tests') {
      html = renderTests(params); title = '课堂测试';
    } else if (path === '/methods') {
      html = renderMethods(params); title = '方法笔记';
    } else if (path.startsWith('/method/')) {
      const id = decodeURIComponent(path.slice('/method/'.length));
      html = renderMethod(id); title = METHOD_BY_ID[id]?.title || '方法详情';
    } else if (path === '/diagnose') {
      html = renderDiagnose(); title = '做题诊断';
    } else if (path === '/examples') {
      html = renderExamples(); title = '例题精讲';
    } else if (path.startsWith('/example/')) {
      const id = decodeURIComponent(path.slice('/example/'.length));
      const q = CALC_BANK.find((x) => x.id === id);
      html = renderExample(id); title = q?.title || '例题详情';
    } else if (path === '/quiz') {
      html = renderQuiz(); title = '自测刷题';
    } else if (path === '/short') {
      html = renderShort(); title = '简答背诵';
    } else if (path === '/search') {
      html = renderSearch(params); title = '站内搜索';
    } else {
      html = renderNotFound('页面不存在'); title = '未找到';
    }

    app.innerHTML = html;
    topbarTitle.textContent = title;
    document.title = title + ' · 非参';
    if (searchInput) searchInput.value = path === '/search' ? (params.get('q') || '') : '';
    updateNav(path);
    closeSidebar();
    enhanceCodeBlocks();
    typeset();
    updateProgress();
    if (opts.scroll !== false) window.scrollTo(0, 0);
  }

  function renderCurrent(scroll) {
    renderRoute({ scroll: scroll !== false });
  }

  function updateNav(path) {
    let active = '';
    if (path === '/home' || path === '/') active = 'home';
    else if (path === '/focus') active = 'focus';
    else if (path === '/tests') active = 'tests';
    else if (path === '/methods' || path.startsWith('/method/') || path.startsWith('/methods?')) active = 'methods';
    else if (path === '/diagnose') active = 'diagnose';
    else if (path === '/examples' || path.startsWith('/example/')) active = 'examples';
    else if (path === '/quiz') active = 'quiz';
    else if (path === '/short') active = 'short';

    document.querySelectorAll('.side-nav a').forEach((a) => {
      const isActive = a.dataset.nav === active;
      a.classList.toggle('active', isActive);
      if (isActive) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function updateProgress() {
    const total = METHODS.length;
    const count = METHODS.filter((m) => state.mastered.has(m.id)).length;
    const text = document.getElementById('sideProgressText');
    const bar = document.getElementById('sideProgressBar');
    if (text) text.textContent = `${count} / ${total}`;
    if (bar) bar.style.width = `${total ? (count / total) * 100 : 0}%`;
  }

  function typeset() {
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(app, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: 'ignore',
        trust: false
      });
    } catch (e) {
      console.error('公式渲染失败', e);
    }
  }

  function enhanceCodeBlocks() {
    app.querySelectorAll('pre').forEach((pre) => {
      if (pre.parentElement && pre.parentElement.classList.contains('code-wrap')) return;
      const wrap = document.createElement('div');
      wrap.className = 'code-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-code';
      button.dataset.action = 'copy-code';
      button.textContent = '复制';
      wrap.appendChild(button);
    });
  }

  /* ------------------------------ 事件 ------------------------------ */

  function handleAction(action, target) {
    if (action === 'toggle-mastered') {
      const id = target.dataset.id;
      if (!id) return;
      if (state.mastered.has(id)) state.mastered.delete(id);
      else state.mastered.add(id);
      saveMastered();
      renderCurrent(false);
      return;
    }

    if (action === 'example-filter') {
      state.exampleFilter = target.dataset.value || 'all';
      renderCurrent(false);
      return;
    }

    if (action === 'random-example') {
      const q = CALC_BANK[Math.floor(Math.random() * CALC_BANK.length)];
      go(`#/example/${q.id}`);
      return;
    }

    if (action === 'random-short') {
      const cards = [...app.querySelectorAll('.short-card')];
      if (!cards.length) return;
      const card = cards[Math.floor(Math.random() * cards.length)];
      card.open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (action === 'short-open-all') {
      app.querySelectorAll('.short-card').forEach((d) => { d.open = true; });
      return;
    }

    if (action === 'short-close-all') {
      app.querySelectorAll('.short-card').forEach((d) => { d.open = false; });
      return;
    }

    if (action === 'sample') {
      const input = document.getElementById('diagnoseInput');
      const i = Number(target.dataset.index);
      if (input && SAMPLE_QUESTIONS[i]) {
        input.value = SAMPLE_QUESTIONS[i];
        input.focus();
      }
      return;
    }

    if (action === 'diagnose-run') {
      const input = document.getElementById('diagnoseInput');
      const text = input ? input.value.trim() : '';
      if (!text) {
        if (input) input.focus();
        return;
      }
      const results = scoreDiagnosis(text);
      const top = results[0];
      const low = !top || top.score < 4;
      state.diagnosis = {
        text,
        lowConfidence: low,
        top: low ? null : top,
        alternatives: low ? results.slice(0, 3) : results.slice(1, 4)
      };
      renderCurrent(false);
      const resultEl = app.querySelector('.diagnose-result');
      if (resultEl) resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (action === 'quiz-generate') {
      state.quiz = makeQuiz();
      renderCurrent(false);
      const paper = document.getElementById('quizPaper');
      if (paper) paper.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (action === 'quiz-reveal') {
      if (state.quiz) state.quiz.revealed = true;
      renderCurrent(false);
      return;
    }

    if (action === 'quiz-score') {
      if (!state.quiz) return;
      const id = target.dataset.id;
      const value = Number(target.dataset.value);
      if (state.quiz.scores[id] === value) {
        delete state.quiz.scores[id];
      } else {
        state.quiz.scores[id] = value;
      }
      renderCurrent(false);
      return;
    }

    if (action === 'print') {
      window.print();
      return;
    }

    if (action === 'copy-code') {
      const wrap = target.closest('.code-wrap');
      const code = wrap ? wrap.querySelector('code') : null;
      if (!code) return;
      const text = code.innerText;
      const done = () => {
        const old = target.textContent;
        target.textContent = '已复制 ✓';
        setTimeout(() => { target.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
      } else {
        fallbackCopy(text, done);
      }
    }
  }

  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    } catch (e) {
      /* ignore */
    }
  }

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    if (target.matches('a')) return;
    event.preventDefault();
    handleAction(target.dataset.action, target);
  });

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const q = searchInput.value.trim();
      if (!q) {
        searchInput.focus();
        return;
      }
      go(`#/search?q=${encodeURIComponent(q)}`);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSidebar();
  });

  function openSidebar() {
    document.body.classList.add('sidebar-open');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    document.body.classList.remove('sidebar-open');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
  }

  if (menuButton) menuButton.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (scrim) scrim.addEventListener('click', closeSidebar);
  sidebar.querySelectorAll('.side-nav a, .brand, .sidebar-chapters a').forEach((a) => {
    a.addEventListener('click', closeSidebar);
  });

  window.addEventListener('scroll', () => {
    if (!backToTop) return;
    backToTop.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  window.addEventListener('hashchange', () => renderRoute({ scroll: true }));

  // 首次进入：无 hash 时补上首页，保证可刷新/可分享
  if (!window.location.hash) {
    try {
      history.replaceState(null, '', '#/home');
    } catch (e) {
      window.location.hash = '#/home';
    }
  }
  renderRoute({ scroll: true });
})();
