# Ardhan Portfolio 2027 — MVP Implementation Plan

**Document ID:** AP-2027-MVP-001  
**Version:** 1.0 — implementation-ready planning baseline  
**Date:** 2027-01-01 (Asia/Jakarta)  
**Status:** PLANNED — no source repository created or implementation started by this document  
**Owner:** Ardhan Kurniawan  
**Approach:** Incremental Delivery — one task at a time, scoped PRs, verifiable acceptance criteria

---

## 0. Decision summary

Build a public, professional, English-language portfolio for a Web Developer / Backend Developer. The site must provide a polished presentation of verified professional experience, five featured public projects, downloadable CV, and contact links. It is **static-first** and deploys to **GitHub Pages**.

| Decision | Baseline |
|---|---|
| Repository | `ArdhanKurniawan/ardhan-portfolio` (proposed; do not create before Task 01) |
| Production URL initially | `https://ardhankurniawan.github.io/ardhan-portfolio/` |
| Figma source | https://www.figma.com/design/QuTsnoMDrZJQyYQa7YSTxF/Ardhan-Portfolio-2027-%E2%80%94-UI-UX-MVP |
| Visual direction | Modern Developer, slate/blue, responsive, Light / Dark / System |
| Framework | Astro, static output |
| Language | TypeScript, strict checks |
| Styles | Tailwind CSS 4 using `@tailwindcss/vite` |
| Content | Local Astro Content Collections for projects; typed local data for profile/skills/experience |
| Package manager | npm; commit `package-lock.json`; use `npm ci` in CI |
| Hosting | GitHub Pages with official Astro deployment action |
| Branches | `main` production, `testing` integration, `feature/*` for work; `fix/*`, `docs/*` as needed |
| Scope | 4 content routes (`/`, `/about`, `/projects`, `/contact`), 5 dynamic project detail routes, custom 404 |
| Authentication / DB / APIs / CMS | Not included |

**Source of truth:** user-approved Figma for visual direction; this plan for behavior and release gates; current official Astro/GitHub documentation for tool syntax; verified personal/project sources for content. Figma is a **static mockup**, not proof that a UI interaction works. A static screenshot is not sufficient to claim responsive correctness.

### Clarification on route count

Route templates: Home, About, Projects index, Project Detail, Contact, 404. Built pages in the MVP: **10 HTML pages** (Home + About + Projects index + Contact + 5 details + 404). A default/static 404 may require GitHub Pages specific output handling. **No separate `/experience` route:** experience appears on Home/About.

### Release rule

Complete and validate each small task on its own branch and merge into `testing` once approved. `main` remains a deployable branch. For an unfinished site, defer public `main` deployment until the MVP passes release gates; subsequently, finished improvements may be promoted to `main` independently. Do not misrepresent a merge into `testing` as public deployment. No automatic push/merge/deploy without the user's authorization at execution time.

---

## 1. Goals and measurable outcomes

### Must-have goals

1. A recruiter can identify Ardhan's professional positioning, experience, and skills from the Home page without navigating away.
2. All five featured public projects have distinct, discoverable case-study pages.
3. Contact, GitHub, LinkedIn, and CV links work without user authentication.
4. UI is keyboard-accessible and supports Light, Dark, and System preferences across routes without perceptible theme flashes.
5. Static build works on GitHub Pages including the repository **base path**, not just the localhost root.
6. The site contains no internal employer source code, customer records, secret tokens, made-up business metrics, fabricated contributions, or inaccessible/private demo links.
7. Quality checks run locally and in GitHub Actions; deployment is gated on main-branch quality.

### Performance and quality targets

| Measure | Minimum for launch | Aspirational |
|---|---|---|
| Lighthouse Performance (mobile simulated, representative pages) | >= 90 | >= 95 |
| Lighthouse Accessibility | >= 95 | 100 |
| Lighthouse Best Practices | >= 95 | 100 |
| Lighthouse SEO | >= 95 | 100 |
| Typecheck, lint, automated tests, production build | 0 failures | — |
| Known broken internal links | 0 | — |
| Known secrets / private data | 0 | — |
| 320px–desktop horizontal page scrolling | 0 unintended | — |
| Content-integrity audit | All 5 case studies supported | — |
| Field CWV LCP / INP / CLS | Monitor when real-user data exists | LCP <=2.5s, INP <=200ms, CLS <=0.1 |

