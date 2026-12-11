/* ==========================================================================
   PCAO-F V2 & CCAO-F KINETIC STUDIO ENGINE (app.js)
   Single-page two-track engine reading questions.js
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "PCAOF_STUDIO_STATE_V4";
  const THEME_KEY = "PCAOF_THEME";

  const DEFAULT_STATE = {
    theme: "dark",
    examTrack: "exam1", // "exam1" | "exam2"
    activeView: "overview", // "overview" | "workbench"
    currentId: 1,
    streak: 0,
    selected: {},
    confirmed: {},
    bookmarks: [],
    filterType: "all", // "all" | "extras" | "domain" | "section"
    activeFilterValue: "ALL",
    statusFilter: "all" // "all" | "flagged" | "wrong"
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const p = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...p,
        examTrack: p.examTrack === "exam2" ? "exam2" : "exam1",
        activeView: p.activeView === "workbench" ? "workbench" : "overview",
        streak: Number(p.streak) || 0,
        selected: p.selected || {},
        confirmed: p.confirmed || {},
        bookmarks: Array.isArray(p.bookmarks) ? p.bookmarks : []
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage limits
    }
  }

  let state = loadState();
  let lastRenderedQuestionId = null;

  const esc = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* ------------------------------------------------------------------------
     TRACK-AWARE DATA SELECTORS
     ------------------------------------------------------------------------ */
  const getData = () => window.PCAOF_DATA || {};
  const getAllQuestions = () => getData().QUESTIONS || [];
  const getExams = () => getData().EXAMS || [];

  function getActiveExamMeta() {
    const exams = getExams();
    return (
      exams.find((e) => e.id === state.examTrack) ||
      exams[0] || {
        id: "exam1",
        shortTitle: "Exam 1: Core Foundations",
        totalQuestions: getAllQuestions().length,
        milestones: [25, 50, 100, 150, 200, 263]
      }
    );
  }

  function getTrackQuestions(trackId = state.examTrack) {
    return getAllQuestions().filter(
      (q) => !Array.isArray(q.tracks) || q.tracks.includes(trackId)
    );
  }

  function getTrackCategories(trackId = state.examTrack) {
    return (getData().CATEGORIES || []).filter(
      (c) => !Array.isArray(c.tracks) || c.tracks.includes(trackId)
    );
  }

  function getTrackSectionsOrder(trackId = state.examTrack) {
    const allowedCats = new Set(getTrackCategories(trackId).map((c) => c.id));
    const trackSections = new Set(
      getTrackQuestions(trackId)
        .filter((q) => allowedCats.has(q.category))
        .map((q) => q.section)
    );
    const canonical = getData().SECTIONS_ORDER || [];
    const ordered = canonical.filter((s) => trackSections.has(s));
    trackSections.forEach((s) => {
      if (!ordered.includes(s)) ordered.push(s);
    });
    return ordered;
  }

  function getByIdInTrack(id) {
    const numId = Number(id);
    return getTrackQuestions().find((q) => q.id === numId) || null;
  }

  function computeStats(trackId = state.examTrack) {
    const qs = getTrackQuestions(trackId);
    const total = qs.length;
    const idSet = new Set(qs.map((q) => q.id));
    const answeredIds = Object.keys(state.confirmed)
      .map(Number)
      .filter((id) => state.confirmed[id] && idSet.has(id));
    const answeredCount = answeredIds.length;

    let correctCount = 0;
    answeredIds.forEach((id) => {
      const q = qs.find((item) => item.id === id);
      if (q && state.selected[id] === q.correct) correctCount++;
    });

    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    const progress = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

    return { total, answeredCount, correctCount, accuracy, progress };
  }

  function getActiveQuestionPool() {
    let pool = getTrackQuestions();

    if (state.filterType === "extras" && state.examTrack === "exam2") {
      pool = pool.filter((q) => Array.isArray(q.tracks) && !q.tracks.includes("exam1"));
    } else if (state.filterType === "domain" && state.activeFilterValue !== "ALL") {
      pool = pool.filter((q) => q.category === state.activeFilterValue);
    } else if (state.filterType === "section" && state.activeFilterValue !== "ALL") {
      pool = pool.filter((q) => q.section === state.activeFilterValue);
    }

    if (state.statusFilter === "flagged") {
      pool = pool.filter((q) => state.bookmarks.includes(q.id));
    } else if (state.statusFilter === "wrong") {
      pool = pool.filter((q) => state.confirmed[q.id] && state.selected[q.id] !== q.correct);
    }

    return pool;
  }

  function ensureValidCurrentId() {
    const pool = getActiveQuestionPool();
    if (pool.length > 0) {
      if (!pool.some((q) => q.id === state.currentId)) {
        state.currentId = pool[0].id;
      }
      return;
    }
    const trackQs = getTrackQuestions();
    if (trackQs.length > 0 && !getByIdInTrack(state.currentId)) {
      state.currentId = trackQs[0].id;
    }
  }

  /* ------------------------------------------------------------------------
     ANIMATED COUNTERS, SPOTLIGHT HOVER, TOAST & CONFETTI
     ------------------------------------------------------------------------ */
  function animateNumber(el, targetValue, suffix = "", duration = 380) {
    if (!el) return;
    const startVal = parseInt(el.textContent, 10) || 0;
    if (startVal === targetValue) {
      el.textContent = `${targetValue}${suffix}`;
      return;
    }
    const startTime = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(startVal + (targetValue - startVal) * eased);
      el.textContent = `${val}${suffix}`;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function bindSpotlightHover() {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  function toast(message) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = message;
    container.appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }

  function triggerCelebration(intensity = 40) {
    const canvas = document.getElementById("celebration-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#E07A5F", "#F0A36E", "#4ADE80", "#FBBF24", "#60A5FA"];
    const particles = [];
    for (let i = 0; i < intensity; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() * 240 - 120),
        y: canvas.height * 0.44 + (Math.random() * 90 - 45),
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.72) * 14 - 3,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 12,
        alpha: 1
      });
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rotation += p.rSpeed;
        p.alpha -= 0.019;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });
      if (alive) requestAnimationFrame(render);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    render();
  }

  /* ------------------------------------------------------------------------
     THEME CONTROLLER
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const clean = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", clean);
    state.theme = clean;
    try {
      localStorage.setItem(THEME_KEY, clean);
    } catch {
      // ignore
    }
    saveState();

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-theme-btn") === clean);
    });
  }

  function initTheme() {
    let saved = "dark";
    try {
      const q = new URLSearchParams(window.location.search).get("theme");
      saved = q === "light" || q === "dark" ? q : localStorage.getItem(THEME_KEY) || state.theme || "dark";
    } catch {
      saved = state.theme || "dark";
    }
    applyTheme(saved);
    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-theme-btn")));
    });
  }

  /* ------------------------------------------------------------------------
     VIEW & TRACK ROUTING
     ------------------------------------------------------------------------ */
  function syncBrowserUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      params.set("track", state.examTrack);
      if (state.activeView === "workbench") params.set("view", "workbench");
      else params.delete("view");
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}?${params.toString()}${window.location.hash || ""}`
      );
    } catch {
      // ignore file:// restrictions
    }
  }

  function setView(viewName, scrollTargetId = null) {
    state.activeView = viewName === "workbench" ? "workbench" : "overview";
    const overviewEl = document.getElementById("overview-view");
    const workbenchEl = document.getElementById("workbench-view");
    const rail = document.getElementById("top-progress-rail");

    if (overviewEl) overviewEl.hidden = state.activeView !== "overview";
    if (workbenchEl) workbenchEl.hidden = state.activeView !== "workbench";
    if (rail) rail.classList.toggle("visible", state.activeView === "workbench");

    document.querySelectorAll("[data-nav-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-nav-view") === state.activeView);
    });

    if (state.activeView === "workbench") {
      ensureValidCurrentId();
      renderWorkbenchControls();
      renderArena(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      renderOverview();
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    saveState();
    syncBrowserUrl();
  }

  function switchExamTrack(trackId) {
    if (trackId !== "exam1" && trackId !== "exam2") return;
    if (state.examTrack !== trackId) {
      state.examTrack = trackId;
      if (trackId === "exam1") {
        if (state.filterType === "extras") {
          state.filterType = "all";
          state.activeFilterValue = "ALL";
        } else if (
          state.filterType === "domain" &&
          !getTrackCategories("exam1").some((c) => c.id === state.activeFilterValue)
        ) {
          state.filterType = "all";
          state.activeFilterValue = "ALL";
        } else if (
          state.filterType === "section" &&
          !getTrackSectionsOrder("exam1").includes(state.activeFilterValue)
        ) {
          state.filterType = "all";
          state.activeFilterValue = "ALL";
        }
      }
      ensureValidCurrentId();
      saveState();
      syncBrowserUrl();
      const meta = getActiveExamMeta();
      toast(`Active Track: ${meta.shortTitle} (${meta.totalQuestions} MCQs)`);
    }

    renderOverview();
    renderWorkbenchControls();
    if (state.activeView === "workbench") renderArena(true);
  }

  function launchFilteredWorkbench(filterType, filterVal) {
    state.filterType = filterType;
    state.activeFilterValue = filterVal;
    state.statusFilter = "all";
    document.querySelectorAll("[data-status-filter]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-status-filter") === "all");
    });

    const pool = getActiveQuestionPool();
    if (pool.length > 0) state.currentId = pool[0].id;
    setView("workbench");
  }

  /* ------------------------------------------------------------------------
     OVERVIEW DASHBOARD RENDERER
     ------------------------------------------------------------------------ */
  function renderOverview() {
    const activeMeta = getActiveExamMeta();
    const stats = computeStats();
    const categories = getTrackCategories();
    const sections = getTrackSectionsOrder();

    const navBadge = document.getElementById("nav-brand-badge");
    if (navBadge) navBadge.textContent = `${stats.total}Q`;

    const pillText = document.getElementById("hero-pill-text");
    if (pillText) {
      pillText.textContent =
        state.examTrack === "exam2"
          ? `EXAM 2 • ALL ${stats.total} FULL AI WORKER SCENARIOS LIVE`
          : `EXAM 1 • ALL ${stats.total} CORE FOUNDATION SCENARIOS LIVE`;
    }

    // 1. Two-Track Spotlight Cards
    const trackGrid = document.getElementById("home-exam-track-grid");
    if (trackGrid) {
      trackGrid.innerHTML = getExams()
        .map((ex) => {
          const isAct = ex.id === state.examTrack;
          const exStats = computeStats(ex.id);
          return `
            <button type="button" class="exam-track-card spotlight-card ${isAct ? "active" : ""}" data-select-track="${ex.id}">
              <div>
                <div class="exam-track-top">
                  <span class="exam-track-badge">${esc(ex.badge)}</span>
                  <span class="exam-track-count">${ex.totalQuestions} MCQs</span>
                </div>
                <h3 class="exam-track-title" style="margin-top:12px;">${esc(ex.shortTitle)}</h3>
                <p class="exam-track-desc" style="margin-top:6px;">${esc(ex.description)}</p>
              </div>
              <div class="exam-track-footer">
                <span>${ex.domainCount} Domains • ${ex.sectionCount} Modules • ${exStats.answeredCount}/${ex.totalQuestions} Done</span>
                <span class="exam-active-indicator">● Active</span>
              </div>
            </button>
          `;
        })
        .join("");

      trackGrid.querySelectorAll("[data-select-track]").forEach((btn) => {
        btn.addEventListener("click", () => switchExamTrack(btn.getAttribute("data-select-track")));
      });
    }

    // 2. Hero Action Buttons
    const heroActions = document.getElementById("home-hero-actions");
    if (heroActions) {
      let html = `
        <button type="button" class="btn btn-primary" id="hero-start-all-btn">
          <span>🎲 Launch ${esc(activeMeta.shortTitle)} (${stats.total} Qs)</span>
          <span>→</span>
        </button>
        <a class="btn btn-outline" href="#curriculum" data-scroll-overview="curriculum">
          <span>📚 Explore ${sections.length} Modules</span>
        </a>
      `;

      if (state.examTrack === "exam2") {
        const extrasLen = getTrackQuestions("exam2").filter(
          (q) => Array.isArray(q.tracks) && !q.tracks.includes("exam1")
        ).length;
        html += `
          <button type="button" class="btn btn-outline" id="hero-extras-btn">
            <span>🆕 New Exam 2 Parts Only (${extrasLen} Qs)</span>
          </button>
        `;
      }

      heroActions.innerHTML = html;
      const startBtn = document.getElementById("hero-start-all-btn");
      if (startBtn) startBtn.addEventListener("click", () => launchFilteredWorkbench("all", "ALL"));
      const extrasBtn = document.getElementById("hero-extras-btn");
      if (extrasBtn) extrasBtn.addEventListener("click", () => launchFilteredWorkbench("extras", "EXTRAS"));
    }

    // 3. Metrics Animation
    const ringFg = document.getElementById("home-ring-fg");
    if (ringFg) {
      const circ = 2 * Math.PI * 23;
      ringFg.style.strokeDashoffset = circ - (circ * stats.progress) / 100;
    }
    animateNumber(document.getElementById("home-ring-pct"), stats.progress, "%");
    animateNumber(document.getElementById("home-stat-total"), stats.total);
    animateNumber(document.getElementById("home-stat-live"), stats.total);
    const statConfirmed = document.getElementById("home-stat-confirmed");
    if (statConfirmed) statConfirmed.textContent = `${stats.answeredCount}/${stats.total}`;
    animateNumber(document.getElementById("home-stat-accuracy"), stats.accuracy, "%");

    // 4. Domains Bento Grid
    const domainsTitle = document.getElementById("home-domains-title");
    if (domainsTitle) domainsTitle.textContent = `${categories.length} Assessment Domains (${esc(activeMeta.shortTitle)})`;

    const domainHost = document.getElementById("home-domain-grid");
    if (domainHost) {
      const trackQs = getTrackQuestions();
      domainHost.innerHTML = categories
        .map((cat, idx) => {
          const catQs = trackQs.filter((q) => q.category === cat.id);
          const answered = catQs.filter((q) => state.confirmed[q.id]).length;
          const total = catQs.length;
          const pct = total ? Math.round((answered / total) * 100) : 0;

          return `
            <article class="domain-card spotlight-card reveal-stagger" style="--stagger:${idx};">
              <div>
                <div class="domain-card-top">
                  <span class="domain-badge">${cat.icon} ${esc(cat.short)}</span>
                  <span class="domain-progress-stat">${answered}/${total} Done (${pct}%)</span>
                </div>
                <h3 class="domain-title">${esc(cat.id)}</h3>
                <p class="domain-desc">${esc(cat.description)}</p>
                <div class="domain-bar"><div class="domain-bar-fill" style="width:${pct}%;"></div></div>
                <div class="domain-topics">
                  ${cat.topics.map((t) => `<span class="topic-tag">${esc(t)}</span>`).join("")}
                </div>
              </div>
              <button type="button" class="btn btn-outline btn-sm" style="width:100%;" data-open-domain="${esc(cat.id)}">
                Practice Domain (${total} Qs) →
              </button>
            </article>
          `;
        })
        .join("");

      domainHost.querySelectorAll("[data-open-domain]").forEach((btn) => {
        btn.addEventListener("click", () => launchFilteredWorkbench("domain", btn.getAttribute("data-open-domain")));
      });
    }

    // 5. Module Tiles
    const currTitle = document.getElementById("home-curriculum-title");
    if (currTitle) currTitle.textContent = `Targeted Module Practice (${sections.length} Sections)`;

    const sectionHost = document.getElementById("home-section-grid");
    if (sectionHost) {
      const trackQs = getTrackQuestions();
      sectionHost.innerHTML = sections
        .map((secName, idx) => {
          const secQs = trackQs.filter((q) => q.section === secName);
          const done = secQs.filter((q) => state.confirmed[q.id]).length;
          return `
            <button type="button" class="chapter-tile spotlight-card reveal-stagger" style="--stagger:${Math.min(idx, 12)};" data-open-section="${esc(secName)}">
              <div class="chapter-tile-header">
                <span class="chapter-num">MOD ${String(idx + 1).padStart(2, "0")}</span>
                <span class="chapter-count">${done}/${secQs.length} Done</span>
              </div>
              <div class="chapter-name">${esc(secName)}</div>
              <div class="chapter-tile-cta">
                <span>Drill Module (${secQs.length} Qs)</span>
                <span>→</span>
              </div>
            </button>
          `;
        })
        .join("");

      sectionHost.querySelectorAll("[data-open-section]").forEach((btn) => {
        btn.addEventListener("click", () => launchFilteredWorkbench("section", btn.getAttribute("data-open-section")));
      });
    }
  }

  function initTeaser() {
    const teaserContainer = document.getElementById("teaser-card");
    if (!teaserContainer) return;
    const teaserOpts = teaserContainer.querySelectorAll("[data-teaser-opt]");
    const feedbackBox = document.getElementById("teaser-feedback");

    teaserOpts.forEach((btn) => {
      btn.addEventListener("click", () => {
        const opt = btn.getAttribute("data-teaser-opt");
        teaserOpts.forEach((b) => (b.style.borderColor = "var(--border-subtle)"));
        if (!feedbackBox) return;

        feedbackBox.style.display = "block";
        if (opt === "A") {
          btn.style.borderColor = "var(--success-border)";
          btn.style.background = "var(--success-bg)";
          feedbackBox.style.background = "var(--success-bg)";
          feedbackBox.style.color = "var(--success-text)";
          feedbackBox.style.border = "1px solid var(--success-border)";
          feedbackBox.innerHTML =
            "<strong>✓ Verified Correct (Option A):</strong> Cloud work sessions run inside isolated temporary microVM sandboxes wiped on termination—outputs must be saved to durable external destinations.";
          triggerCelebration(28);
        } else {
          btn.style.borderColor = "var(--error-border)";
          btn.style.background = "var(--error-bg)";
          feedbackBox.style.background = "var(--error-bg)";
          feedbackBox.style.color = "var(--error-text)";
          feedbackBox.style.border = "1px solid var(--error-border)";
          feedbackBox.innerHTML = `<strong>✕ Incorrect (Option ${opt}):</strong> Sandboxes are ephemeral execution microVMs cleared on session end rather than quarantined directories or vector transfers.`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     WORKBENCH CONTROLLER
     ------------------------------------------------------------------------ */
  function closeTopicMenu() {
    const topicDropdown = document.getElementById("topic-dropdown");
    const topicBtn = document.getElementById("topic-dropdown-btn");
    if (topicDropdown && topicBtn) {
      topicDropdown.classList.remove("open");
      topicBtn.setAttribute("aria-expanded", "false");
    }
  }

  function syncTopicDropdownUI() {
    const topicDropdown = document.getElementById("topic-dropdown");
    const topicLabel = document.getElementById("topic-dropdown-label");
    const topicCount = document.getElementById("topic-dropdown-count");
    const topicMenu = document.getElementById("topic-dropdown-menu");
    if (!topicDropdown || !topicMenu) return;

    const sections = getTrackSectionsOrder();
    const trackQs = getTrackQuestions();
    const isSection = state.filterType === "section" && state.activeFilterValue !== "ALL";

    if (isSection) {
      const idx = sections.indexOf(state.activeFilterValue);
      const tag = idx >= 0 ? `MOD ${String(idx + 1).padStart(2, "0")}: ` : "";
      const secTotal = trackQs.filter((q) => q.section === state.activeFilterValue).length;
      if (topicLabel) topicLabel.textContent = `${tag}${state.activeFilterValue}`;
      if (topicCount) topicCount.textContent = `${secTotal} Qs`;
    } else if (state.filterType === "extras" && state.examTrack === "exam2") {
      if (topicLabel) topicLabel.textContent = "Exam 2 New Parts Only";
      if (topicCount) topicCount.textContent = `${getActiveQuestionPool().length} Qs`;
    } else {
      if (topicLabel) topicLabel.textContent = "All Topics (Random)";
      if (topicCount) topicCount.textContent = `${getActiveQuestionPool().length} Qs`;
    }

    const activeVal = isSection ? state.activeFilterValue : "ALL";
    topicMenu.querySelectorAll("[data-topic-val]").forEach((opt) => {
      const isAct = opt.getAttribute("data-topic-val") === activeVal;
      opt.classList.toggle("active", isAct);
      opt.setAttribute("aria-selected", isAct ? "true" : "false");
    });
  }

  function renderWorkbenchControls() {
    const stats = computeStats();
    const trackQs = getTrackQuestions();
    const sections = getTrackSectionsOrder();
    const categories = getTrackCategories();

    const navBadge = document.getElementById("nav-brand-badge");
    if (navBadge) navBadge.textContent = `${stats.total}Q`;

    const streakEl = document.getElementById("streak-pill");
    if (streakEl) streakEl.textContent = `🔥 Streak: ${state.streak}`;

    const trackSwitch = document.getElementById("workbench-track-switch");
    if (trackSwitch) {
      trackSwitch.innerHTML = getExams()
        .map(
          (ex) => `
            <button type="button" class="track-pill-btn ${ex.id === state.examTrack ? "active" : ""}" data-wb-track="${ex.id}">
              ${ex.id === "exam1" ? "Exam 1" : "Exam 2"} (${ex.totalQuestions}Q)
            </button>
          `
        )
        .join("");

      trackSwitch.querySelectorAll("[data-wb-track]").forEach((btn) => {
        btn.addEventListener("click", () => switchExamTrack(btn.getAttribute("data-wb-track")));
      });
    }

    const filterContainer = document.getElementById("filter-chips-container");
    if (filterContainer) {
      const chips = [{ type: "all", val: "ALL", label: `🎲 All (${trackQs.length})` }];
      if (state.examTrack === "exam2") {
        const extrasLen = trackQs.filter((q) => !q.tracks.includes("exam1")).length;
        chips.push({ type: "extras", val: "EXTRAS", label: `🆕 New Only (${extrasLen})` });
      }
      categories.forEach((c) => chips.push({ type: "domain", val: c.id, label: `${c.icon} ${c.short}` }));

      filterContainer.innerHTML = chips
        .map(
          (c) =>
            `<button type="button" class="filter-chip ${
              state.filterType === c.type && state.activeFilterValue === c.val ? "active" : ""
            }" data-filter-type="${c.type}" data-filter-val="${esc(c.val)}">${esc(c.label)}</button>`
        )
        .join("");

      filterContainer.querySelectorAll("[data-filter-val]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.filterType = btn.getAttribute("data-filter-type");
          state.activeFilterValue = btn.getAttribute("data-filter-val");
          ensureValidCurrentId();
          closeTopicMenu();
          saveState();
          renderWorkbenchControls();
          renderArena(true);
        });
      });
    }

    const topicMenu = document.getElementById("topic-dropdown-menu");
    if (topicMenu) {
      const sectionCounts = {};
      trackQs.forEach((q) => {
        sectionCounts[q.section] = (sectionCounts[q.section] || 0) + 1;
      });

      let menuHtml = `
        <button type="button" class="topic-option-item" role="option" data-topic-val="ALL">
          <span class="topic-option-main">
            <span class="topic-option-mod">ALL</span>
            <span class="topic-option-title">All Topics (Random Order)</span>
          </span>
          <span class="topic-option-meta">${trackQs.length} Qs</span>
        </button>
        <div class="topic-option-divider"></div>
      `;

      sections.forEach((sec, idx) => {
        menuHtml += `
          <button type="button" class="topic-option-item" role="option" data-topic-val="${esc(sec)}">
            <span class="topic-option-main">
              <span class="topic-option-mod">MOD ${String(idx + 1).padStart(2, "0")}</span>
              <span class="topic-option-title">${esc(sec)}</span>
            </span>
            <span class="topic-option-meta">${sectionCounts[sec] || 0} Qs</span>
          </button>
        `;
      });

      topicMenu.innerHTML = menuHtml;
      syncTopicDropdownUI();

      topicMenu.querySelectorAll("[data-topic-val]").forEach((opt) => {
        opt.addEventListener("click", () => {
          const val = opt.getAttribute("data-topic-val");
          if (val === "ALL") {
            state.filterType = "all";
            state.activeFilterValue = "ALL";
            toast(`Showing all ${trackQs.length} scenarios`);
          } else {
            state.filterType = "section";
            state.activeFilterValue = val;
            toast(`Module: ${val}`);
          }
          ensureValidCurrentId();
          closeTopicMenu();
          saveState();
          renderWorkbenchControls();
          renderArena(true);
        });
      });
    }

    document.querySelectorAll("[data-status-filter]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-status-filter") === state.statusFilter);
    });
  }

  function renderMatrix() {
    const matrixHost = document.getElementById("matrix-grid");
    if (!matrixHost) return;
    const pool = getActiveQuestionPool();

    const matrixTitle = document.getElementById("matrix-header-title");
    if (matrixTitle) {
      if (state.filterType === "section") matrixTitle.textContent = `Module: ${state.activeFilterValue} (${pool.length})`;
      else if (state.filterType === "domain") matrixTitle.textContent = `Domain: ${state.activeFilterValue} (${pool.length})`;
      else if (state.filterType === "extras") matrixTitle.textContent = `Exam 2 New Parts (${pool.length})`;
      else matrixTitle.textContent = `${getActiveExamMeta().shortTitle} (${pool.length})`;
    }

    if (pool.length === 0) {
      matrixHost.innerHTML = `<div style="grid-column:1/-1; padding:8px; color:var(--ink-muted); font-size:0.84rem;">No questions match this filter yet.</div>`;
      return;
    }

    matrixHost.innerHTML = pool
      .map((item) => {
        let cls = "matrix-btn";
        if (item.id === state.currentId) cls += " active";
        if (state.bookmarks.includes(item.id)) cls += " bookmarked";
        if (state.confirmed[item.id]) {
          cls += state.selected[item.id] === item.correct ? " answered-correct" : " answered-incorrect";
        }
        return `<button type="button" class="${cls}" data-goto-id="${item.id}">${item.id}</button>`;
      })
      .join("");

    matrixHost.querySelectorAll("[data-goto-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentId = Number(btn.getAttribute("data-goto-id"));
        saveState();
        renderArena(true);
      });
    });
  }

  function renderArena(animateSlide = false) {
    const stats = computeStats();
    const confirmedLabel = document.getElementById("quiz-stat-confirmed");
    const accuracyLabel = document.getElementById("quiz-stat-accuracy");
    const streakEl = document.getElementById("streak-pill");
    const progressFill = document.getElementById("top-progress-fill");

    if (confirmedLabel) confirmedLabel.textContent = `${stats.answeredCount} / ${stats.total} Confirmed`;
    if (accuracyLabel) accuracyLabel.textContent = `${stats.accuracy}% Accuracy`;
    if (streakEl) streakEl.textContent = `🔥 Streak: ${state.streak}`;
    if (progressFill) progressFill.style.width = `${stats.progress}%`;

    const pool = getActiveQuestionPool();
    let q = getByIdInTrack(state.currentId);
    if (!q || (pool.length > 0 && !pool.some((item) => item.id === q.id))) {
      q = pool[0] || getTrackQuestions()[0] || null;
      if (q) state.currentId = q.id;
    }
    if (!q) return;

    const card = document.getElementById("question-card");
    if (card && (animateSlide || lastRenderedQuestionId !== q.id)) {
      card.classList.remove("is-switching");
      void card.offsetWidth; // trigger CSS reflow for spring transition
      card.classList.add("is-switching");
      lastRenderedQuestionId = q.id;
    }

    const emptyPool = pool.length === 0;
    const bcDomain = document.getElementById("breadcrumb-domain");
    const bcSection = document.getElementById("breadcrumb-section");
    const bcId = document.getElementById("breadcrumb-id");
    const bookmarkBtn = document.getElementById("bookmark-btn");

    if (bcDomain) bcDomain.textContent = q.category || q.chapter;
    if (bcSection) bcSection.textContent = q.section;
    if (bcId) bcId.textContent = `Scenario #${q.id} of ${stats.total}`;

    const isBookmarked = state.bookmarks.includes(q.id);
    if (bookmarkBtn) {
      bookmarkBtn.classList.toggle("bookmarked", isBookmarked);
      bookmarkBtn.innerHTML = isBookmarked ? "★ Bookmarked" : "☆ Bookmark";
    }

    const stemEl = document.getElementById("question-stem");
    if (stemEl) {
      stemEl.textContent = emptyPool
        ? "No scenarios match this status filter yet. Switch back to 'All' above to continue."
        : q.question;
    }

    const optionsHost = document.getElementById("options-list");
    const isConfirmed = Boolean(state.confirmed[q.id]);
    const userSelected = state.selected[q.id];

    if (optionsHost) {
      if (emptyPool) {
        optionsHost.innerHTML = "";
      } else {
        optionsHost.innerHTML = ["A", "B", "C", "D"]
          .map((k) => {
            let cls = "";
            if (userSelected === k) cls += " selected";
            if (isConfirmed) {
              if (k === q.correct) cls += " correct-revealed";
              else if (userSelected === k && userSelected !== q.correct) cls += " incorrect-revealed";
            }
            return `
              <div class="option-item${cls}" data-option-key="${k}">
                <div class="option-badge">${k}</div>
                <div class="option-text">${esc(q.options[k])}</div>
              </div>
            `;
          })
          .join("");

        optionsHost.querySelectorAll("[data-option-key]").forEach((item) => {
          item.addEventListener("click", () => {
            if (isConfirmed) return;
            state.selected[q.id] = item.getAttribute("data-option-key");
            saveState();
            renderArena(false);
          });
        });
      }
    }

    const confirmBtn = document.getElementById("confirm-btn");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    if (confirmBtn) {
      if (emptyPool) {
        confirmBtn.disabled = true;
      } else if (isConfirmed) {
        confirmBtn.textContent = "Answer Confirmed ✓";
        confirmBtn.disabled = true;
        confirmBtn.classList.add("btn-outline");
        confirmBtn.classList.remove("btn-primary");
      } else {
        confirmBtn.textContent = "Confirm Answer ↵";
        confirmBtn.disabled = !userSelected;
        confirmBtn.classList.add("btn-primary");
        confirmBtn.classList.remove("btn-outline");
      }
    }

    const currIdx = pool.findIndex((item) => item.id === q.id);
    if (prevBtn) prevBtn.disabled = emptyPool || currIdx <= 0;
    if (nextBtn) nextBtn.disabled = emptyPool || currIdx < 0 || currIdx >= pool.length - 1;

    const drawer = document.getElementById("feedback-drawer");
    if (drawer) {
      if (!emptyPool && isConfirmed) {
        drawer.style.display = "block";
        const isRight = userSelected === q.correct;
        const ref = q.source_reference || {};
        const dissect = q.why_incorrect || q.distractors || {};

        drawer.innerHTML = `
          <div class="feedback-header ${isRight ? "is-correct" : "is-incorrect"}">
            <span>${isRight ? "✓ Verified Correct" : "✕ Flawed Choice"}</span>
            <span class="mono" style="font-size:0.86rem;">Key: [${q.correct}]</span>
          </div>
          <div class="feedback-body">
            <div class="audit-reference-card">
              <div class="audit-reference-title">🔍 Auditable Primary Source Reference</div>
              <div class="audit-meta-grid">
                <div class="audit-meta-cell"><span class="audit-meta-k">Chapter</span><span class="audit-meta-v">${esc(ref.chapter || q.chapter)}</span></div>
                <div class="audit-meta-cell"><span class="audit-meta-k">Module</span><span class="audit-meta-v">${esc(ref.sub_section || q.section)}</span></div>
                <div class="audit-meta-cell"><span class="audit-meta-k">Source File</span><span class="audit-meta-v mono">${esc(ref.source_file || q.sourceFile || "Official Document")}</span></div>
                <div class="audit-meta-cell"><span class="audit-meta-k">Core Concept</span><span class="audit-meta-v">${esc(ref.core_concept || q.concept)}</span></div>
              </div>
            </div>
            <div>
              <h4 style="font-size:0.95rem; font-weight:700; margin-bottom:6px;">Mechanism of Success</h4>
              <p style="font-size:0.92rem; color:var(--ink-secondary); line-height:1.65;">${esc(q.explanation || q.whyCorrect)}</p>
            </div>
            <div>
              <h4 class="dissection-heading">Surgical Distractor Dissection</h4>
              <div class="dissection-list">
                ${["A", "B", "C", "D"]
                  .filter((k) => k !== q.correct)
                  .map((k) => `<div class="dissection-item"><strong>Option [${k}]:</strong> ${esc(dissect[k] || "Flawed choice in this scenario.")}</div>`)
                  .join("")}
              </div>
            </div>
          </div>
        `;
      } else {
        drawer.style.display = "none";
        drawer.innerHTML = "";
      }
    }

    syncTopicDropdownUI();
    renderMatrix();
  }

  /* ------------------------------------------------------------------------
     GLOBAL EVENTS
     ------------------------------------------------------------------------ */
  function wireEvents() {
    document.querySelectorAll("[data-nav-view]").forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.getAttribute("data-nav-view")));
    });

    document.addEventListener("click", (e) => {
      const scrollTrigger = e.target.closest("[data-scroll-overview]");
      if (scrollTrigger) {
        e.preventDefault();
        setView("overview", scrollTrigger.getAttribute("data-scroll-overview"));
      }
    });

    const brandLink = document.getElementById("nav-brand-link");
    if (brandLink) {
      brandLink.addEventListener("click", (e) => {
        e.preventDefault();
        setView("overview");
      });
    }

    const backBtn = document.getElementById("back-overview-btn");
    if (backBtn) backBtn.addEventListener("click", () => setView("overview"));

    const footerStartBtn = document.getElementById("footer-start-btn");
    if (footerStartBtn) footerStartBtn.addEventListener("click", () => setView("workbench"));

    const topicDropdown = document.getElementById("topic-dropdown");
    const topicBtn = document.getElementById("topic-dropdown-btn");
    if (topicDropdown && topicBtn) {
      topicBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !topicDropdown.classList.contains("open");
        topicDropdown.classList.toggle("open", willOpen);
        topicBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
      document.addEventListener("click", (e) => {
        if (!topicDropdown.contains(e.target)) closeTopicMenu();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeTopicMenu();
      });
    }

    document.querySelectorAll("[data-status-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.statusFilter = btn.getAttribute("data-status-filter");
        document.querySelectorAll("[data-status-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        ensureValidCurrentId();
        saveState();
        renderArena(true);
      });
    });

    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const confirmBtn = document.getElementById("confirm-btn");
    const bookmarkBtn = document.getElementById("bookmark-btn");
    const matrixToggleBtn = document.getElementById("matrix-toggle-btn");
    const matrixGrid = document.getElementById("matrix-grid");
    const matrixToggleText = document.getElementById("matrix-toggle-text");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const pool = getActiveQuestionPool();
        const idx = pool.findIndex((item) => item.id === state.currentId);
        if (idx > 0) {
          state.currentId = pool[idx - 1].id;
          saveState();
          renderArena(true);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const pool = getActiveQuestionPool();
        const idx = pool.findIndex((item) => item.id === state.currentId);
        if (idx >= 0 && idx < pool.length - 1) {
          state.currentId = pool[idx + 1].id;
          saveState();
          renderArena(true);
        }
      });
    }

    if (bookmarkBtn) {
      bookmarkBtn.addEventListener("click", () => {
        const id = state.currentId;
        if (state.bookmarks.includes(id)) {
          state.bookmarks = state.bookmarks.filter((b) => b !== id);
          toast(`Removed bookmark #${id}`);
        } else {
          state.bookmarks.push(id);
          toast(`★ Bookmarked #${id}`);
        }
        saveState();
        renderArena(false);
      });
    }

    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        const id = state.currentId;
        const q = getByIdInTrack(id);
        if (!q || !state.selected[id] || state.confirmed[id]) return;

        state.confirmed[id] = true;
        if (state.selected[id] === q.correct) {
          state.streak += 1;
          toast(state.streak >= 3 ? `✓ Correct! 🔥 ${state.streak} Streak` : "✓ Verified Correct!");
          triggerCelebration(state.streak >= 5 ? 55 : 32);
        } else {
          state.streak = 0;
          toast(`✕ Incorrect — Key is [${q.correct}]`);
        }

        saveState();
        renderArena(false);

        const stats = computeStats();
        const milestones = getActiveExamMeta().milestones || [25, 50, 100, 150, 200, 263];
        if (milestones.includes(stats.answeredCount)) {
          toast(`🎉 Milestone: ${stats.answeredCount} Scenarios Confirmed!`);
          triggerCelebration(75);
        }
      });
    }

    if (matrixToggleBtn && matrixGrid) {
      matrixToggleBtn.addEventListener("click", () => {
        const isHidden = matrixGrid.style.display === "none";
        matrixGrid.style.display = isHidden ? "grid" : "none";
        if (matrixToggleText) matrixToggleText.textContent = isHidden ? "Hide Matrix" : "Show Matrix";
      });
    }

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (state.activeView !== "workbench") return;
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

      const q = getByIdInTrack(state.currentId);
      if (!q) return;
      const key = e.key.toUpperCase();

      if (["A", "B", "C", "D"].includes(key) && !state.confirmed[q.id]) {
        state.selected[q.id] = key;
        saveState();
        renderArena(false);
      } else if (["1", "2", "3", "4"].includes(key) && !state.confirmed[q.id]) {
        const map = { "1": "A", "2": "B", "3": "C", "4": "D" };
        state.selected[q.id] = map[key];
        saveState();
        renderArena(false);
      } else if (e.key === "Enter" && !state.confirmed[q.id] && state.selected[q.id]) {
        if (confirmBtn) confirmBtn.click();
      } else if (e.key === "ArrowLeft") {
        if (prevBtn && !prevBtn.disabled) prevBtn.click();
      } else if (e.key === "ArrowRight") {
        if (nextBtn && !nextBtn.disabled) nextBtn.click();
      } else if (key === "B") {
        if (bookmarkBtn) bookmarkBtn.click();
      } else if (key === "M") {
        if (matrixToggleBtn) matrixToggleBtn.click();
      }
    });

    // Reset Modal
    const resetModal = document.getElementById("reset-modal");
    const resetModalDesc = document.getElementById("reset-modal-desc");
    const openResetBtn = document.getElementById("open-reset-btn");
    const cancelResetBtn = document.getElementById("cancel-reset-btn");
    const confirmResetBtn = document.getElementById("confirm-reset-btn");

    if (openResetBtn && resetModal) {
      openResetBtn.addEventListener("click", () => {
        const meta = getActiveExamMeta();
        if (resetModalDesc) {
          resetModalDesc.textContent = `Clear all ${meta.totalQuestions} recorded answers, streaks, and bookmarks inside ${meta.shortTitle}?`;
        }
        resetModal.style.display = "flex";
      });
    }
    if (cancelResetBtn && resetModal) {
      cancelResetBtn.addEventListener("click", () => (resetModal.style.display = "none"));
    }
    if (confirmResetBtn && resetModal) {
      confirmResetBtn.addEventListener("click", () => {
        const trackIds = new Set(getTrackQuestions().map((q) => q.id));
        trackIds.forEach((id) => {
          delete state.selected[id];
          delete state.confirmed[id];
        });
        state.bookmarks = state.bookmarks.filter((id) => !trackIds.has(id));
        state.streak = 0;
        saveState();
        resetModal.style.display = "none";
        toast(`Reset ${getActiveExamMeta().shortTitle} progress.`);
        renderOverview();
        renderArena(true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initTeaser();
    bindSpotlightHover();

    const params = new URLSearchParams(window.location.search);
    const trackParam = params.get("track");
    const viewParam = params.get("view");
    const domainParam = params.get("domain");
    const sectionParam = params.get("section");
    const qParam = params.get("q");

    if (trackParam === "exam1" || trackParam === "exam2") state.examTrack = trackParam;

    if (sectionParam) {
      state.filterType = "section";
      state.activeFilterValue = sectionParam;
      if (!getTrackSectionsOrder("exam1").includes(sectionParam) && getTrackSectionsOrder("exam2").includes(sectionParam)) {
        state.examTrack = "exam2";
      }
      state.activeView = "workbench";
    } else if (domainParam && domainParam !== "ALL") {
      state.filterType = "domain";
      state.activeFilterValue = domainParam;
      if (!getTrackCategories("exam1").some((c) => c.id === domainParam) && getTrackCategories("exam2").some((c) => c.id === domainParam)) {
        state.examTrack = "exam2";
      }
      state.activeView = "workbench";
    } else if (viewParam === "workbench") {
      state.activeView = "workbench";
    }

    if (qParam) {
      const qNum = Number(qParam);
      if (qNum >= 1 && qNum <= getAllQuestions().length) {
        if (qNum > 263) state.examTrack = "exam2";
        state.currentId = qNum;
        state.activeView = "workbench";
      }
    }

    wireEvents();
    renderOverview();
    renderWorkbenchControls();
    setView(state.activeView);
  });
})();
