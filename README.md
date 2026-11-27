# Rate My Skin web-to-app funnel · Dark Glow (web-2.1.0)

Public brand: **Rate My Skin**. Internal identifiers (repo name, `window.CLARA_CONFIG`, Supabase `clara_funnel_*` tables) keep the old codename.

Live: https://nalin-brightverse.github.io/clara-web-funnel/

Static, dependency-free funnel (GitHub Pages) for Rate My Skin (iOS app id 6769718922). Landing → 7-question skin quiz → "building your plan" analysis → plan preview (scores locked until the in-app selfie scan) → email capture (stored) → paywall with the iOS prices ($49.00/yr, $6.99/wk, 3-day free trial) → App Store / AppsFlyer OneLink hand-off. Nothing is charged on the web; the trial starts in the app and Apple bills it.

## Project layout

```
src/config.js      window.CLARA_CONFIG (pixels, OneLink, Supabase, hooks): the file you edit
src/data.js        icons, quiz content, prices
src/tracking.js    attribution, pixels, Supabase logging, OneLink URL, hooks, state
src/ui.js          screens, navigation, handlers
src/styles.css     Dark Glow theme (shared with privacy.html)
src/index.html     page template (SEO / Open Graph / icons)
src/privacy.html   privacy notice template
build.py           builds index.html, privacy.html and content-hashed assets/app.<hash>.{css,js}
tools/make_images.py  renders og-image.png, favicon-32.png, apple-touch-icon.png, icon-512.png
qa/e2e.py          headless click-through (mobile or --desktop), tags rows utm_source=qa_test
assets/fonts/      self-hosted Sora + JetBrains Mono (latin subset, SIL OFL)
```

Workflow: edit `src/`, run `python3 build.py`, commit and push. Assets are content-hashed, so every deploy busts caches (GitHub Pages caches the HTML ~10 min).

## Hooks

`?hook=<key>` picks the landing headline (kept for the browser session); the bare URL uses `defaultHook`. `{days}` = `hookDays` (27), `*text*` renders in the glow accent.

| Hook | Headline |
| --- | --- |
| `younger` (default) | Look 5 years younger in 27 days |
| `glow` (softer, for ad-review testing) | Your glow-up, tracked in 27 days |
| `acne` | Stop guessing. Start with your skin. |
| `routine` | A skincare routine built around you. |

## Configure (`src/config.js`, then `python3 build.py`)

| Key | What to put there | Empty means |
| --- | --- | --- |
| `tiktokPixelId` | TikTok Pixel ID | TikTok pixel not loaded |
| `metaPixelId` | Meta Pixel ID | Meta pixel not loaded |
| `oneLinkTemplateId` | AppsFlyer OneLink template id (`https://clara.onelink.me/<id>`) | CTA goes straight to the App Store |
| `hookDays` / `hooks` / `defaultHook` | headline copy per hook (see above) | |
| `appleProviderToken` | optional App Store Connect provider token (`pt`) | no `pt`/`ct` campaign params on the App Store link |

Prices are the app's paywall fallbacks ($49.00/yr, $6.99/wk, 3-day trial). Update `PRICES` in `index.html` if App Store Connect differs.

## Events

| Funnel step (`step_index`) | First-party event | TikTok | Meta |
| --- | --- | --- | --- |
| 0 landing | `landing_view` | `ViewContent` (+ page) | `PageView`, `ViewContent` |
| 1 quiz start | `quiz_start` | `QuizStart` (custom) | `QuizStart` (custom) |
| 2–8 each answer | `quiz_skin` … `quiz_goal` | `QuizStep` | `QuizStep` |
| 9 plan preview | `plan_view` | `QuizComplete` | `QuizComplete` |
| 10 email screen | `email_view` | – | – |
| 11 email saved | `lead_submitted` | `CompleteRegistration`, `Lead` (+ hashed email via `ttq.identify`) | `Lead`, `CompleteRegistration` |
| 12 paywall | `paywall_view` | `PaywallView` | `PaywallView` |
| 13 CTA tap | `app_store_click` | `ClickButton`, `InitiateCheckout` (value = plan price, USD) | `InitiateCheckout` |

Every pixel event carries an `event_id` (also stored in `props.event_id`) so a future server-side Events API / CAPI can deduplicate.

## Attribution

`utm_source/medium/campaign/content/term`, `ttclid`, `fbclid`, `hook` are read from the landing URL and kept in `sessionStorage` (`clara_attr`, session id in `clara_sid`). With a OneLink template set, the CTA URL is:

```
https://clara.onelink.me/<tpl>?pid=web_funnel&c=<utm_campaign>&af_channel=<utm_source>&af_adset=<utm_content>&af_ad=<utm_term>
  &af_sub1=<ttclid>&af_sub2=<fbclid>&af_sub3=<hook>&af_sub4=<session_id>&af_sub5=<plan>&utm_*=...&deep_link_value=paywall
  &af_r=https://apps.apple.com/app/id6769718922
```

Apple Search Ads are not measured here: ASA attribution happens in the app through Apple's AdServices framework / AppsFlyer, not on the web.

## First-party analytics (Supabase `brightverse-tracking`, ref `dqktzcvdbbyuafcxltyh`)

- `public.clara_funnel_events`: one row per event (session_id, event, step, step_index, props, UTM fields, ttclid, fbclid, hook, referrer, page_url, user_agent, client_ts, created_at).
- `public.clara_funnel_leads`: email + quiz answers + attribution.
- RLS on, `anon`/`authenticated` can only INSERT (no SELECT/UPDATE/DELETE). The page uses the publishable key.
- Views (not readable by anon): `public.clara_funnel_conversion` (sessions per step, % of landing, % of previous step) and `public.clara_funnel_conversion_by_campaign`.

```sql
select * from clara_funnel_conversion;
select * from clara_funnel_conversion_by_campaign where utm_source = 'tiktok';
select created_at, email, utm_campaign from clara_funnel_leads order by created_at desc;
```