Lighthouse should be run under a documented, consistent configuration; results vary. Real-user Core Web Vitals cannot be claimed before sufficient field data exists. Don't fabricate a passing score. Screenshots and CI logs should be linked only if actually generated.

### Out of scope

No login, admin dashboard, database, backend API, contact form submission service, analytics trackers, blog, CMS, multilingual support, AI chatbot, 3D animation, auto-import of live GitHub data, or broad feature development of the five source projects. No claim of real-time availability for work unless user expressly confirms it.

---

## 2. Figma design contract

**Figma:** https://www.figma.com/design/QuTsnoMDrZJQyYQa7YSTxF/Ardhan-Portfolio-2027-%E2%80%94-UI-UX-MVP

The current file includes 24 editable design frames:
- Home: Desktop Light, Desktop Dark, Mobile Light, Mobile Dark.
- About, Projects, Project Detail, Contact, 404: corresponding desktop/mobile light/dark frames (20 additional frames).
- Mobile artboard width: 390px. Desktop artboard width: 1440px.
- Project Detail mockup is an example using Courier Route Planner; the implementation must render **five** distinct content-driven pages.

**Design QA caveats:** Treat mockup copy, spacing, heights, and interactive labels as proposals, not validated production outputs. Check real browser text wrapping, footer placement, card overflow, project title truncation, keyboard focus, color contrast, mobile menu behavior, and long email/LinkedIn URLs. The design has not been proven by end-to-end browser interactions. Do not copy text like “OPEN TO OPPORTUNITIES” without confirming the user's intended public status. Ensure brand claim matches CV (“Web Developer / Backend Developer”, not inflated engineering titles).

### Design tokens (initial; may be tuned after browser QA)

| Token | Light | Dark |
|---|---|---|
| Page background | `#F8FAFC` | `#0B1221` |
| Surface | `#FFFFFF` | `#131F32` |
| Foreground | `#0F172A` | `#F8FAFC` |
| Muted foreground | `#475569` | `#9FB0C8` |
| Accent | `#2563EB` | `#60A5FA` |
| Border | `#E2E8F0` | `#27364D` |
| Font | Inter (system sans fallback) | Inter (system sans fallback) |
| Corners | 8–14px, consistent by component | 8–14px |
| Motion | 150–250ms only where useful; respect reduced motion | same |

**Implementation requirement:** Define semantic CSS tokens in one place; map Tailwind utilities to these tokens. No ad hoc dark-mode styles scattered per route. Color contrast must be measured, particularly accent on light surfaces, small muted text, and buttons. Fonts should be legally sourced/self-hosted or use robust system fallbacks; avoid unnecessary third-party runtime requests.

### Responsive and interaction rules

- Mobile-first; test 320, 360, 390, 768, 1024 and 1440px.
- Navbar: accessible responsive menu with correct expanded state, Escape close, focus order, and working route links.
- Theme: 3 modes: `system`, `light`, `dark`; default `system`; persist explicit selection in local storage; handle inaccessible storage gracefully; apply theme before visible first paint when practical; respond to OS changes while mode is `system`.
- Interactive controls must have real destinations/behavior. Figma visual buttons are not functional by themselves.
- Preserve visible focus rings, support keyboard and screen reader labels, honor `prefers-reduced-motion`.
- External links: only use `target="_blank"` when purposeful, with `rel="noopener noreferrer"`; no fake demo links.
- All project cards must be accessible as meaningful links. Avoid nested interactive elements.

---

## 3. Information architecture and content boundaries

| Route (relative to deployment base) | Responsibilities |
|---|---|
| `/` | Header, hero, verified professional summary, brief experience, selected work, links to projects/CV/contact, footer |
| `/about/` | Personal summary, professional focus, validated experience timeline, skills, education, relevant credentials |
| `/projects/` | Five project cards, titles, summaries, tech stack, links to detail |
| `/projects/[slug]/` | Template per project: overview, problem, approach, role/contribution, implementation, evidence, learning, relevant links |
| `/contact/` | Public application email, LinkedIn, GitHub, CV link; accessible labels |
| `/404.html` | Friendly 404 and functional home link; verify GitHub Pages behavior after deployment |

