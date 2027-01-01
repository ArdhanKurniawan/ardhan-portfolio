# Implementation progress

## Task 01 — Repository & Astro Foundation

Task 01 is complete. [PR #1](https://github.com/ArdhanKurniawan/ardhan-portfolio/pull/1)
merged into `testing` on 2027-01-01. The PR head was `cff9e67` and the merge
commit was [`1f8e8d0`](https://github.com/ArdhanKurniawan/ardhan-portfolio/commit/1f8e8d018caa53f83d96a829b0d03462734bce02).

- [PR CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53083800604)
  passed on `cff9e67`. [Post-merge CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53087111446)
  also passed on `testing` at `1f8e8d0`. Both runs passed `npm ci` and
  `npm run verify`.
- `npm ci --no-audit --no-fund --fetch-retries=1` succeeded on a fresh snapshot
  of the staged files with Node 24.24.0 and npm 11.6.2.
- `npm run verify` passed formatting, linting, Astro checks (0 errors, warnings,
  or hints), and the static build.
- The development server returned HTTP 200 at `/ardhan-portfolio/` on loopback.
- The static preview returned HTTP 200 for the homepage and its generated
  Tailwind stylesheet under `/ardhan-portfolio/`. The build generated one page,
  `dist/index.html`, with the base path in its canonical URL.
- The owner confirmed that VS Code reports zero errors and zero warnings after
  the local dependency and Astro type sync fix.

The foundation is ready for Task 02 on a separate branch from `testing`.
Public hosting remains pending.

## Task 02 — Visual Tokens & Theme Engine

Task 02 is complete. [PR #3](https://github.com/ArdhanKurniawan/ardhan-portfolio/pull/3)
merged into `testing` on 2027-01-01. The PR head was `272af88` and the merge
commit was [`9b110a2`](https://github.com/ArdhanKurniawan/ardhan-portfolio/commit/9b110a2285d057528888656a1e91cbe24aa5ae7a).

- [PR CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53123860833)
  passed on `272af88`. [Post-merge CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53124069093)
  passed on `testing` at `9b110a2`.
- The placeholder homepage uses the approved slate and blue palette. The theme
  control has native System, Light, and Dark choices. Only explicit choices
  are written to local storage. System tracks the OS preference.
- Inter Variable 4.1 is served locally with `font-display: swap` and system
  fallbacks. [Upstream release](https://github.com/rsms/inter/releases/tag/v4.1).
  The original SIL OFL 1.1 notice is in `public/fonts/inter-OFL.txt`.
- `npm run verify` includes the five Node theme tests for initial System
  mode, explicit persistence, invalid values, inaccessible storage, and
  duplicate initialization.
- Chrome verification covers Light and Dark at desktop 1440 px and mobile
  390 px, no horizontal page overflow at 320 px, reload persistence, OS
  changes, blocked storage, Tab and ArrowDown, a visible focus outline,
  reduced motion, and theme application before first paint.
- WCAG contrast ratios measured from the rendered palette (Light / Dark)
  are 17.06 / 17.88 for the heading, 7.24 / 8.48 for the muted text,
  5.17 / 7.02 for the control text, and 5.17 / 6.51 for the focus outline
  against its surrounding surface.

Task 02 had one route, so its original browser run verified reload persistence.
Cross-route verification belongs to Task 03. Public hosting remains pending.
