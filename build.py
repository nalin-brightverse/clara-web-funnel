# Assembles dist-free index.html from the original mock's styles/data + production JS in src/.
import re, pathlib
src = pathlib.Path('/workspace/clara-web-funnel/index.html').read_text().split('\n')
L = lambda a, b: '\n'.join(src[a-1:b])  # 1-indexed inclusive
css = L(11, 207)
partA = L(214, 298)        # icons, faceSvg, quiz data, metrics, copy, PRICES, TRIAL_DAYS
hooks = L(301, 308)        # HOOKS, QUIZ, DEFAULTS
helpers = L(329, 377)      # header, cta, choiceList, stepFrame, landing, concernsScreen
loader = L(391, 430)       # LOAD_ITEMS, loadingScreen, focusMetrics, routineFor, progressChart
def rep(s, a, b):
    assert a in s, a[:60]
    return s.replace(a, b)
partA = rep(partA, 'the "demo selfie" (no real person, no upload)', 'illustrations (no real person)')
helpers = rep(helpers, '<span class="dot"></span>Glow Score <span class="blur" style="filter:blur(3px)">8.2</span>', '<span class="dot"></span>Your Glow Score')
helpers = rep(helpers, '{ fine: "Cosmetic glow guidance, not medical advice." }', '{ fine: \'Cosmetic glow guidance, not medical advice. · <a href="privacy.html" target="_blank" rel="noopener">Privacy</a>\' }')
loader = rep(loader, "Analysing your skin…", "Building your skin plan…")
loader = rep(loader, "from your answers' + (state.selfie ? \" and selfie\" : \"\") + \".</p>", "from your answers.</p>' + \"")
css = '\n'.join(l for l in css.split('\n') if not l.startswith(('.demo-note','.selfie-box','.ph ','.sheet','.handle','.sum','.pay-btn','.apple ','.card-pay','.or','.guarantee','.price-src','.quote','.avatar','.tips')))
head = pathlib.Path('src/head.html').read_text()
out = (head + css + '\n' + pathlib.Path('src/extra.css').read_text() + '  </style>\n</head>\n<body>\n  <div id="shell" aria-live="polite"></div>\n'
       '  <noscript><p style="padding:24px;font-family:system-ui">Clara’s skin quiz needs JavaScript. <a href="https://apps.apple.com/app/id6769718922">Get Clara on the App Store</a>.</p></noscript>\n'
       '  <script>\n(function () {\n  "use strict";\n' + partA + '\n\n' + hooks + '\n' + pathlib.Path('src/hooks-extra.js').read_text() + '\n' + pathlib.Path('src/app.js').read_text() + '\n' + helpers + '\n\n' + loader + '\n\n' + pathlib.Path('src/screens.js').read_text())
for bad in ['mock', 'Mock', 'demo', 'Demo', 'Placeholder', 'TBD', 'selfieScreen', 'checkoutSheet']:
    hits = [l.strip()[:100] for l in out.split('\n') if bad in l]
    if hits: print('WARN', bad, hits)
pathlib.Path('index.html').write_text(out)
print('bytes', len(out.encode()))