**Five exact public repositories and preliminary slugs:**

| Slug | Repository | Note |
|---|---|---|
| `courier-route-planner` | https://github.com/ArdhanKurniawan/courier-route-planner | NN and Hybrid NN + 2-Opt; verify research claims and screenshots |
| `burjo-tama` | https://github.com/ArdhanKurniawan/burjo-tama | Academic sales/expense application; dummy/business scenario, not a real commercial client's data |
| `memory-match-periodic-elements` | https://github.com/ArdhanKurniawan/game-table-periodic-sederhana | Educational game; don't call rule-based difficulty ML/AI |
| `distributed-systems-practicum` | https://github.com/ArdhanKurniawan/sistem-terdistribusi-usm | Academic distributed-system practicum; redact secrets |
| `iot-monitoring` | https://github.com/ArdhanKurniawan/TA-IoT-USM | Academic IoT prototype; don't present simulation as live monitored devices |

**Contact:** application email `ardhnkur@gmail.com`, GitHub https://github.com/ArdhanKurniawan and LinkedIn https://www.linkedin.com/in/ardhan-kurniawan-7489721a1/. CV PDF must be the approved exported Master CV 2027, not a fabricated/recreated substitute. If the final PDF isn't available at implementation time, use an explicit pending asset and do **not** expose a broken Download CV button on production. Do not publish phone number merely because it appears in the CV without validating the user's publication preference.

**Employer information:** Current professional positioning based on work at Delovery (formerly Meme Florist), and Informatics studies at Universitas Semarang. Keep work contributions conservative: PHP, CodeIgniter 3, MySQL, REST APIs, payment/ERP integration, security/performance work where attributable. Do not display employer-owned implementation details, unverified percentages or confidential metrics. Use validated resume text as the editorial baseline. “Meme Florist” and “Delovery” are a continuous rebranded employer history rather than two unrelated employers.

### Project content schema — recommended

Use `src/content.config.ts` and local `src/content/projects/*.md` (or MDX only if needed), backed by Astro `glob()` loader and Zod. Define:

- Required: `title`, `summary`, `category`, `order`, `techStack[]`, `repositoryUrl`, `status` (`academic|personal|professional`), `featured`, `published`.
- Optional: `demoUrl`, `coverImage`, `gallery[]`, `year`, `role`, `problem`, `solution`, `highlights[]`, `evidenceLinks[]`, `lessonsLearned[]`.
- Route ID/slug derives deterministically from the content filename; validate uniqueness.
- Validate `repositoryUrl` and `demoUrl` using URL schema, but also verify destination content manually. Strong types are not equivalent to a healthy external endpoint.
- Include evidence and ownership review notes in `/docs/content-audit.md`; do not render internal audit notes publicly.
- Images must have useful alt text; avoid unauthorized screenshots/logos and images with confidential content.

Use `getCollection()` and `getStaticPaths()` for prerendered project detail routes. Sort by explicit `order` rather than incidental filesystem order. No runtime GitHub API fetch; avoid API rate limits and unpredictable builds.

---

## 4. Proposed architecture and repo layout

```text
ardhan-portfolio/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── docs/
│   ├── implementation-plan.md
│   ├── content-audit.md
│   └── release-checklist.md
├── public/
│   ├── favicon.svg
│   ├── cv/                  # approved final public PDF only
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── projects/        # reviewed and optimized images
│   ├── components/
│   │   ├── layout/          # Header, Nav, Footer, ThemeToggle
│   │   ├── ui/              # ButtonLink, ProjectCard, SectionHeading
│   │   └── sections/        # Hero, FeaturedWork, ExperienceSummary
│   ├── content/
│   │   └── projects/        # five Markdown/MDX entries
│   ├── data/
│   │   ├── profile.ts
│   │   ├── experience.ts
│   │   └── skills.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ProjectLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── projects/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── 404.astro
│   ├── styles/
│   │   └── global.css
│   └── content.config.ts
├── tests/
│   ├── unit/
│   └── e2e/
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── package-lock.json
├── AGENTS.md
└── README.md
```

### Core rendering decisions

