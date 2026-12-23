# Webcannon Template — Agent Instructions

## Repository Overview

Webcannon template is a generic website starter derived from the Liberland marketplace
frontend stack: Next.js pages router (TypeScript strict), Ant Design v5 + SCSS modules,
a client-only React Router v7 SPA behind an SEO/agent-friendly SSR shell, and Cypress
component tests. Package manager is `yarn`. New sites are built as `rel/<site>` branches
of this template.

**Cypress and all builds/tests run on the Contabo deployment box, never on the orchestration machine.**

## Commands

- `yarn` for package management; `yarn dev` dev server, `yarn build` production build, `yarn start` built app.
- `yarn lint` / `yarn lint:fix` run ESLint; `yarn format` runs Prettier.
- `yarn typecheck` runs both TS projects (`tsc --noEmit` and `tsc -p tsconfig.ct.json --noEmit`). Always check both before claiming completion.
- When the user says "tests", they mean Cypress component tests, not Jest.
- The only allowed way to run Cypress is through `yarn cypress:run`, which uses the repo lock wrapper (`scripts/run-cypress-single.sh`). Never invoke `cypress run` directly.
- To verify Cypress tests, actually run them instead of only typechecking or inspecting files. Prefer the smallest relevant targeted spec (`yarn test:ct:<name>`) over broad reruns.
- Every Cypress `describe()` lives in its own file with matching headed/unheaded scripts.
- Never start a new Cypress run until the previous one is fully stopped (the lock enforces this).
- Never use `cy.wait(number)` in specs. Use visible-state assertions, alias waits, or explicit network events.
- After any Cypress run that produces screenshots, inspect the screenshots yourself before claiming success.
- If a single spec run exceeds 5 minutes, stop it and diagnose instead of waiting longer.

## Architecture

- `src/pages/` — thin Next pages. `index.tsx` builds metadata in `getServerSideProps` and renders `<AppHead/>` + `<PublicContent/>` + `<Dynamic/>`. A catch-all rewrite serves this page for every in-app path.
- `src/Dynamic.tsx` — the client-only boundary: `dynamic(() => import("./Main"), { ssr: false })`. All interactivity streams after hydration; the server ships only the SEO shell and readable text.
- `src/Main.tsx` — React Router v7 declarative routes from `src/routes.ts`, each route wrapped in `suspense()` (RouteErrorBoundary + Suspense skeleton). Route components are lazy defaults.
- `src/AppHead.tsx` — single `<Head>` component: title/description/canonical/robots/OG/Twitter/JSON-LD plus agent discovery links (`AGENT_DISCOVERY_LINKS`, `AI_DISCOVERY_GUIDES` from `src/constants.ts`).
- `src/components/PublicContent.tsx` — SSR-visible plain text for crawlers/AI readers.
- AI discovery surfaces: rewrites in `next.config.js` map `/LLM.txt` → `/api/guide` (serves `public/LLM.md`), `/robots.txt` + `/openapi.json` + `/.well-known/:path*` → `/api/agent-discovery/[...path].ts`; `src/pages/sitemap.xml.ts` emits the sitemap.
- Styling: Ant Design controls most UI; SCSS modules per component. No CSS frameworks.

## Component philosophy (standing rules, not suggestions)

These apply to every future `rel/*` site branch by default.

- Build PROPER components by default: one purpose per component. One component per file by default; related components live together in a CamelCase folder. If a component grows past ~300 lines or starts coordinating multiple concerns, split it into a family.
- Route files stay thin entry points wiring pieces together. Actual UI lives in separate components. Shared literals go to `constants.ts`, stateless helpers to `utils.ts`, shared non-component types to `types.ts`.
- Use Ant Design components over native HTML tags whenever an equivalent exists. For small layout wrappers prefer Ant `Flex`/`Space` over custom wrapper divs and CSS spacing shims. `Skeleton` for page-level loading, `Spin` for localized/action loading. Never bare `<img>` — Ant `Image` with `preview={false}` or `Avatar`.
- SCSS modules for styling, never inline `style={{ ... }}` props unless a one-off runtime value genuinely cannot be expressed otherwise.
- Component syntax: `export const X: React.FunctionComponent<XProps> = (props) => {}`. Never the `function` keyword. Import React with `import * as React from "react";` in component files.
- Never destructure props. Accept a single `props` parameter and read `props.foo`. Do not mirror props into useless local constants.
- Avoid components with more than 2 hooks; if a third is needed, split the behavior. Prefer atomic `useState` types (`string`, `number`, `boolean`) over object state.
- Never use `useEffect` defensively — no mirroring props/data into local state just to "sync". Derive values directly or update state at the event source.
- No `React.useCallback` unless absolutely necessary for correctness or a demonstrated performance need. Stable handlers are not a default requirement.
- Never use remount keys to reset forms or child state; use the library's setter API.
- Trust parent contracts: no duplicated invariant checks or impossible-state guards in children when the flow already prevents the state.
- Prefer existing utility hooks (e.g. `usehooks-ts`) over hand-rolled timer/effect plumbing. Extract shared helpers to a single utility instead of duplicating.
- Only do what was asked. No speculative abstractions, feature flags, config toggles, dead-branch modifier classes, compat shims, or backward-compat fallbacks without a concrete verified need.
- If a component has three conditional branches, use `switch` instead of a triple `if`; bulky branching means split the component.

