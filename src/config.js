/* =====================================================================
   FUNNEL CONFIG (Rate My Skin)
   The only block you normally edit. Empty strings switch a feature off:
   pixels don't load and the CTA falls back to the plain App Store link.
   After editing, run `python3 build.py` and commit.
   ===================================================================== */
window.CLARA_CONFIG = Object.assign({
  /* --- Ad pixels ---------------------------------------------------- */
  tiktokPixelId: "",          // TikTok Ads Manager > Assets > Events > Web events > Pixel ID
  metaPixelId: "",            // Meta Events Manager > Data sources > Pixel ID (digits only)

  /* --- App hand-off ------------------------------------------------- */
  oneLinkTemplateId: "",      // AppsFlyer OneLink template id: https://clara.onelink.me/<id>
  oneLinkDomain: "clara.onelink.me",
  oneLinkPid: "web_funnel",   // AppsFlyer media source for web-funnel clicks
  appStoreUrl: "https://apps.apple.com/app/id6769718922",
  appleProviderToken: "",     // optional App Store Connect provider token (pt) for App Analytics campaign links

  /* --- First-party analytics (Supabase brightverse-tracking) ---------- */
  supabaseUrl: "https://dqktzcvdbbyuafcxltyh.supabase.co",
  supabaseKey: "sb_publishable_99HTHdZyGj89Zjtb59R0qA_W6KiEzxE", // public key; tables are insert-only via RLS

  /* --- Landing hooks (?hook=<key>) ----------------------------------- */
  // {days} is replaced with hookDays; *text* is rendered in the glow accent.
  hookDays: 27,
  defaultHook: "younger",     // used when the URL has no valid ?hook=
  hooks: {
    younger: { headline: "Look 5 years younger in *{days} days*", sub: "Your personalised glow routine, tracked by AI skin scans. Results vary." },
    glow:    { headline: "Your glow-up, tracked in *{days} days*", sub: "A personalised glow routine, with AI skin scans to track your progress. Results vary." },
    acne:    { headline: "Stop guessing. *Start with your skin.*", sub: "Answer 7 quick questions and see the focus areas and routine basics Rate My Skin would start you on." },
    routine: { headline: "A skincare routine *built around you.*", sub: "1-minute quiz, then a personal AM/PM glow plan. No 12-step routines, no random product buying." }
  },

  funnelVersion: "web-2.1.0"
}, window.CLARA_CONFIG || {});