- `output: 'static'` (or Astro default static behavior, verified on installed version). Avoid server adapters.
- Astro pages and layouts are server-rendered **at build time** into HTML. No React/Svelte/Vue unless a genuine requirement is separately approved.
- Use semantic HTML; small, isolated JavaScript only for theme and accessible menu behavior.
- Use Astro asset image optimization where supported and suitable; avoid expensive oversized image dependencies.
- Prefer prerendered `404.html`; verify generated output name and Pages fallback behavior.
- Centralize URLs in helpers to avoid broken base paths; do not hardcode leading `/` for internal navigation/assets when project is deployed under subpath.

### GitHub Pages base path contract

For a project Pages deployment (without custom domain):

- `site: 'https://ardhankurniawan.github.io'`
- `base: '/ardhan-portfolio'`
- Absolute internal URLs should be generated in accordance with `import.meta.env.BASE_URL`, `Astro.site`, and the actual Astro version's URL semantics. Use a single tested helper for joining a base path; avoid double prefixes/trailing-slash drift.
- `canonical` should resolve to the full production path. Open Graph, RSS (if any), sitemap, CSS, fonts, images, downloads, and project links must include the correct path where applicable.
- If custom domain is adopted later, update `site`/`base` as a deliberate separate task, not by blindly replacing all URLs.
- Test built output with a base-aware local preview or a real staging/production Pages deployment. Do **not** rely solely on root-path dev server behavior.

---

## 5. Version control and workflow

### Branches

- `main`: production-ready; GitHub Pages deploy workflow triggered on `main` only.
- `testing`: integration branch, PR target for each task; **not** a publicly advertised production site.
- `feature/task-XX-short-name`: task development branches from latest `testing`.
- `fix/...`, `docs/...`: use as required, with same checks.
- Never force push to protected branches; configure branch protection where possible and review the repository's available GitHub feature plan.
- A promotion from `testing` to `main` requires user authorization, green required checks, and release readiness.

### Task execution SOP (mandatory)

1. Review `AGENTS.md`, applicable repository instructions, current task, existing diff, branch state, and GitHub Actions configuration. Check upstream Astro/Tailwind documentation when version-dependent.
2. Create a task branch from current `testing`; confirm worktree cleanliness and upstream before edits.
3. Implement only the requested task. Avoid opportunistic unrelated refactors or feature expansion.
4. Add the smallest useful automated test coverage for logic/interaction actually changed. For purely static text changes, use build/typecheck/link/content validation; don't create theatrical tests.
5. Run local checks matching the **current** CI workflow. Prefer RTK-supported equivalents for shell commands where appropriate; never assume RTK supports every subcommand, and use normal commands when required by tooling.
6. Inspect the final diff, generated output, dependency changes, and security/privacy exposure; do a responsive/visual review when UI changed.
7. Commit with a scoped message, push task branch if authorized, open PR to `testing`, review CI artifacts, and merge only when user permits.
8. Update plan checklist/progress and evidence links. No repeated full-suite testing without a relevant change; no ungrounded guarantee CI will pass.
9. Promote verified task slices to `main` only after MVP is deployable, unless user explicitly approves a preview/live milestone earlier.

### CI baseline

Choose the installed tools/versions that work with the current Astro version; pin Node to a supported active LTS major and record it in `.nvmrc` or `package.json#engines`. Do not guess a Node version before checking installed Astro requirements.

Recommended npm scripts (names contractual; implementations may vary):

- `npm run check` → `astro check` (Astro language tools/types and templates)
- `npm run lint` → ESLint (Astro/TypeScript support configured correctly)
- `npm run format:check` → Prettier check
- `npm run test:unit` → Vitest, where relevant
- `npm run test:e2e` → Playwright focused smoke flows when introduced; Chromium is sufficient for initial gate
- `npm run build` → Astro static build
- `npm run verify` → aggregate deterministic local checks (exclude duplicate work if CI already invokes substeps)

