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