## Media generation (hero/background images)

Generation is expensive. Never generate at final resolution blindly:
- Generate the small mobile-size version first (or a very short cyclical animation), and get it approved/validated at that size.
- Only then upscale through the ladder: mobile → tablet → laptop → full HD → QHD, reusing the same source asset for each step.
- Same rule for video: short low-res proof pass before any full-resolution render.

Serving the ladder — use real HTML5 responsive-image elements, never one giant <img>:
- Breakpoint selection: `<picture>` with ordered `<source media="(min-width: 640px)" srcset="...">`
  entries (tablet → laptop → FHD → QHD widths), final `<img src="mobile.webp" width height alt loading="lazy" decoding="async">` as fallback.
- Same-aspect variants only: `srcset="img-640.webp 640w, img-1024.webp 1024w, img-1920.webp 1920w, img-2560.webp 2560w"`
  plus a matching `sizes` attribute on `<img>`; browser picks by viewport/DPR.
- Always set explicit `width`/`height` (no layout shift), `alt`, and `loading="lazy"` below the fold;
  hero image gets `fetchpriority="high"` and NO lazy loading.
- WebP/AVIF first with appropriate fallbacks inside `<picture>`.

## ANTI-TELLS (AI-generated-site clichés)

Standing design rules for every site branch. Imperative, paired don't/do:

1. No gradient wallpaper. One accent gradient max per site; flat solid backgrounds elsewhere.
2. No emoji-as-icons (🚀✨🎯 in rounded squares). Use one real icon set (AntD icons) consistently.
3. No identical three-card feature rows as the default layout. Vary rhythm: asymmetric grids, mixed card sizes, whitespace hierarchy.
4. No "Welcome to the future of X" / "Seamlessly streamline"-class filler copy. Write concrete sentences naming the actual product, price, person, place.
5. No fake social proof: no invented testimonials, no round-number stats (10,000+, 99.9%). Only real numbers or none.
6. No five-links-to-the-same-page nav. Every link goes somewhere distinct; dedupe destinations.
7. No em-dashes with spaces ( — ). Use commas, colons, periods, or plain hyphens.
8. No neon-on-dark-blue-with-80%-opacity-white text. Body text: high-contrast, min 16px, readable at every breakpoint without shrinking to fit.
9. No uniform fade-in-everything animations. Pick ONE signature motion, apply it sparingly; everything else static.
10. No pill buttons with glow shadows + border-radius 9999px as the only button style. Define a real button hierarchy (primary/secondary/text).
11. No footer full of "#" dead links including Careers. Every footer link resolves or is cut.
12. No dark-mode toggle that just inverts grays. Ship one tuned palette, or ship none.
13. No generic FAQ accordion ("Can I cancel anytime?"). FAQ only if there are real questions to answer.
14. No Inter-by-default when the brand wants character: pick a deliberate pairing.
15. Perfectly responsive + forgettable = failure. Each page needs one opinionated choice (weird pairing, asymmetric hero, real photography with genuine shadows).
16. No border-radius by default. Actively remove rounded corners from cards, buttons, images unless there is a very specific reason the radius must exist (e.g. the photo itself demands softness and it is justified in a code comment). Sharp or single-digit radii only.
17. Links are not AntD-default blue. Style links as text color + underline so they read in BOTH light and dark mode; never let them be unreadable on dark. Handle every state: `:hover`, `:focus-visible`, `:active`, `:visited` (visited subtly distinguished, never neon).
18. No `<table>` unless truly tabular data that cannot live any other way (they overflow on mobile). Prefer AntD display components used creatively: Descriptions, Timeline, Steps, Statistic, List with custom render. If a table survives, make it horizontally scrollable with min-widths.
19. Decorative imagery obeys the hero rule: no random leaf/plant icon stickers scattered on sections. One photographic/image treatment per site theme, placed deliberately.
20. Page content animates: paragraphs/sections get a restrained entrance motion (small translate/fade on scroll-into-view, ~300ms, once). The "no animation" directive means the HERO stays static, not the whole page. Respect `prefers-reduced-motion`.