`ci.yml` runs on PRs to `testing`/`main` and direct pushes to protected branches as applicable: checkout; Node setup/cache; `npm ci`; checks; tests with only required browser installation; build; optionally internal link and secret scan. Use least-privilege workflow permissions. `deploy.yml` runs on `main` (plus optional manual dispatch with safeguards) and uses GitHub Pages Actions (`actions/configure-pages`, `withastro/action`, `actions/deploy-pages` with versions verified from current official docs). Permissions restricted to what Pages deployment requires (`contents: read`, `pages: write`, `id-token: write` for deploy job); deployment serialized with concurrency where appropriate.

### Testing portfolio minimum

- Unit test: base-path join helper, project sorting/schema or theme preference logic where isolated and testable.
- Integration/content test: exactly five published projects render distinct slugs, mandatory metadata exists, no broken local image assets, and no duplicate routes.
- E2E smoke: Home→Projects→Case Study→Contact; menu on narrow viewport; light/dark/system theme behavior and persistence; keyboard focus and 404; meaningful external links.
- Manual visual QA: representative desktop + mobile, both themes, responsive breakpoints, reduced motion, content overflow. Compare against Figma without rigid pixel-by-pixel snapshot fragility.
- Avoid running full E2E on every trivial copy-only change when the workflow clearly defines selective checks. CI remains the authoritative final gate.

---

## 6. Detailed 12-task implementation backlog

### TASK 01 — Repository & Astro Foundation

**Priority:** P0 | **Dependency:** none | **Result:** repository with runnable clean static skeleton.

**Implementation:**
- Create public `ardhan-portfolio` repo and branch strategy once user authorizes; initialize modern Astro + strict TypeScript, npm and lockfile.
- Install Tailwind 4 using current `@tailwindcss/vite` approach. Set consistent formatting/linting, supported Node, `.gitignore`, `AGENTS.md`, and minimal README.
- Configure `site`, `base`, `trailingSlash` policy, static output, and test the GitHub Pages base-path design early. Add placeholder Home only; do not develop final sections.
- Add `docs/implementation-plan.md` from this approved plan and progress tracking.

**Acceptance criteria:** clean checkout `npm ci`, dev server, `npm run check`, `npm run build` work; baseline generated assets resolve under `/ardhan-portfolio/`; no deprecated Tailwind 3 integration; no unrelated dependencies. **Output:** PR to `testing` and evidence of commands run.

**Not in task:** public production deployment, complete home UI, entire test matrix.

### TASK 02 — Visual Tokens & Theme Engine

**Priority:** P0 | **Dependency:** 01 | **Result:** consistent light/dark/system foundations.

**Implementation:** semantic CSS variables, Tailwind color/font/radius mapping, chosen font loading, theme toggle UI state and persistence. Graceful first load if storage blocked; system preference must track OS changes when selected. Avoid early-paint flicker; respect reduced motion.

**Acceptance criteria:** all three modes work; explicit choice persists across reload/routes; no theme crash with storage disabled; contrast validated for important text/buttons; checks pass. **Evidence:** representative light/dark screenshots or browser verification.

### TASK 03 — Shared Layout & Responsive Navigation

**Priority:** P0 | **Dependency:** 02 | **Result:** shared structure used on every route.

**Implementation:** `BaseLayout`, header/nav, mobile menu, theme control, footer, skip link, semantic landmarks, accessible focus style, reusable links/button component and URL helper. Use approved Home visual language. Test base paths for internal links.

**Acceptance criteria:** desktop+mobile navigation works with keyboard; Escape/expanded state on mobile; no horizontal overflow at 320px; all routes share layout and proper link base; no fake links; 404 fallback can use same shell. **Evidence:** focused E2E navigation smoke if introduced.

### TASK 04 — Homepage

**Priority:** P0 | **Dependency:** 03 | **Result:** compelling verified professional landing page.

**Implementation:** hero with real headline; short summary; experience preview; 3 selected cards linking to details; links for remaining two; CV and contact CTAs conditioned on real assets; safe professional wording. Implement responsive layout against approved desktop/mobile Figma. Remove or get explicit confirmation for “open to opportunities” badge; no misleading career status.

**Acceptance criteria:** Home complete at 320px/390px/1440px in both themes; headline truthful; all buttons functional; content not blocked by missing CV; no invented years/figures. **Evidence:** screenshots and passing quality checks.

### TASK 05 — About, Skills & Experience

**Priority:** P1 | **Dependency:** 04 | **Result:** accurate expanded career story.

