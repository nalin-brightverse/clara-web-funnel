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
