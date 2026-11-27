/*! Rate My Skin web funnel web-2.1.0 */
(function () {
  "use strict";
  // ---------------------------------------------------------------------
  // Icons (inline SVG, currentColor)
  // ---------------------------------------------------------------------
  const LOGO = '<svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><rect width="1024" height="1024" rx="240" fill="#FFFFFF"/><circle cx="512" cy="512" r="300" fill="#D97757" fill-opacity="0.24"/><circle cx="440" cy="438" r="162" fill="#D97757" fill-opacity="0.38"/><path d="M318 606C378 708 498 750 612 706C706 670 766 578 770 474C692 576 584 628 454 630C402 630 356 622 318 606Z" fill="#2E211D"/><path d="M372 390C430 310 552 292 634 350C712 404 732 504 684 582C656 490 590 436 486 420C444 414 406 404 372 390Z" fill="#FFFFFF" fill-opacity="0.82"/><circle cx="668" cy="356" r="52" fill="#D97757" fill-opacity="0.72"/></svg>';
  const svg = function (body, extra) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || "") + ">" + body + "</svg>"; };
  const ICONS = {
    drop: svg('<path d="M12 3.5c3.4 4 5.8 7.2 5.8 10a5.8 5.8 0 0 1-11.6 0c0-2.8 2.4-6 5.8-10z"/>'),
    shine: svg('<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"/>'),
    half: svg('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none"/>'),
    burst: svg('<path d="M12 3l1.9 5.1L19 6.5l-2.6 4.6L21 13l-5 1.4.9 5.3-4.9-2.6-4.9 2.6.9-5.3L3 13l4.6-1.9L5 6.5l5.1 1.6z"/>'),
    target: svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
    flame: svg('<path d="M12 3.5c.6 3-2.8 4.6-2.8 8.1a2.8 2.8 0 0 0 5.6 0c0-1-.4-1.9-.9-2.6 2.3 1.2 3.9 3.4 3.9 6A5.8 5.8 0 0 1 6.2 15c0-5.2 5-6.6 5.8-11.5z"/>'),
    texture: svg('<circle cx="7" cy="7" r="1.3"/><circle cx="12" cy="7" r="1.3"/><circle cx="17" cy="7" r="1.3"/><circle cx="7" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="17" cy="12" r="1.3"/><circle cx="7" cy="17" r="1.3"/><circle cx="12" cy="17" r="1.3"/><circle cx="17" cy="17" r="1.3"/>'),
    leaf: svg('<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>'),
    heart: svg('<path d="M12 19.5s-7.5-4.4-7.5-9.6A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.3c0 5.2-7.5 9.6-7.5 9.6z"/>'),
    sparkle: svg('<path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9L12 18.5l-1.9-5.6L4.5 11l5.6-1.9z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'),
    calm: svg('<path d="M4 14c2.5-2 5.5-2 8 0s5.5 2 8 0"/><path d="M4 9.5c2.5-2 5.5-2 8 0s5.5 2 8 0"/>')
  };
  const BACK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const TICK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.2"/></svg>';
  const APPLE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.7 12.3c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.3 2.9 2.3 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c.6-.9 1.1-1.8 1.3-2.8-3.3-1.3-3.6-5.8-1.6-7.5zM14.6 5.8c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.4z"/></svg>';

  // ---------------------------------------------------------------------
  // Quiz content. Ids mirror rate-my-skin lib/onboarding.ts where the app
  // has an equivalent question; `ico` is an ICONS key, `glyph` a short label.
  // ---------------------------------------------------------------------
  const SKIN_TYPES = [
    { id: "Dry", title: "Tight or dry", ico: "drop", sub: "Especially after cleansing" },
    { id: "Oily", title: "Shiny by midday", ico: "shine", sub: "Oil shows on most of my face" },
    { id: "Combination", title: "Oily T-zone, dry cheeks", ico: "half", sub: "A bit of both" },
    { id: "Sensitive", title: "Easily irritated", ico: "burst", sub: "Redness or stinging with new products" },
    { id: "Acne-prone", title: "Breakout-prone", ico: "target", sub: "Breakouts come and go" }
  ];
  const CONCERNS = [
    { id: "Dryness", ico: "drop", metric: "hydration" },
    { id: "Redness", ico: "flame", metric: "calmness" },
    { id: "Dullness", ico: "shine", metric: "radiance" },
    { id: "Acne", ico: "target", metric: "clarity" },
    { id: "Texture", ico: "texture", metric: "texture" },
    { id: "Dark spots", ico: "half", metric: "uniformity" }
  ];
  const AGES = [
    { id: "18-24", glyph: "18", title: "18–24" }, { id: "25-34", glyph: "25", title: "25–34" },
    { id: "35-44", glyph: "35", title: "35–44" }, { id: "45-54", glyph: "45", title: "45–54" }, { id: "55+", glyph: "55", title: "55+" }
  ];
  const SENS = [
    { id: "rarely", title: "Rarely", ico: "leaf", sub: "New products are usually fine" },
    { id: "sometimes", title: "Sometimes", ico: "half", sub: "Some products sting or flush" },
    { id: "often", title: "Often", ico: "burst", sub: "I have to patch-test everything" }
  ];
  const ROUTINES = [
    { id: "none", title: "Nothing yet", glyph: "0", sub: "Water and go" },
    { id: "basic", title: "The basics", glyph: "2", sub: "Cleanser + moisturiser" },
    { id: "some", title: "3–5 steps", glyph: "3+", sub: "Serums, SPF and more" },
    { id: "lots", title: "6+ steps", glyph: "6+", sub: "I love a full routine" }
  ];
  const WATER = [
    { id: "Less than 1 liter", title: "Less than 1 litre", glyph: "<1L", sub: "A few glasses" },
    { id: "About 1 liter", title: "About 1 litre", glyph: "1L", sub: "4–5 glasses" },
    { id: "More than 1 liter", title: "More than 1 litre", glyph: "1L+", sub: "I always have a bottle" }
  ];
  const GOALS = [
    { id: "Clearer skin", ico: "target", sub: "Fewer visible breakouts" },
    { id: "Even tone", ico: "half", sub: "A more uniform look" },
    { id: "Better hydration", ico: "drop", sub: "Plump, comfortable skin" },
    { id: "Confidence boost", ico: "heart", sub: "Feel good bare-faced" },
    { id: "All of the above", ico: "sparkle", sub: "The full glow-up" }
  ];
  const METRICS = [
    ["clarity", "Clarity"], ["texture", "Pores"], ["hydration", "Hydration"],
    ["uniformity", "Evenness"], ["radiance", "Radiance"], ["calmness", "Calmness"]
  ];
  // Cosmetic, non-clinical copy (same "focus area" language the app's scan prompt enforces)
  const CONCERN_COPY = {
    "Dryness": "Your skin may be asking for more moisture support.",
    "Redness": "A calmer, gentler routine is a good place to start.",
    "Dullness": "Brightness often follows sleep, water and gentle exfoliation.",
    "Acne": "Simple, consistent basics help keep things clearer-looking.",
    "Texture": "Smoother-looking skin starts with gentle, steady care.",
    "Dark spots": "Daily sun protection is the cornerstone for a more even look."
  };
  // Prices/trial: fallbackPlans in rate-my-skin app/paywall/index.tsx (RevenueCat products below)
  const PRICES = {
    annual: { label: "Yearly Premium", price: 49.00, per: "year", productId: "com.ratemyskin.premium.yearly", pkg: "$rc_annual" },
    weekly: { label: "Weekly Premium", price: 6.99, per: "week", productId: "com.ratemyskin.premium.weekly", pkg: "$rc_weekly" }
  };
  const TRIAL_DAYS = 3;
  const QUIZ = ["q-skin", "q-concerns", "q-age", "q-sens", "q-routine", "q-water", "q-goal"];
  const LOAD_ITEMS = ["Reading your skin type & focus areas", "Matching your lifestyle answers", "Mapping your 6 glow metrics", "Building your AM/PM glow plan"];

  // ---------------------------------------------------------------------
  // Attribution + session (sessionStorage, survives reloads in the tab)
  // ---------------------------------------------------------------------
  const CFG = window.CLARA_CONFIG || {};
  const ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ttclid", "fbclid", "hook"];
  const params = new URLSearchParams(location.search);
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  }
  const SESSION_ID = ssGet("clara_sid") || uuid(); ssSet("clara_sid", SESSION_ID);
  const ATTR = (function () {
    let a = {}; try { a = JSON.parse(ssGet("clara_attr") || "{}") || {}; } catch (e) { a = {}; }
    ATTR_KEYS.forEach(function (k) { const v = params.get(k); if (v) a[k] = v.slice(0, k === "ttclid" || k === "fbclid" ? 300 : 200); });
    if (!a.landing_url) a.landing_url = location.href.slice(0, 1000);
    if (!a.referrer && document.referrer) a.referrer = document.referrer.slice(0, 500);
    ssSet("clara_attr", JSON.stringify(a));
    return a;
  })();

  // ---------------------------------------------------------------------
  // Pixels: only load when an id is configured; otherwise every call no-ops
  // ---------------------------------------------------------------------
  const TT_ID = String(CFG.tiktokPixelId || "").trim();
  const FB_ID = String(CFG.metaPixelId || "").trim();
  if (TT_ID) {
    !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"], ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e }, ttq.load = function (e, n) { var r = "https://analytics.tiktok.com/i18n/pixel/events.js", o = n && n.partner; ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {}; n = d.createElement("script"); n.type = "text/javascript", n.async = !0, n.src = r + "?sdkid=" + e + "&lib=" + t; e = d.getElementsByTagName("script")[0]; e.parentNode.insertBefore(n, e) }; ttq.load(TT_ID); ttq.page(); }(window, document, "ttq");
  }
  if (FB_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", FB_ID); window.fbq("track", "PageView");
  }
  function tt(name, props, eventId) { if (TT_ID && window.ttq) try { window.ttq.track(name, props || {}, { event_id: eventId }); } catch (e) {} }
  function fb(kind, name, props, eventId) { if (FB_ID && window.fbq) try { window.fbq(kind, name, props || {}, { eventID: eventId }); } catch (e) {} }
  async function sha256(s) {
    try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join(""); } catch (e) { return null; }
  }

  // ---------------------------------------------------------------------
  // First-party funnel analytics -> Supabase (insert-only tables)
  // ---------------------------------------------------------------------
  function sbInsert(table, row) {
    if (!CFG.supabaseUrl || !CFG.supabaseKey) return Promise.resolve(false);
    return fetch(CFG.supabaseUrl + "/rest/v1/" + table, {
      method: "POST", keepalive: true,
      headers: { apikey: CFG.supabaseKey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row)
    }).then(function (r) { return r.text().then(function () { return r.ok; }, function () { return r.ok; }); }).catch(function () { return false; });
  }
  function attrCols() {
    return { hook: state.hook, utm_source: ATTR.utm_source || null, utm_medium: ATTR.utm_medium || null, utm_campaign: ATTR.utm_campaign || null,
      utm_content: ATTR.utm_content || null, utm_term: ATTR.utm_term || null, ttclid: ATTR.ttclid || null, fbclid: ATTR.fbclid || null,
      user_agent: navigator.userAgent.slice(0, 500) };
  }
  // Ordered funnel steps (step_index feeds the clara_funnel_conversion view)
  const STEP_INDEX = { landing_view: 0, quiz_start: 1, quiz_skin: 2, quiz_concerns: 3, quiz_age: 4, quiz_sens: 5, quiz_routine: 6, quiz_water: 7, quiz_goal: 8,
    plan_view: 9, email_view: 10, lead_submitted: 11, paywall_view: 12, app_store_click: 13 };
  function track(event, props) {
    props = props || {};
    const eventId = SESSION_ID.slice(0, 18) + "-" + event + "-" + Date.now().toString(36);
    const idx = STEP_INDEX[event];
    state.events.push({ name: event, props: props, at: Date.now() });
    const row = Object.assign({ session_id: SESSION_ID, event: event, step: idx != null ? event : (props.step || null), step_index: idx != null ? idx : null,
      props: Object.assign({ v: CFG.funnelVersion, event_id: eventId }, props), client_ts: new Date().toISOString(),
      referrer: ATTR.referrer || null, page_url: location.href.slice(0, 1000) }, attrCols());
    sbInsert("clara_funnel_events", row);
    // Ad pixels
    const content = { content_id: "clara_premium", content_type: "product", content_name: "Rate My Skin quiz" };
    switch (event) {
      case "landing_view": tt("ViewContent", content, eventId); fb("track", "ViewContent", { content_name: "Rate My Skin quiz", content_ids: ["clara_premium"], content_type: "product" }, eventId); break;
      case "quiz_start": tt("QuizStart", {}, eventId); fb("trackCustom", "QuizStart", {}, eventId); break;
      case "plan_view": tt("QuizComplete", {}, eventId); fb("trackCustom", "QuizComplete", {}, eventId); break;
      case "paywall_view": tt("PaywallView", {}, eventId); fb("trackCustom", "PaywallView", {}, eventId); break;
      case "lead_submitted":
        tt("CompleteRegistration", content, eventId); tt("Lead", content, eventId + "-l");
        fb("track", "Lead", {}, eventId); fb("track", "CompleteRegistration", {}, eventId + "-r"); break;
      case "app_store_click": {
        const p = PRICES[state.plan] || PRICES.annual;
        const v = { content_id: p.productId, content_type: "product", content_name: p.label, value: p.price, currency: "USD", quantity: 1 };
        tt("ClickButton", { content_name: "start_free_trial" }, eventId + "-c"); tt("InitiateCheckout", v, eventId);
        fb("track", "InitiateCheckout", { value: p.price, currency: "USD", content_ids: [p.productId], content_type: "product" }, eventId); break;
      }
      default:
        if (event.indexOf("quiz_") === 0) { tt("QuizStep", { content_name: event }, eventId); fb("trackCustom", "QuizStep", { step: event }, eventId); }
    }
  }

  // ---------------------------------------------------------------------
  // App Store / OneLink hand-off
  // ---------------------------------------------------------------------
  function appStoreFallback() {
    const base = CFG.appStoreUrl || "https://apps.apple.com/app/id6769718922";
    if (!CFG.appleProviderToken) return base;
    const u = new URL(base); u.searchParams.set("pt", CFG.appleProviderToken);
    u.searchParams.set("ct", (ATTR.utm_campaign || "web_funnel").slice(0, 40)); u.searchParams.set("mt", "8");
    return u.toString();
  }
  function storeUrl() {
    const fallback = appStoreFallback();
    const tpl = String(CFG.oneLinkTemplateId || "").trim();
    if (!tpl) return fallback;
    const u = new URL("https://" + (CFG.oneLinkDomain || "clara.onelink.me") + "/" + encodeURIComponent(tpl));
    const set = function (k, v) { if (v) u.searchParams.set(k, String(v)); };
    set("pid", CFG.oneLinkPid || "web_funnel");
    set("c", ATTR.utm_campaign || "web_funnel");
    set("af_channel", ATTR.utm_source); set("af_adset", ATTR.utm_content); set("af_ad", ATTR.utm_term);
    set("af_sub1", ATTR.ttclid); set("af_sub2", ATTR.fbclid); set("af_sub3", state.hook); set("af_sub4", SESSION_ID); set("af_sub5", state.plan);
    set("utm_source", ATTR.utm_source); set("utm_medium", ATTR.utm_medium); set("utm_campaign", ATTR.utm_campaign);
    set("utm_content", ATTR.utm_content); set("utm_term", ATTR.utm_term);
    set("deep_link_value", "paywall");
    set("af_r", fallback);
    return u.toString();
  }

  // ---------------------------------------------------------------------
  // Hooks: ?hook=<key> (kept for the session), else CLARA_CONFIG.defaultHook
  // ---------------------------------------------------------------------
  const HOOKS = CFG.hooks || {};
  function pickHook() {
    const want = [params.get("hook"), ATTR.hook, CFG.defaultHook, "younger"];
    for (let i = 0; i < want.length; i++) if (want[i] && HOOKS[want[i]]) return want[i];
    return Object.keys(HOOKS)[0] || "younger";
  }
  function hookCopy(key) {
    const h = HOOKS[key] || { headline: "Look 5 years younger in *{days} days*", sub: "" };
    const days = parseInt(CFG.hookDays, 10) || 27;
    const fill = function (t) { return esc(String(t || "").replace(/\{days\}/g, days)); };
    return { headline: fill(h.headline).replace(/\*([^*]+)\*/g, '<span class="grad">$1</span>'), sub: fill(h.sub) };
  }

  // ---------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------
  const state = {
    screen: "landing",
    hook: pickHook(),
    answers: { skin: null, concerns: [], age: null, sens: null, routine: null, water: null, goal: null },
    plan: "annual", email: "", emailError: false, saving: false, loadingStep: 0, events: []
  };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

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
})();