**Implementation:** `/about/`, validated professional experience, schooling and current degree status, skill categories, credentials as verifiable. Reuse typed local data and existing components. Show rebrand timeline consistently; avoid falsely counting internships as full-time work.

**Acceptance criteria:** About content reconciles with approved CV and public-safe evidence; no duplicate employer inflation; no unsupported certification validity claim; responsive in both themes; internal navigation works.

### TASK 06 — Typed Project Content & Asset Audit

**Priority:** P0 | **Dependency:** 03 | **Result:** data contract for exactly five projects.

**Implementation:** create `src/content.config.ts` with `defineCollection`, `glob()` and Zod; five Markdown entries; reviewed screenshots and source links; slug stability; explicit order; safe asset paths. Record provenance and unresolved content in `docs/content-audit.md`. Project screenshots must be from verified owned/usable public sources; don't scrape proprietary material.

**Acceptance criteria:** build validates all entries; five unique slugs; no fabricated features/metrics, working GitHub URLs, optional demos only when verified; no secret content; all images have alt text.

### TASK 07 — Projects Directory

**Priority:** P1 | **Dependency:** 06 | **Result:** browsable five-project index.

**Implementation:** `/projects/`, reusable `ProjectCard`, mobile/desktop grid, categories/tech tags, links to detail. No client-side filter/search unless a concrete use case justifies its complexity.

**Acceptance criteria:** five projects in approved order; cards fully usable via keyboard and pointer; long titles wrap; no overflow at 320px; good light/dark contrast; metadata present.

### TASK 08 — Project Detail Template & Five Case Studies

**Priority:** P0 | **Dependencies:** 06, 07 | **Result:** five distinct prerendered case studies.

**Implementation:** `[slug].astro` with static paths and `ProjectLayout`; sections overview, problem, approach, verified personal contribution, implementation, evidence, lessons learned, source and demo links when real. Use Courier Route Planner Figma as **layout reference only**, not text source for the other four projects. Review every project's repository and documentation before substantive claims.

**Acceptance criteria:** all five URLs build, each shows its corresponding unique content; 404 for unknown slug as supported by static hosting; proper canonical metadata; links safe; no duplicated Courier Route Planner copy on other projects; no fake demo or unsupported performance claim.

### TASK 09 — Contact & Approved CV Asset

**Priority:** P1 | **Dependencies:** 03, 05 | **Result:** simple reliable ways to reach Ardhan.

**Implementation:** `/contact/` with `mailto:ardhnkur@gmail.com`, LinkedIn, GitHub. Add approved Master CV PDF to a stable `/cv/` path only if the exact approved artifact is available and authorized for public distribution. Confirm whether public telephone display is desired; default omit from website. Use accessible, breakable display of long URLs.

**Acceptance criteria:** actual links valid; mailto correct; CV downloads and opens with readable/selectable text if enabled; no dead download CTA; no form/spam/storage; privacy review complete.

### TASK 10 — SEO, A11y & Performance Pass

**Priority:** P0 | **Dependencies:** 04–09 | **Result:** search-friendly and accessible site.

**Implementation:** title/description per page; canonical with project base; Open Graph metadata (owned image only), `robots.txt`, sitemap integration for static routes, favicon, semantic heading hierarchy, image sizes and alt, focus and contrast, mobile menu semantics, reduced motion, lazy-loading of non-critical imagery, preload only critical assets. Review security headers possible within Pages constraints rather than pretending server-level control.

**Acceptance criteria:** correct canonical and sitemap for deployed base; no `noindex` mistake, no broken assets; Lighthouse thresholds on representative pages or documented exceptions; keyboard-only walkthrough; no avoidable CLS; no heavy client JS.

### TASK 11 — CI, Automated Tests & Production Candidate

**Priority:** P0 | **Dependencies:** 01–10 | **Result:** reliably verifiable release candidate.

**Implementation:** complete CI scripts and workflows; unit tests for base paths/typed content where useful; targeted Playwright E2E; secret/dependency audit appropriate to npm project; build artifact validation. Use native GitHub workflow with least privileges; avoid redundant checks. Run full final local equivalent **once after last relevant change** and inspect PR CI. Document checks/results rather than asserting unexecuted tests passed.