## Content hygiene

- One paragraph covers one unique topic, always. Sweep every branch for duplicated/near-duplicated paragraphs (facts repeated across sections) and deduplicate to a single canonical paragraph before deploy.
- No content wall under the footer. The pre-hydration/AI fallback (`.public-content` class) is NOT a second copy of the page: contact line plus at most one short paragraph there, full machine-readable detail lives in llms.txt / LLM.txt / JSON-LD. Hide the fallback block via a `js-ready` body class once hydration completes so sighted users never see it.
- Favicon/app icons are site-specific: generate or author them for THIS site (theme-motif SVG preferred). Never inherit another project's icon (nswap-era leftovers etc.) just because the template shipped one.
- Every site branch MUST ship its own social preview image at `public/preview-image.png` (1200×630, og:image + twitter:image): the site photo/art with brand palette. Never leave another site's preview in place. Template main keeps NO preview file; AppHead simply omits image tags until one exists. (same spirit as ANTI-TELLS #7): separate clauses with `·`, commas or periods.
- Links are ALWAYS visibly underlined, in both themes and for AntD Typography.Link too (antd strips/omits decoration; force `text-decoration-line: underline` explicitly, do not rely on UA defaults).
- All titles (every h* level) carry zero margin-top; bottom margin stays as the only vertical separator.
- The printed/PDF version IS this website: `@media print` restyles the live DOM (hero shrinks, chrome like toggles/buttons hides, palette forced light, dark-mode variables overridden). Never build a separate parallel info-dump tree just for print; PublicContent is a pre-hydration/crawler fallback only and stays hidden in print once the app carries the content.
- Print pagination never splits content mid-thought: paragraphs, list items, timeline entries and similar blocks get `break-inside: avoid`; headings use `break-after: avoid`. No halved paragraphs across pages, ever.
- Print/PDF hides ALL images by default (org logos, portraits, icon marks, decorative banners): `img, svg, picture { display: none }` in the print block, exempting only what the owner explicitly asks to keep.
- Printing always renders the LIGHT palette regardless of the reader's active theme (override CSS variables AND component colors); dark-mode grays are unreadable on paper.
- Entrance/reveal animation is per text line/block, not per section: above-the-fold content reveals immediately line by line (small stagger), remaining sections reveal as they scroll into view. Respect reduced-motion and print (everything visible).
- The header logo+name brand link is exempt from the underline rule: it sits next to the logo and reads as identity, not navigation. Everything else underlines.

## Share buttons

Every detail page (any item with its own URL, e.g. `/articles/:id`) MUST carry a share button. Use the Liberland pattern: `react-web-share` (`RWebShare`, v2.x) wrapping an AntD primary Button — it renders the native Web Share sheet on mobile and a social menu (copy/X/facebook/linkedin/reddit/whatsapp/telegram) on desktop. The repo copy is `src/components/NativeShareButton.tsx`; style it big (`size="large"`, ~44px) and green in both themes via the site accent pair. `web-share` is the polyfill import for browsers without `navigator.share`. Do not hand-roll `navigator.share` + clipboard fallbacks per page; wrap the library.

## Accessibility

- Every page must contain semantic `header`, `main`, and `footer` elements.
- Put navigation inside `nav`, preferably as a `ul`/`li` list. Icon-only controls need accessible names.
- Decorative icons must have `aria-hidden="true"`; meaningful icons need an accessible label.
- Every `picture` must be `aria-hidden="true"` or have equivalent text through its fallback image's `alt`.
- Accessibility upgrades must never change how the website looks.

## Code hygiene

- TypeScript strict. Never add `// @ts-nocheck`. Fix types or split code until it typechecks.
- Never use `==` or `!=`. Use `===`, `!==`, `??`, or explicit null checks.
- Do not use `for...of`; use `map`, `reduce`, `find`, `some`, `every`.
- No `.js`/`.mjs` files for new code; extensionless internal imports without extensions.
- Stateless utilities in `utils.ts`, constants in `constants.ts`, types in `types.ts`.
- Prefer `async`/`await` over `.then(...)` chains. Do not swallow exceptions in `catch` blocks; log with `console.error` when handling locally.
- Keep components under ~300 lines; split into focused pieces rather than piling branches into one file.