  function results() {
    const a = state.answers, fm = focusMetrics(), r = routineFor(a);
    const C = 2 * Math.PI * 44;
    const metrics = METRICS.map(function (m) {
      const focus = fm.indexOf(m[0]) >= 0;
      return '<div class="metric"><span>' + m[1] + (focus ? '<span class="tag-focus">Focus</span>' : "") + '</span><div class="bar blur" style="filter:blur(2.5px)"><i style="width:60%;opacity:.35"></i></div><span class="lk">' + LOCK + "</span></div>";
    }).join("");
    const concerns = a.concerns.slice(0, 3).map(function (c) {
      const f = CONCERNS.find(function (x) { return x.id === c; });
      return '<div class="concern"><span class="ci">' + f.ico + "</span><div><b>" + c + "</b><p>" + CONCERN_COPY[c] + "</p></div></div>";
    }).join("");
    const li = function (arr) {
      return arr.map(function (s, i) { return "<li><em>" + (i + 1) + "</em>" + s + "</li>"; }).join("") +
        '<li class="locked-row"><em>' + LOCK + '</em><span class="blur" style="filter:blur(3.5px)">Personal step</span></li>';
    };
    return header({ back: true }) + '<div class="screen"><div class="scroll">' +
      '<p class="kicker">✦ Your skin plan</p><h1 class="h2">Your personal glow plan is ready ✨</h1>' +
      '<p class="lede">Based on your answers: ' + esc(a.skin || "") + " skin, focusing on " + esc(a.concerns.join(" & ").toLowerCase()) + ".</p>" +
      '<div class="card score-card"><div class="score-ring"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="44" stroke="#FFF7F4" stroke-width="10" fill="none"/><circle cx="52" cy="52" r="44" stroke="#F2C8BA" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * 0.5) + '"/></svg><div class="lock"><span>' + LOCK + "</span></div></div>" +
      '<div><h3>Glow Score</h3><p class="sub">Your score, tier and cosmetic skin age come from your first selfie scan in the Clara app.</p></div></div>' +
      '<div class="card"><h3>Your 6 glow metrics</h3><p class="sub">Measured from your selfie scan in the app.</p>' + metrics + "</div>" +
      '<div class="card"><h3>Top focus areas</h3>' + concerns + "</div>" +
      '<div class="card"><h3>Your AM / PM glow routine</h3><p class="sub">Gentle basics first. Your full plan unlocks in Clara.</p>' +
      '<div class="routine"><div class="col"><h4>☀️ Morning</h4><ul>' + li(r.am) + '</ul></div><div class="col"><h4>🌙 Evening</h4><ul>' + li(r.pm) + "</ul></div></div></div>" +
      '<div class="card"><h3>Your 6-week glow-up</h3><p class="sub">Illustrative example, not a prediction. The app tracks your real score scan by scan.</p>' + progressChart() + "</div>" +
      '<p class="disclaimer">These are AI-generated cosmetic suggestions, not medical advice. Clara is an AI glow coach, not a digital doctor. For irritation, pain, sudden changes, or medical concerns, consult a qualified professional.</p>' +
      "</div>" + cta("Save my skin plan", "to-email") + "</div>";
  }

  function emailScreen() {
    return header({ back: true }) + '<div class="screen"><div class="scroll">' +
      '<p class="kicker">✦ Save your skin plan</p><h1 class="h2">Where should we save your plan?</h1>' +
      '<p class="lede">We’ll keep your quiz answers with your email. Use the same email when you sign up in Clara.</p>' +
      '<form data-form="email" novalidate><input class="input' + (state.emailError ? " err" : "") + '" type="email" name="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" value="' + esc(state.email) + '" data-act="email" aria-label="Email address">' +
      (state.emailError ? '<p class="err-text">Please enter a valid email.</p>' : "") + "</form>" +
      '<div class="perks"><div><i>✓</i>Your quiz answers, saved</div><div><i>✓</i>Skincare tips from Clara, now and then</div><div><i>✓</i>No spam. Unsubscribe anytime</div></div>' +
      '<p class="privacy">By continuing you agree that Clara stores your email and quiz answers to send you your plan and occasional Clara emails. We never sell your data. <a href="privacy.html" target="_blank" rel="noopener">Privacy notice</a></p>' +
      "</div>" + cta(state.saving ? "Saving…" : "Save my plan", "save-email", { disabled: state.saving }) + "</div>";
  }

  function paywall() {
    const on = state.plan, A = PRICES.annual, W = PRICES.weekly;
    const perWeekA = A.price / 52;
    const savePct = Math.round((1 - A.price / (W.price * 52)) * 100);
    return header({ back: true }) + '<div class="screen"><div class="scroll">' +
      '<p class="kicker">👑 Clara Premium</p><h1 class="h2">Unlock your full skin report</h1>' +
      '<p class="lede">Start a ' + TRIAL_DAYS + '-day free trial in the Clara app. Your Glow Score, skin age, full routine and progress tracking.</p>' +
      '<div class="plans">' +
      '<button class="plan' + (on === "annual" ? " is-on" : "") + '" type="button" data-act="plan" data-id="annual"><span class="badge">Best value</span><span class="radio">' + (on === "annual" ? "<i></i>" : "") + '</span><div><h3>Yearly</h3><p class="ps">$' + A.price.toFixed(2) + ' / year after trial</p><span class="save">Save ' + savePct + '% vs weekly</span></div><div class="pr"><b>$' + perWeekA.toFixed(2) + "</b><span>per week</span></div></button>" +
      '<button class="plan' + (on === "weekly" ? " is-on" : "") + '" type="button" data-act="plan" data-id="weekly"><span class="radio">' + (on === "weekly" ? "<i></i>" : "") + '</span><div><h3>Weekly</h3><p class="ps">Flexible · ' + TRIAL_DAYS + ' days free</p></div><div class="pr"><b>$' + W.price.toFixed(2) + "</b><span>per week</span></div></button>" +
      "</div>" +
      '<div class="timeline">' +
      '<div class="tl-item"><div class="tl-rail"><span class="tl-dot">📲</span><span class="tl-line"></span></div><div><h4>Today: get Clara</h4><p>Download the app and start your free trial there. Nothing is charged on this page.</p></div></div>' +
      '<div class="tl-item"><div class="tl-rail"><span class="tl-dot soft"></span><span class="tl-line"></span></div><div><h4>Days 1–' + TRIAL_DAYS + ': full access</h4><p>Scan your skin, see your Glow Score and your full glow plan.</p></div></div>' +
      '<div class="tl-item"><div class="tl-rail"><span class="tl-dot soft"></span></div><div><h4>After day ' + TRIAL_DAYS + ': plan begins</h4><p>Apple bills the plan you pick in the app unless you cancel at least 24 hours before the trial ends.</p></div></div></div>' +
      '<div class="features"><div><i>✦</i>Unlimited skin scores</div><div><i>✦</i>Cosmetic skin age every scan</div><div><i>✦</i>Full report: 6 glow metrics</div><div><i>✦</i>6-week skin plan + daily quests</div><div><i>✦</i>Progress history</div></div>' +
      '<div class="apple-note"><span style="font-size:22px">🍏</span><div><b>Billed securely by Apple</b>Your trial and subscription are handled through your Apple ID. Cancel anytime in Settings › Apple ID › Subscriptions.</div></div>' +
      '<div class="faq"><h3>Questions</h3>' +
      '<details><summary>When will I be charged?</summary><p>Never on this page. You start the ' + TRIAL_DAYS + '-day free trial inside the Clara app, and Apple only bills when the trial ends if you keep it. Free trial is for eligible new subscribers.</p></details>' +
      '<details><summary>Can I cancel anytime?</summary><p>Yes. Cancel at least 24 hours before renewal in Settings › Apple ID › Subscriptions and you won’t be charged again.</p></details>' +
      '<details><summary>How do I get started?</summary><p>Tap the button below to open Clara on the App Store. Download it, start your free trial, then take your first selfie scan.</p></details>' +
      '<details><summary>Is Clara a medical tool?</summary><p>No. Clara gives AI-generated cosmetic suggestions, not medical advice or diagnosis. For skin concerns, consult a qualified professional.</p></details>' +
      "</div>" +
      '<p class="legal">Prices in USD. The final price in your currency is shown by Apple in the app before you confirm. Clara is available on iPhone.</p>' +
      "</div>" + cta("Start my " + TRIAL_DAYS + "-day free trial", "start-trial", { fine: TRIAL_DAYS + "-day free trial in the app · then " + (on === "annual" ? "$49.00/year" : "$6.99/week") + " · Cancel anytime" }) + "</div>";
  }

  function handoff() {
    const url = storeUrl();
    return header() + '<div class="screen"><div class="scroll" style="text-align:center">' +
      '<div class="ok-circle"><svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M5 12.5 9.5 17 19 7" stroke="#D97757" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '<h1 class="h2">Your plan is saved ✨<br>Opening the App Store…</h1>' +
      '<p class="lede">Start your ' + TRIAL_DAYS + '-day free trial in the Clara app.</p>' +
      '<div class="steps"><div><b>1</b>Download Clara from the App Store</div><div><b>2</b>Start your free trial in the app</div><div><b>3</b>Take your first selfie scan</div></div>' +
      "</div>" + '<div class="sticky-cta"><a class="store-btn" id="store-link" href="' + esc(url) + '" data-act="store-link">' + APPLE +
      '<span style="text-align:left;line-height:1.05"><span style="display:block;font-size:10px;opacity:.85">Download on the</span>App Store</span></a>' +
      '<p class="fine">iPhone · Clara: AI Skin analyser</p></div></div>';
  }

  function render() {
    const s = state.screen, a = state.answers;
    const map = {
      landing: landing,
      "q-skin": function () { return stepFrame("Skin type", "What does your skin usually feel like?", "Choose the closest match.", choiceList(SKIN_TYPES, a.skin, "skin")); },
      "q-concerns": concernsScreen,
      "q-age": function () { return stepFrame("About you", "What’s your age range?", "Skin needs shift over time. This tunes your plan.", choiceList(AGES, a.age, "age")); },
      "q-sens": function () { return stepFrame("Sensitivity", "How does your skin react to new products?", "", choiceList(SENS, a.sens, "sens")); },
      "q-routine": function () { return stepFrame("Routine", "What does your routine look like today?", "", choiceList(ROUTINES, a.routine, "routine")); },
      "q-water": function () { return stepFrame("Hydration", "How much water do you drink daily?", "This helps personalise your plan.", choiceList(WATER, a.water, "water")); },
      "q-goal": function () { return stepFrame("Glow goal", "What are you building toward?", "Choose your main focus.", choiceList(GOALS, a.goal, "goal")); },
      loading: loadingScreen, results: results, email: emailScreen, paywall: paywall, handoff: handoff
    };
    document.getElementById("shell").innerHTML = (map[s] || landing)();
  }

  const ORDER = ["landing"].concat(QUIZ, ["loading", "results", "email", "paywall", "handoff"]);
  function go(screen) {
    state.screen = screen;
    const ev = { results: "plan_view", email: "email_view", paywall: "paywall_view" }[screen];
    if (ev) track(ev);
    render();
    const sc = document.querySelector(".scroll"); if (sc) sc.scrollTop = 0;
    if (screen === "loading") startLoading();
    try { history.replaceState(null, "", location.pathname + location.search + (screen === "landing" ? "" : "#" + screen)); } catch (e) {}
  }
  function back() {
    track("back", { step: state.screen });
    if (state.screen === "results") return go("q-goal");
    if (state.screen === "handoff") return go("paywall");
    const i = ORDER.indexOf(state.screen);
    go(ORDER[Math.max(0, i - 1)]);
  }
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
    delete row.user_agent; row.user_agent = navigator.userAgent.slice(0, 500);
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

  document.getElementById("shell").addEventListener("submit", function (e) { e.preventDefault(); saveEmail(); });
  document.getElementById("shell").addEventListener("click", function (e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    switch (el.dataset.act) {
      case "start": track("quiz_start"); go("q-skin"); break;
      case "back": back(); break;
      case "pick": {
        state.answers[el.dataset.key] = el.dataset.id; render();
        const next = ORDER[ORDER.indexOf(state.screen) + 1];
        track("quiz_" + el.dataset.key, { answer: el.dataset.id });
        setTimeout(function () { go(next); }, 220); break;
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
  document.getElementById("shell").addEventListener("input", function (e) {
    if (e.target.dataset.act === "email") { state.email = e.target.value; if (state.emailError && validEmail(state.email)) { state.emailError = false; e.target.classList.remove("err"); const m = document.querySelector(".err-text"); if (m) m.remove(); } }
  });

  window.__claraFunnel = { getState: function () { return JSON.parse(JSON.stringify(state)); }, storeUrl: storeUrl, sessionId: SESSION_ID, attribution: ATTR };
  render();
  track("landing_view", { hook: state.hook });
})();
  </script>
</body>
</html>