**Acceptance criteria:** clean clone succeeds with locked dependencies; all required CI checks green; desktop/mobile smoke in both themes; public routes and assets validated; no known secrets or broken links. Record exact commit SHA and test evidence.

### TASK 12 — Production Release, Documentation & Sync

**Priority:** P0 | **Dependency:** 11 | **Result:** accessible public portfolio.

**Implementation:** with user approval, PR/merge `testing` → `main`; GitHub Pages source GitHub Actions; deploy verified static build. Verify `https://ardhankurniawan.github.io/ardhan-portfolio/` with real browser/HTTP: home, about, projects, every case study, contact, CV (if included), 404, theme, resources, canonical and sitemap. Update README with stack, setup, development commands, architecture, branch rules, deployment docs, and license decisions. Then, **after** production verification and user authorization, add site link to GitHub profile, LinkedIn, and CV if appropriate.

**Acceptance criteria:** production URL works and no path breaks; Pages workflow successful; correct pages/assets HTTPS; release checklist completed; update work progress with production commit/version. **Do not mark release complete based only on a green build.**

---

## 7. Cross-task dependency and delivery matrix

| Task | Depends on | Minimum acceptance evidence | Merge target |
|---|---|---|---|
| 01 | — | Clean install/check/build, base path | `testing` |
| 02 | 01 | 3-mode theme + persistence | `testing` |
| 03 | 02 | Keyboard/mobile navigation + responsive shell | `testing` |
| 04 | 03 | Home screenshots both themes + links | `testing` |
| 05 | 04 | CV reconciliation + About browser review | `testing` |
| 06 | 03 | Five valid content entries + provenance audit | `testing` |
| 07 | 06 | Five usable project cards | `testing` |
| 08 | 06, 07 | Five distinct detail routes + evidence | `testing` |
| 09 | 03, 05 | Contact/CV public link validation | `testing` |
| 10 | 04–09 | SEO/a11y/performance report | `testing` |
| 11 | 01–10 | CI + clean-clone release candidate | `testing` |
| 12 | 11 | Pages smoke test + production verification | `main` |

**Preferred execution order:** 01→02→03→04→05→06→07→08→09→10→11→12. Although some tasks are technically parallel, execute sequentially for simpler review and smaller context. Prefer completing one task and closing its PR/card before starting another.

### Task status checklist

- [x] 01 — Repository & Astro Foundation
- [ ] 02 — Visual Tokens & Theme Engine
- [ ] 03 — Shared Layout & Responsive Navigation
- [ ] 04 — Homepage
- [ ] 05 — About, Skills & Experience
- [ ] 06 — Typed Project Content & Asset Audit
- [ ] 07 — Projects Directory
- [ ] 08 — Project Detail Template & Five Case Studies
- [ ] 09 — Contact & Approved CV Asset
- [ ] 10 — SEO, A11y & Performance Pass
- [ ] 11 — CI, Automated Tests & Production Candidate
- [ ] 12 — Production Release, Documentation & Sync

**Progress convention:** a checked task means requirements met, verifiable evidence saved, PR merged into intended branch, no blocking known regressions. Never check based solely on an agent summary or claimed execution.

---

## 8. Basecamp tracking template

**Card title:** Personal Portfolio Website — MVP 2027  
**Description:** Build an Astro static portfolio based on the approved Figma, with dark/light/system mode, five verified project case studies, and deployment to GitHub Pages. Use sequential incremental delivery and task-specific quality evidence.  
**Figma:** https://www.figma.com/design/QuTsnoMDrZJQyYQa7YSTxF/Ardhan-Portfolio-2027-%E2%80%94-UI-UX-MVP  
**Repository:** pending Task 01  
**Production URL:** pending Task 12

Suggested Basecamp subtasks correspond **exactly** to Tasks 01–12 from Section 7. In each completed subtask, leave a compact note: branch, PR, commit SHA, what changed, local/CI results, screenshots if UI changed, and deployment state. Avoid excessive subtasks per tiny file or command.

---

## 9. Risks, blockers, and mitigation

