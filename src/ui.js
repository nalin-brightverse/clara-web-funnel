  // ---------------------------------------------------------------------
  // Building blocks
  // ---------------------------------------------------------------------
  function brand() { return '<div class="brand"><span class="logo">' + LOGO + "</span><span>Rate My Skin</span></div>"; }
  function topBar(o) {
    o = o || {};
    const left = o.back ? '<button class="icon-btn" type="button" data-act="back" aria-label="Back">' + BACK + "</button>" : brand();
    const mid = o.mid || "";
    const right = o.right || (o.back ? '<span class="icon-spacer"></span>' : "");
    return '<header class="top">' + left + mid + right + "</header>";
  }
  function cta(label, act, extra) {
    extra = extra || {};
    return '<div class="cta"><button class="btn" type="button" data-act="' + act + '"' + (extra.disabled ? " disabled" : "") + ">" + label + "</button>" +
      (extra.fine ? '<p class="fine">' + extra.fine + "</p>" : "") + "</div>";
  }
  function tile(it) { return '<span class="opt-ico">' + (it.ico ? ICONS[it.ico] : '<b class="mono">' + esc(it.glyph || "") + "</b>") + "</span>"; }
  function choiceList(list, current, key) {
    return '<div class="opts">' + list.map(function (it) {
      const on = it.id === current;
      return '<button class="opt' + (on ? " is-on" : "") + '" type="button" data-act="pick" data-key="' + key + '" data-id="' + esc(it.id) + '" aria-pressed="' + on + '">' +
        tile(it) + '<span class="opt-txt"><b>' + esc(it.title || it.id) + "</b>" + (it.sub ? "<small>" + esc(it.sub) + "</small>" : "") + "</span>" +
        '<span class="radio">' + (on ? TICK : "") + "</span></button>";
    }).join("") + "</div>";
  }
  function quizNo() { return QUIZ.indexOf(state.screen) + 1; }
  function stepFrame(kicker, title, sub, body, foot) {
    const n = quizNo(), pct = Math.round((n / (QUIZ.length + 1)) * 100);
    return topBar({ back: true, mid: '<span class="mono step-count">Question ' + String(n).padStart(2, "0") + " / " + String(QUIZ.length).padStart(2, "0") + "</span>" }) +
      '<div class="progress" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div>' +
      '<main class="scroll"><p class="mono kicker">// ' + kicker + '</p><h2 class="h2">' + title + "</h2>" + (sub ? '<p class="sub">' + sub + "</p>" : "") + body + "</main>" + (foot || "");
  }

  // Vector face scan (ported from the Direction C design)
  function faceScan() {
    const pts = [[150, 92], [118, 104], [182, 104], [104, 140], [196, 140], [124, 150], [176, 150], [150, 168], [112, 186], [188, 186], [150, 206], [130, 226], [170, 226], [150, 246]];
    const edges = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 5], [2, 6], [5, 7], [6, 7], [3, 8], [4, 9], [7, 10], [8, 11], [9, 12], [10, 11], [10, 12], [11, 13], [12, 13], [5, 8], [6, 9], [3, 5], [4, 6]];
    let lines = "", dots = "", grid = "";
    edges.forEach(function (e) { lines += '<line x1="' + pts[e[0]][0] + '" y1="' + pts[e[0]][1] + '" x2="' + pts[e[1]][0] + '" y2="' + pts[e[1]][1] + '"/>'; });
    pts.forEach(function (p, i) { dots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" style="animation-delay:' + (i * 0.12).toFixed(2) + 's"/>'; });
    for (let x = 30; x < 280; x += 22) grid += '<line x1="' + x + '" y1="40" x2="' + x + '" y2="300"/>';
    for (let y = 40; y < 300; y += 22) grid += '<line x1="20" y1="' + y + '" x2="280" y2="' + y + '"/>';
    const face = "M150 50 C210 50 236 100 232 156 C228 220 196 268 150 272 C104 268 72 220 68 156 C64 100 90 50 150 50Z";
    return '<svg class="scan" viewBox="0 0 300 310" role="img" aria-label="Illustrated AI face scan">' +
      '<defs><radialGradient id="fg" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#FFB38F" stop-opacity=".55"/><stop offset="1" stop-color="#D97757" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB38F" stop-opacity="0"/><stop offset="1" stop-color="#FFB38F" stop-opacity=".55"/></linearGradient>' +
      '<clipPath id="fc"><path d="' + face + '"/></clipPath><filter id="bl" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="3"/></filter></defs>' +
      '<g stroke="rgba(255,255,255,.06)" stroke-width="1">' + grid + "</g>" +
      '<ellipse cx="150" cy="160" rx="120" ry="130" fill="url(#fg)"/>' +
      '<path d="' + face + '" fill="rgba(255,179,143,.06)" stroke="#FFB38F" stroke-width="1.6"/>' +
      '<g clip-path="url(#fc)"><g class="scanbar"><rect x="60" y="150" width="180" height="44" fill="url(#sl)"/><line x1="60" y1="194" x2="240" y2="194" stroke="#FFD2BD" stroke-width="2"/><line x1="60" y1="194" x2="240" y2="194" stroke="#FFD2BD" stroke-width="6" opacity=".5" filter="url(#bl)"/></g></g>' +
      '<g stroke="rgba(255,210,189,.55)" stroke-width="1">' + lines + "</g>" +
      '<g stroke="#FFD2BD" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"><path d="M108 136 q16 -10 32 0"/><path d="M160 136 q16 -10 32 0"/><path d="M128 224 q22 10 44 0"/><path d="M150 150 q-6 22 0 34"/></g>' +
      '<g class="dots" fill="#FFD2BD">' + dots + "</g>" +
      '<g stroke="#FFB38F" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M34 60 V34 H60"/><path d="M266 60 V34 H240"/><path d="M34 260 V286 H60"/><path d="M266 260 V286 H240"/></g></svg>';
  }
  function chip(t, cls, color) { return '<span class="chip mono glass ' + cls + '"><i style="background:' + color + ";box-shadow:0 0 8px " + color + '"></i>' + t + "</span>"; }
  function ring(size, r, stroke, frac, inner, glowCls) {
    const C = 2 * Math.PI * r, c = size / 2;
    return '<div class="ring ' + (glowCls || "") + '" style="width:' + size + "px;height:" + size + 'px"><svg viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '">' +
      '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" stroke="rgba(255,255,255,.08)" stroke-width="' + stroke + '" fill="none"/>' +
      '<circle class="ring-fg" cx="' + c + '" cy="' + c + '" r="' + r + '" stroke="#D97757" stroke-width="' + stroke + '" fill="none" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - frac)).toFixed(1) + '" transform="rotate(-90 ' + c + " " + c + ')"/></svg>' +
      '<div class="ring-in">' + inner + "</div></div>";
  }

  // ---------------------------------------------------------------------
  // Screens
  // ---------------------------------------------------------------------
  function landing() {
    const h = hookCopy(state.hook);
    return topBar({ right: '<span class="pill mono glass"><i></i>AI skin scan</span>' }) +
      '<main class="land">' +
      '<div class="land-copy"><h1 class="h1">' + h.headline + "</h1>" + (h.sub ? '<p class="sub">' + h.sub + "</p>" : "") + "</div>" +
      '<div class="scan-wrap">' + faceScan() + chip("Hydration", "c1", "#FFB38F") + chip("Texture", "c2", "#E7A6C8") + chip("Tone", "c3", "#FFD2BD") + chip("Glow Score ···", "c4", "#FFB38F") + "</div>" +
      '<div class="stats">' + [["1 min", "Skin quiz"], ["AI", "Face scans"], [TRIAL_DAYS + " days", "Free trial"]].map(function (s) { return '<div class="stat glass"><b>' + s[0] + '</b><span class="mono">' + s[1] + "</span></div>"; }).join("") + "</div>" +
      "</main>" + cta("Take the skin quiz", "start", { fine: 'Cosmetic glow guidance, not medical advice · <a href="privacy.html">Privacy</a>' });
  }

  function concernsScreen() {
    const sel = state.answers.concerns;
    const body = '<div class="grid2">' + CONCERNS.map(function (c) {
      const on = sel.indexOf(c.id) >= 0;
      return '<button class="opt tileopt' + (on ? " is-on" : "") + '" type="button" data-act="toggle-concern" data-id="' + c.id + '" aria-pressed="' + on + '">' + tile(c) + "<b>" + c.id + '</b><span class="radio">' + (on ? TICK : "") + "</span></button>";
    }).join("") + "</div>";
    return stepFrame("Focus areas", "What would you like support with?", "Pick all that apply.", body, cta("Continue", "concerns-next", { disabled: sel.length === 0 }));
  }

  function loadingScreen() {
    const pct = Math.min(100, Math.round((state.loadingStep / LOAD_ITEMS.length) * 100));
    const rows = LOAD_ITEMS.map(function (l, i) {
      const cls = i < state.loadingStep ? "done" : i === state.loadingStep ? "now" : "";
      return '<div class="load-item ' + cls + '"><span class="st">' + (i < state.loadingStep ? TICK : "") + "</span>" + l + "</div>";
    }).join("");
    return topBar() + '<main class="center">' + ring(168, 70, 8, pct / 100, '<b class="pct">' + pct + '%</b><span class="mono">Analysing</span>', "glow") +
      '<h2 class="h2">Building your skin plan…</h2><p class="sub">Matching your answers to a personal glow routine.</p><div class="load-list">' + rows + "</div></main>";
  }

  function focusMetrics() { return state.answers.concerns.map(function (c) { const f = CONCERNS.find(function (x) { return x.id === c; }); return f && f.metric; }); }
  function routineFor(a) {
    const moist = a.skin === "Oily" || a.skin === "Acne-prone" ? "Lightweight gel moisturiser" : a.skin === "Dry" ? "Richer cream moisturiser" : "Gentle moisturiser";
    const cleanse = a.sens === "often" || a.skin === "Sensitive" ? "Fragrance-free gentle cleanse" : "Gentle cleanse";
    return { am: [cleanse, moist, "Broad-spectrum SPF, every day"], pm: [cleanse, a.water === "Less than 1 liter" ? "Glass of water + moisturiser" : moist] };
  }
  function lockedBars(names) {
    return names.map(function (m) {
      return '<div class="bar-row"><span>' + m[0] + (m[1] ? '<em class="focus mono">Focus</em>' : "") + '</span><div class="bar"><i></i></div><span class="lk">' + LOCK + "</span></div>";
    }).join("");
  }
  function progressChart() {
    const pts = [[0, 0], [1, 0.18], [2, 0.38], [3, 0.55], [4, 0.72], [5, 0.86], [6, 1]];
    const W = 300, H = 120, pl = 10, pr = 10, pt = 18, pb = 26;
    const xs = function (t) { return pl + (t / 6) * (W - pl - pr); }, ys = function (v) { return pt + (1 - v) * (H - pt - pb); };
    const d = pts.map(function (p, i) { return (i ? "L" : "M") + xs(p[0]).toFixed(1) + " " + ys(p[1]).toFixed(1); }).join(" ");
    const area = d + " L" + xs(6) + " " + (H - pb) + " L" + xs(0) + " " + (H - pb) + "Z";
    return '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" width="100%" aria-hidden="true"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D97757" stop-opacity=".35"/><stop offset="1" stop-color="#D97757" stop-opacity="0"/></linearGradient><linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFD2BD"/><stop offset="1" stop-color="#D97757"/></linearGradient></defs>' +
      '<path d="' + area + '" fill="url(#cg)"/><path d="' + d + '" stroke="url(#cl)" stroke-width="3" fill="none" stroke-linecap="round" style="filter:drop-shadow(0 0 6px rgba(217,119,87,.6))"/>' +
      '<circle cx="' + xs(0) + '" cy="' + ys(0) + '" r="5" fill="#170D16" stroke="#FFB38F" stroke-width="2.5"/><circle cx="' + xs(6) + '" cy="' + ys(1) + '" r="6" fill="#FFB38F"/>' +
      '<text x="' + xs(0) + '" y="' + (H - 6) + '" class="ct">TODAY</text><text x="' + (xs(6) - 44) + '" y="' + (H - 6) + '" class="ct">WEEK 6</text><text x="' + (xs(6) - 78) + '" y="' + (ys(1) + 4) + '" class="ct hi">YOUR GOAL</text></svg>';
  }

  function results() {
    const a = state.answers, fm = focusMetrics(), r = routineFor(a);
    const concerns = a.concerns.slice(0, 3).map(function (c) {
      const f = CONCERNS.find(function (x) { return x.id === c; });
      return '<div class="concern"><span class="opt-ico">' + ICONS[f.ico] + "</span><div><b>" + c + "</b><p>" + CONCERN_COPY[c] + "</p></div></div>";
    }).join("");
    const li = function (arr) { return arr.map(function (s, i) { return '<li><em class="mono">' + (i + 1) + "</em>" + s + "</li>"; }).join("") + '<li class="locked"><em>' + LOCK + "</em><span>Personal step</span></li>"; };
    return topBar({ back: true, mid: brand() }) + '<main class="scroll">' +
      '<p class="mono kicker">// Your skin plan</p><h2 class="h2">Your personal glow plan is ready</h2>' +
      '<p class="sub">Based on your answers: ' + esc((a.skin || "").toLowerCase()) + " skin, focusing on " + esc(a.concerns.join(" & ").toLowerCase()) + ".</p>" +
      '<section class="card glass score">' + ring(76, 31, 6, 0.62, '<span class="lockbig">' + LOCK + "</span>") +
      '<div><p class="mono kicker sm">Results preview</p><h3>Glow Score: locked</h3><p class="sub sm">Your score, tier and cosmetic skin age come from your first selfie scan in the Rate My Skin app.</p></div></section>' +
      '<section class="card glass"><h3>Your 6 glow metrics</h3><p class="sub sm">Measured from your selfie scan in the app.</p>' + lockedBars(METRICS.map(function (m) { return [m[1], fm.indexOf(m[0]) >= 0]; })) + "</section>" +
      '<section class="card glass"><h3>Top focus areas</h3>' + concerns + "</section>" +
      '<section class="card glass"><h3>Your AM / PM glow routine</h3><p class="sub sm">Gentle basics first. Your full plan unlocks in Rate My Skin.</p>' +
      '<div class="routine"><div><h4 class="mono">AM</h4><ul>' + li(r.am) + '</ul></div><div><h4 class="mono">PM</h4><ul>' + li(r.pm) + "</ul></div></div></section>" +
      '<section class="card glass"><h3>Your 6-week glow-up</h3><p class="sub sm">Illustrative example, not a prediction. The app tracks your real score scan by scan.</p>' + progressChart() + "</section>" +
      '<p class="disclaimer">AI-generated cosmetic suggestions, not medical advice. Rate My Skin is an AI glow coach, not a digital doctor. For irritation, pain, sudden changes or medical concerns, consult a qualified professional.</p>' +
      "</main>" + cta("Save my skin plan", "to-email");
  }

  function emailScreen() {
    return topBar({ back: true, mid: brand() }) + '<main class="scroll">' +
      '<p class="mono kicker">// Save your plan</p><h2 class="h2">Where should we save your plan?</h2>' +
      '<p class="sub">We’ll keep your quiz answers with your email. Use the same email when you sign up in Rate My Skin.</p>' +
      '<form data-form="email" novalidate><input class="input' + (state.emailError ? " err" : "") + '" type="email" name="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" value="' + esc(state.email) + '" data-act="email" aria-label="Email address"></form>' +
      (state.emailError ? '<p class="err-text">Please enter a valid email.</p>' : "") +
      '<div class="perks"><div><i></i>Your quiz answers, saved</div><div><i></i>Skincare tips from Rate My Skin, now and then</div><div><i></i>No spam. Unsubscribe anytime</div></div>' +
      '<p class="privacy">By continuing you agree that Rate My Skin stores your email and quiz answers to send you your plan and occasional Rate My Skin emails. We never sell your data. <a href="privacy.html">Privacy notice</a></p>' +
      "</main>" + cta(state.saving ? "Saving…" : "Save my plan", "save-email", { disabled: state.saving });
  }

  function paywall() {
    const on = state.plan, A = PRICES.annual, W = PRICES.weekly;
    const savePct = Math.floor((1 - A.price / (W.price * 52)) * 100);
    const plan = function (id, title, line, price, badge) {
      const sel = on === id;
      return '<button class="plan' + (sel ? " is-on" : " glass") + '" type="button" data-act="plan" data-id="' + id + '" aria-pressed="' + sel + '">' + (badge ? '<span class="badge mono">' + badge + "</span>" : "") +
        '<span class="radio">' + (sel ? TICK : "") + '</span><span class="plan-txt"><b>' + title + "</b><small>" + line + '</small></span><span class="plan-pr"><b>$' + price + '</b><small class="mono">/ week</small></span></button>';
    };
    return topBar({ back: true, mid: brand() }) + '<main class="scroll">' +
      '<section class="card glass score">' + ring(72, 30, 6, 0.66, '<span class="lockbig">' + LOCK + "</span>", "glow") +
      '<div><p class="mono kicker sm">Rate My Skin Premium</p><h3 class="big">Unlock your full skin report</h3><p class="sub sm">Glow Score, cosmetic skin age, full routine and progress tracking.</p></div>' +
      '<div class="pv-bars">' + lockedBars([["Hydration"], ["Texture"], ["Tone"]]) + "</div></section>" +
      '<div class="plans">' + plan("annual", "Yearly", TRIAL_DAYS + "-day free trial · $" + A.price.toFixed(0) + "/yr", (A.price / 52).toFixed(2), "Save " + savePct + "%") +
      plan("weekly", "Weekly", TRIAL_DAYS + "-day free trial · billed weekly", W.price.toFixed(2)) + "</div>" +
      '<div class="tl"><span class="mono hi">Today</span> $0 · full access <span class="tl-line"></span><span class="mono hi">Day ' + TRIAL_DAYS + "</span> trial ends</div>" +
      '<div class="feats">' + ["Unlimited AI skin scans", "AM / PM routine", "Glow Score tracking", "Cancel anytime"].map(function (t) { return "<div><i></i>" + t + "</div>"; }).join("") + "</div>" +
      '<div class="card glass note"><span class="note-ico">' + APPLE + '</span><div><b>Billed securely by Apple</b><p>You start the trial inside the Rate My Skin app with your Apple ID. Nothing is charged on this page. Cancel anytime in Settings › Apple ID › Subscriptions.</p></div></div>' +
      '<div class="faq"><h3>Questions</h3>' +
      '<details><summary>When will I be charged?</summary><p>Never on this page. You start the ' + TRIAL_DAYS + '-day free trial inside the Rate My Skin app, and Apple only bills when the trial ends if you keep it. Free trial is for eligible new subscribers.</p></details>' +
      '<details><summary>Can I cancel anytime?</summary><p>Yes. Cancel at least 24 hours before renewal in Settings › Apple ID › Subscriptions and you won’t be charged again.</p></details>' +
      '<details><summary>How do I get started?</summary><p>Tap the button below to open Rate My Skin on the App Store. Download it, start your free trial, then take your first selfie scan.</p></details>' +
      '<details><summary>Is Rate My Skin a medical tool?</summary><p>No. Rate My Skin gives AI-generated cosmetic suggestions, not medical advice or diagnosis. For skin concerns, consult a qualified professional.</p></details></div>' +
      '<p class="legal">Prices in USD. Apple shows the final price in your currency before you confirm. Rate My Skin is available on iPhone.</p>' +
      "</main>" + cta("Start my " + TRIAL_DAYS + "-day free trial", "start-trial", { fine: "No charge today · then " + (on === "annual" ? "$49.00/year" : "$6.99/week") + " · Cancel anytime in App Store settings · <a href=\"privacy.html\">Privacy</a>" });
  }

  function handoff() {
    const url = storeUrl();
    return topBar({ back: true, mid: brand() }) + '<main class="scroll center-top">' +
      ring(96, 40, 6, 1, '<span class="okbig">' + TICK + "</span>", "glow") +
      '<h2 class="h2">Your plan is saved.<br><span class="grad">Opening the App Store…</span></h2>' +
      '<p class="sub">Start your ' + TRIAL_DAYS + '-day free trial in the Rate My Skin app.</p>' +
      '<div class="steps">' + ["Download Rate My Skin from the App Store", "Start your free trial in the app", "Take your first selfie scan"].map(function (t, i) { return '<div class="glass"><b class="mono">0' + (i + 1) + "</b>" + t + "</div>"; }).join("") + "</div>" +
      "</main>" + '<div class="cta"><a class="store-btn" id="store-link" href="' + esc(url) + '" data-act="store-link">' + APPLE +
      '<span><small>Download on the</small>App Store</span></a><p class="fine">iPhone · Rate My Skin: AI Skin Analyser</p></div>';
  }

  // ---------------------------------------------------------------------
  // Render + navigation
  // ---------------------------------------------------------------------
  let lastScreen = null;
  function render() {
    const s = state.screen, a = state.answers;
    const map = {
      landing: landing,
      "q-skin": function () { return stepFrame("Skin type", "What does your skin usually feel like?", "This calibrates your first AI scan.", choiceList(SKIN_TYPES, a.skin, "skin")); },
      "q-concerns": concernsScreen,
      "q-age": function () { return stepFrame("About you", "What’s your age range?", "Skin needs shift over time. This tunes your plan.", choiceList(AGES, a.age, "age")); },
      "q-sens": function () { return stepFrame("Sensitivity", "How does your skin react to new products?", "", choiceList(SENS, a.sens, "sens")); },
      "q-routine": function () { return stepFrame("Routine", "What does your routine look like today?", "", choiceList(ROUTINES, a.routine, "routine")); },
      "q-water": function () { return stepFrame("Hydration", "How much water do you drink daily?", "This helps personalise your plan.", choiceList(WATER, a.water, "water")); },
      "q-goal": function () { return stepFrame("Glow goal", "What are you building toward?", "Choose your main focus.", choiceList(GOALS, a.goal, "goal")); },
      loading: loadingScreen, results: results, email: emailScreen, paywall: paywall, handoff: handoff
    };
    const root = document.getElementById("shell");
    const fresh = s !== lastScreen; lastScreen = s;
    const sc = root.querySelector(".scroll"), keep = !fresh && sc ? sc.scrollTop : 0;
    root.innerHTML = '<div class="screen' + (fresh ? " enter" : "") + '" data-screen="' + s + '">' + (map[s] || landing)() + "</div>";
    const sc2 = root.querySelector(".scroll"); if (sc2) sc2.scrollTop = keep;
  }

  const ORDER = ["landing"].concat(QUIZ, ["loading", "results", "email", "paywall", "handoff"]);
  function go(screen) {
    state.screen = screen;
    const ev = { results: "plan_view", email: "email_view", paywall: "paywall_view" }[screen];
    if (ev) track(ev);
    render();
    if (screen === "loading") startLoading();
    if (screen === "email") { const inp = document.querySelector("input[type=email]"); if (inp && window.matchMedia("(hover: hover)").matches) inp.focus(); }
    try { history.replaceState(null, "", location.pathname + location.search + (screen === "landing" ? "" : "#" + screen)); } catch (e) {}
  }
  function back() {
    track("back", { step: state.screen });
    if (state.screen === "results") return go("q-goal");
    if (state.screen === "handoff") return go("paywall");
    const i = ORDER.indexOf(state.screen);
    go(ORDER[Math.max(0, i - 1)]);
  }
  let loadTimer = null;
  function startLoading() {
    clearInterval(loadTimer); state.loadingStep = 0; render();
    loadTimer = setInterval(function () {
      if (state.screen !== "loading") return clearInterval(loadTimer);
      state.loadingStep++; render();
      if (state.loadingStep >= LOAD_ITEMS.length) { clearInterval(loadTimer); setTimeout(function () { if (state.screen === "loading") go("results"); }, 500); }
    }, 750);
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim()); }

  async function saveEmail() {
    const email = state.email.trim().toLowerCase();
    if (!validEmail(email)) { state.emailError = true; render(); return; }
    state.emailError = false; state.saving = true; render();
    const row = Object.assign({ session_id: SESSION_ID, email: email, answers: Object.assign({ plan_hook: state.hook }, state.answers) }, attrCols());
    const timeout = new Promise(function (res) { setTimeout(function () { res(false); }, 4000); });
    const ok = await Promise.race([sbInsert("clara_funnel_leads", row), timeout]);
    if (TT_ID && window.ttq) { const h = await sha256(email); if (h) try { window.ttq.identify({ email: h }); } catch (e) {} }
    track("lead_submitted", { email_domain: email.split("@")[1], stored: !!ok });
    state.saving = false; go("paywall");
  }
  function startTrial() {
    track("app_store_click", { plan: state.plan, product: PRICES[state.plan].productId, onelink: !!String(CFG.oneLinkTemplateId || "").trim() });
    go("handoff");
    const url = storeUrl();
    setTimeout(function () { window.location.href = url; }, 900);
  }

  const shell = document.getElementById("shell");
  shell.addEventListener("submit", function (e) { e.preventDefault(); if (!state.saving) saveEmail(); });
  shell.addEventListener("click", function (e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    switch (el.dataset.act) {
      case "start": track("quiz_start"); go("q-skin"); break;
      case "back": back(); break;
      case "pick": {
        if (state.advancing) break;
        state.answers[el.dataset.key] = el.dataset.id; render();
        const next = ORDER[ORDER.indexOf(state.screen) + 1];
        track("quiz_" + el.dataset.key, { answer: el.dataset.id });
        state.advancing = true;
        setTimeout(function () { state.advancing = false; go(next); }, 260); break;
      }
      case "toggle-concern": {
        const list = state.answers.concerns, id = el.dataset.id, i = list.indexOf(id);
        if (i >= 0) list.splice(i, 1); else list.push(id); render(); break;
      }
      case "concerns-next": track("quiz_concerns", { answer: state.answers.concerns.join(",") }); go("q-age"); break;
      case "to-email": go("email"); break;
      case "save-email": if (!state.saving) saveEmail(); break;
      case "plan": state.plan = el.dataset.id; track("plan_select", { step: "paywall", plan: state.plan }); render(); break;
      case "start-trial": startTrial(); break;
      case "store-link": track("store_link_tap", { step: "handoff" }); break;
    }
  });
  shell.addEventListener("input", function (e) {
    if (e.target.dataset.act === "email") { state.email = e.target.value; if (state.emailError && validEmail(state.email)) { state.emailError = false; e.target.classList.remove("err"); const m = document.querySelector(".err-text"); if (m) m.remove(); } }
  });

  window.__claraFunnel = { getState: function () { return JSON.parse(JSON.stringify(state)); }, storeUrl: storeUrl, sessionId: SESSION_ID, attribution: ATTR, version: CFG.funnelVersion };
  render();
  track("landing_view", { hook: state.hook });
