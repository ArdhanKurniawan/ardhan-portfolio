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

## Task 03 — Shared Layout & Responsive Navigation

Task 03 is complete. [PR #4](https://github.com/ArdhanKurniawan/ardhan-portfolio/pull/4)
merged into `testing` on 2027-01-01. The PR head was `e4021fe` and the merge
commit was [`def137b`](https://github.com/ArdhanKurniawan/ardhan-portfolio/commit/def137b6a84203dc062f986548390134133a2f56).

- [PR CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53126222544)
  passed on `e4021fe`. [Post-merge CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53126416046)
  passed on `testing` at `def137b`.
- Home, About, Projects, and the 404 fallback share the same Astro layout,
  theme bootstrap, header, footer, landmarks, and skip link. About and
  Projects contain placeholders. Experience links to an anchor on About.
- The responsive disclosure follows the approved Home navigation and uses
  native links and a button with `aria-expanded` and `aria-controls`.
  It closes on Escape, link activation, outside click, focus leaving the
  header, or switching to the desktop layout. Mobile footer links stay
  available beneath the shared shell.
- The central URL helper keeps route links and canonical URLs under
  `/ardhan-portfolio/`. The static 404 uses the same shell, a base-safe
  Home link, and `noindex`.
- `npm run verify` passed on Node 24.24.0 and npm 11.6.2. Astro check reported
  zero errors, warnings, or hints. All nine Node tests passed, including the
  five Task 02 theme tests and four navigation and URL tests.
- Chrome verification covers 320, 360, 390, 768, 1024, and 1440 px, Tab and
  Enter navigation, Space and Escape, the skip link, the active page link,
  the Experience fragment, and footer flow with short and long content.
  Light, Dark, and System were verified across real routes and reloads, with
  OS changes and invalid or blocked storage. A saved dark theme was applied
  at 17.4 ms before the measured first paint at 32 ms.
- The static preview served Home, About, and Projects with HTTP 200 under
  `/ardhan-portfolio/`. An unknown route returned the custom HTTP 404.
  Inter loaded from a base-prefixed local asset. Chrome reported no runtime
  exceptions or third-party requests.

Screenshots are kept locally. The custom 404 was verified in static preview.
GitHub Pages production behavior remains unverified and no deployment has
taken place.

## Task 04 — Homepage

Task 04 is complete. [PR #5](https://github.com/ArdhanKurniawan/ardhan-portfolio/pull/5)
merged into `testing` on 2027-01-01. The PR head was `6c7038e` and the merge
commit was [`0a8e448`](https://github.com/ArdhanKurniawan/ardhan-portfolio/commit/0a8e448b937e7aaca56d38fe4900797055cb4ace).

- [PR CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53127947938)
  passed on `6c7038e`. [Post-merge CI](https://github.com/ArdhanKurniawan/ardhan-portfolio/actions/runs/53128210457)
  passed on `testing` at `0a8e448`.
- The Home page uses the approved desktop and mobile Home frames. It retains
  the hero, desktop summary panel, three accent-topped cards, additional
  project links, experience summary, and closing contact panel. The layout
  lets the approved copy wrap naturally at narrow widths.
- Professional wording follows the owner-approved brief and this plan.
  Delovery and Meme Florist are presented as one employer. The homepage
  contains no availability claim, performance metrics, or downloadable CV.
  An approved PDF cleared for publication was not available.
- The hero CTA jumps to the curated project list. The featured cards link to
  [Courier Route Planner](https://github.com/ArdhanKurniawan/courier-route-planner),
  [Burjo Tama](https://github.com/ArdhanKurniawan/burjo-tama), and
  [Memory Match — Periodic Elements](https://github.com/ArdhanKurniawan/game-table-periodic-sederhana).
  The additional links point to the
  [Distributed Systems Practicum](https://github.com/ArdhanKurniawan/sistem-terdistribusi-usm)
  and [IoT Temperature & Humidity Monitor](https://github.com/ArdhanKurniawan/TA-IoT-USM).
  The five repositories are public. Their READMEs support the descriptions.
- The contact CTA uses the approved public email. About and Projects remain
  as shipped in Task 03. Case study and CV links can be added when those
  tasks deliver their destinations and assets.
- Chrome QA covers Light and Dark at 320, 360, 390, 768, 1024, and 1440 px.
  The checks cover wrapping, card layout, skip and project links, keyboard
  focus, the mobile menu, reduced motion, and the shared theme.
  The static preview at `/ardhan-portfolio/` loaded all authored assets and
  reported no runtime exceptions or third-party requests. The saved dark
  theme applied at 12.8 ms before the measured first paint at 40 ms.
- `npm run verify` passed on Node 24.24.0 and npm 11.6.2. Prettier and ESLint
  passed, Astro reported zero diagnostics, all nine Node tests passed, and
  the static build produced the same four routes. No package or lockfile
  changes were needed.

Four full-page screenshots are kept locally. The CV download is deferred
to Task 09 until an approved public PDF is available. Production has not
been deployed.

## Task 05 — About, Skills & Experience

Local implementation is on `feature/task-05-about-experience` from
`testing` at `0a8e448`. The Task 05 checkbox stays open until review and merge.

- The About page follows the approved desktop and mobile frames in both
  palettes. It retains the professional introduction, three accent-sided
  focus cards, education, and skills. The timeline, training, and award
  use the existing spacing, typography, and semantic color tokens.
- Master CV reconciliation **PASS**. Both pages of the owner-supplied
  final Master CV 2027, approved on December 31, 2026, were reviewed.
  The initial local implementation predated the agent's access to the PDF.
- Home and About share the CV's “Web Developer – Backend Development”
  positioning and one employer record for Delovery, formerly Meme Florist.
  The CV records the Delovery internship from March to June 2022, the
  Web Developer entry from June 2022, and the full-time start in April 2023. The timeline uses those months as phase boundaries and keeps the
  May–December 2021 Student Intern entry at PT. Nusantara Global Inovasi
  separate. About summarizes selected contributions at the employer level.
- Informatics at Universitas Semarang remains in progress from September 2023.
  The SMK Negeri 7 Semarang entry names Information Systems, Networks, and
  Applications. The skills are grouped from the CV's technical skills section.
- Professional training lists Cisco Networking Academy's CCNAv7:
  Introduction to Networks (2024), ADINUSA's Docker for DevOps (2021),
  and ADINUSA's Linux System Administration (2021). Achievements lists
  the CV's third-place LKS award in Artificial Intelligence (2020).
- The private PDF stays outside the repository. The public PDF,
  Download CV link, and Contact integration are deferred to Task 09
  and require an approved distributable artifact.
- Three focused tests cover the shared employer and phase boundaries,
  ongoing education and the vocational program, and training records.
  Chrome verified Home and About in Light and Dark at 320, 360, 390,
  768, 1024, and 1440 px, including content, semantic dates, and wrapping.
- The local CI command `npm run verify` passed on Node 24.24.0 and npm 11.6.2.
  Prettier and ESLint passed, Astro reported zero diagnostics, all 12 Node
  tests passed, and the build produced four static pages.
- Chrome preview under `/ardhan-portfolio/` verified both routes at 390
  and 1440 px in Light and Dark. It verified the skip link, Escape with
  focus return, the Experience anchor, the active About link, saved theme
  across routes, System changes, reduced motion, and the base-prefixed
  Inter font. The preview reported no authored asset errors, runtime
  exceptions, or third-party requests.

Screenshots are kept locally. Remote CI and deployment remain pending.