| Risk | Mitigation |
|---|---|
| Static Figma mockups have untested text/spacing | Real-browser responsive QA; do not assume pixel-perfect frames are automatically accessible |
| GitHub Pages subpath breaks links/assets | Add base-path helper and tests early; test generated routes with production path |
| Content inaccuracies / employer confidentiality | Verify CV and project repos; redact internal assets; do not invent metrics or authorship |
| CV PDF unavailable or different revision | Explicit asset gate; do not ship dead link; require approved final PDF |
| GitHub Actions misconfigured or too slow | Use current official Actions syntax; avoid duplicate test runs; constrain browser setup to necessary checks |
| Scope creep (blog/CMS/animations) | MVP out-of-scope contract; create a separate post-MVP issue rather than quietly expanding scope |
| Overclaiming availability or seniority | Review public wording and status with user; prefer verified “Web Developer / Backend Developer” |
| Static project titles/URLs fail on narrow screens | Test 320px+; use word wrapping and semantic links |
| Only main deploys, testing isn't production preview | Document difference; if preview deployment needed, plan a separate, explicitly authorized preview workflow |
| Overexposed CV contact information | Public-copy privacy audit; default omit phone from site unless expressly approved |

---

## 10. Launch verification checklist

### Source and content

- [ ] Five projects match approved repository URLs and have differentiated case studies.
- [ ] Experience timeline and all professional claims agree with approved CV and source evidence.
- [ ] Contact email verified; CV asset approved; no private data or tokens included.
- [ ] Every link has a real destination; no placeholder anchors, fake live demos, or dead CTA.

### UI/UX

- [ ] Home/About/Projects/Detail/Contact/404 visually reviewed on 390px and 1440px in both themes.
- [ ] 320px small-screen and 768/1024 intermediate layout checked.
- [ ] Keyboard operation, focus management, screen reader landmarks and headings checked.
- [ ] Dark/light/system theme persistence, OS preference, and reduced-motion checked.
- [ ] Text never clips/overflows cards; footer stays in document flow.

### Engineering

- [ ] `npm ci`, typecheck, lint, format check, relevant tests, and static build pass from clean checkout.
- [ ] Content schema validates five entries; distinct slugs and canonical URLs.
- [ ] Secrets/dependency audit has no launch-blocking findings.
- [ ] GitHub Pages deploy workflow restricted to authorized `main` release.

### Live verification

- [ ] Production URL and all 10 pages accessible as appropriate (including static 404 handling).
- [ ] No 404 for CSS, JS, fonts, thumbnails, images, sitemap, robots, favicon, CV.
- [ ] Canonical and Open Graph URLs valid under `/ardhan-portfolio/`.
- [ ] Lighthouse representative page results recorded and reviewed.
- [ ] GitHub profile/LinkedIn/CV links updated **after** site is verified live, if approved.

---

## 11. Deferred post-MVP backlog (not part of the 12 tasks)

- Improve individual source projects selectively, starting with Courier Route Planner and Burjo Tama **after** reviewing actual repository state and expected value.
- Add project screenshots, demo videos, technical diagrams, and measurable verified results where authorized.
- Consider optional custom domain, enhanced social sharing, contact form, or blog only if there is demonstrated need.
- Consider additional E2E browser coverage only after observed regressions justify maintenance cost.
- Add more projects only after quality review; don't dilute the five curated case studies.

---

## 12. Official technical references (checked during planning)

1. Astro — Deploy to GitHub Pages: https://docs.astro.build/en/guides/deploy/github/
2. Astro — Styling/Tailwind integration: https://docs.astro.build/en/guides/styling/
3. Astro — Content Collections: https://docs.astro.build/en/guides/content-collections/
4. Astro — Testing: https://docs.astro.build/en/guides/testing/

Before starting Task 01, recheck Node compatibility, Astro and Tailwind versions, and specific action tags. Documentation is version-sensitive; this plan deliberately avoids pinning unverified package/action versions.

---

## 13. Next action

**Task 01 — Repository & Astro Foundation.** At that time, use a single scoped agent instruction. Before any repository creation or push, read relevant environment/repository rules, confirm where the new repo is to be created, and obtain user approval for mutating remote actions. Produce a compact task report with changed files, checks run, branch/PR, and status. Do not begin Task 02 in the same execution without approval.

**No implementation or GitHub repository action is implied by this document.**
