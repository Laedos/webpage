# SB Dev Works — webpage

Personal developer landing page for the `laedos`/SB Dev Works portfolio: a hero with the logo
printed in glyphs, the apps generated from data, an About and a contact section. Plain HTML/CSS/JS — no build step,
no package manager, no framework, no backend.

Shared engineering conventions (principles, workflow, comments, communication style) live in the
root [`CLAUDE.md`](../CLAUDE.md) — apply them at a scale that fits a static, buildless site (most
of the backend/frontend/testing sections there don't apply here; see below for what does).

## Structure

See [README.md](README.md)'s "Structure" section — it's accurate and this file doesn't repeat it.
In short: `tools/render-projects.mjs` writes the Live apps from `projects.js` into `index.html` as
static rows; `apps/<slug>.html` is one static detail page per project, hand-written (not
generated). `pl/` is the Polish version: the homepage and the pages a visitor can reach from it.

## Conventions

- No build step and no dependencies are the point — don't introduce a bundler, framework, or
  package.json for this project. If it ever needs one, that's a bigger decision than an
  incidental refactor. The one exception is `tools/render-projects.mjs` (plain Node, no
  dependencies, run by hand), so crawlers that don't run JavaScript still see the apps.
- `projects.js` is the single source of truth for the homepage project grid. Never hand-edit the
  rows between the `projects:start`/`projects:end` markers in `index.html` and `pl/index.html`; edit `PROJECTS`, then
  run `node tools/render-projects.mjs`. The Jenkins job runs it with `--check` and fails while the
  rows are stale. The homepage description (`<meta name="description">` and `og:description`) also
  names the Live apps; update it when that list changes.
- Every entry in `PROJECTS` needs a matching `apps/<slug>.html` (the card links to
  `apps/${slug}.html` unconditionally) — adding one without the other leaves a dead link.
- **Polish version (`pl/`):** `pl/index.html` and `pl/apps/<slug>.html` mirror the English pages of
  every Live app and of Mapowieść (linked from the audio guides page). A change to one of those pages is made in both languages in the
  same commit. Pages of unreleased apps stay English only, with no language link; releasing an app
  means writing its Polish page and the `pl.blurb` in `projects.js` (the render tool fails without it).
  Each indexable pair links to the other with `hreflang` (`en`, `pl`, `x-default` = English) and both are in the sitemap.
  Status labels: `Działa`, `W budowie`. Copy follows the polish-blog-post skill, first person singular,
  worded so it doesn't give the owner a grammatical gender ("programuję", not a past-tense form).
- The Pages workflow publishes only the files its "Stage the site files" step copies. A new root file that
  visitors need goes into that `cp` line. Actions are pinned to commit hashes.
- SEO work follows `docs/SEO-PLAN.md`; keep its status line current.
- `sitemap.xml` lists the homepage and every indexable `apps/<slug>.html` by its canonical URL,
  each with a `lastmod` of the day its content last changed (not a restyle). Adding, renaming,
  removing or rewriting a page updates it too.
- `404.html` is served by GitHub Pages for any missing path, at any depth, so it uses root-absolute
  links (`/styles.css`). `favicon.ico` and `apple-touch-icon.png` sit in the root.
- The font (Martian Mono, OFL) is self-hosted in `assets/fonts/` with `@font-face` in `tokens.css`;
  every page preloads the latin file. No Google Fonts requests.
- Links back to the homepage use `../` (or `../#section`), never `../index.html`: Google indexes
  `/index.html` as a duplicate of `/` and reports it in Search Console.
- `apps/*.html` pages are static copies of each other's structure (a hero of status, title, tagline,
  tags and action beside the screenshot gallery, then overview, features, "Built with" and the
  homepage footer) — when changing that structure, update the existing pages too so they
  stay consistent, don't let them drift into different layouts.
- **Homepage visibility follows status:** `Live` apps get a full row with a screenshot and a link,
  in `projects.js` order (CzymTaniej second, audio guides third, Arcade last); every other status shows nothing. Every app that is not `Live` keeps its `apps/<slug>.html` with `<meta name="robots" content="noindex">`
  and is left out of `sitemap.xml`. Releasing an app means removing that tag and adding it back.
- The design is a Hallmark redesign (Terminal theme, 2026-11-19): every colour and font goes
  through `tokens.css`; never a literal colour or `font-family` in `styles.css`. The run records sit
  in the git-ignored `.hallmark/`.
- `styles.css`, `script.js`, `logo-glyphs.js` and `logo-art.js` are linked with a `?v=<date>` query (and `styles.css` imports `tokens.css`/`base.css` with the same one) because GitHub
  Pages lets browsers cache them for 10 minutes. Changing one of them bumps that date everywhere
  it's linked (both homepages, `404.html` and every page in `apps/` and `pl/apps/`), or visitors see the old version.
- `styles.css` is shared by every page (homepage + all `apps/*.html`) — a class added for one page
  is available everywhere; check other pages aren't affected before renaming/removing a class.
- Keep the project entries in `projects.js` in sync with what actually exists under `C:\Dev` —
  this file is the one place across all these sibling repos that lists them together.

## Workflow

Small enough that the root `CLAUDE.md`'s multi-step ritual is overkill for most changes here (a
copy tweak, a new project card). For anything bigger — restructuring `apps/`, changing how the
grid renders — still read the existing pattern first and follow it rather than inventing a new one.

No automated tests exist and none are planned (static content, nothing to unit-test) — see
[QA.md](QA.md) for the manual pre-publish checklist instead.

## Content conventions

- **Voice:** first person singular. It's one developer's portfolio ("I build…"), never "we".
- **Status:** exactly one of four labels, identical on the card and the detail page: `Live`
  (running, with a link; where sign-up is closed, as in Zium, the page says so and how to get a look), `Built, not yet released`, `MVP ready` (a working MVP, development paused),
  or `In development` (being built right now). Each has its own pill colour
  (`.status-pill.live` / `.built` / `.mvp` / `.dev`).
- **Copy:** lead with what the product does for people; engineering detail belongs in "Built with"
  and the About section. Features are 6–8 short bullets, written for a user.
- **Tags:** at most four, the same list and order on the card and the detail page. Use the full
  names: `Jetpack Compose`, not `Compose`; `PostgreSQL`, not `Postgres`.
- **"Built with"** is a `<dl class="built-with">` with one row per part (Android app, Web app,
  Mobile app, Desktop app, Server or Sync server, Architecture), and names every part the
  features rely on. A sync feature means the sync server is listed.
- **The hero gallery** takes one modifier: `gallery-phones` (four phone shots in a row, or two),
  `gallery-lead` (the first shot large, the rest as cropped thumbnails; with three shots the two
  stack beside it) or `gallery-pair` (one desktop shot beside one phone shot). Its first image
  carries `fetchpriority="high"` instead of `loading="lazy"`.
- **Screenshots** live full size in `assets/shots/<slug>-N.png` (or `.jpg`), which the gallery links to.
  Pages show the reduced copies in `assets/shots/small/<slug>-N.webp`: 1440 px wide for a landscape first
  shot, 640 px for the rest. A new or changed shot needs both. The first one is also the card thumbnail
  and the page's `og:image` (Mój Dzionek's is `mojdzionek-site.png`, since its shots are all phones).
  Every image has real alt text.
- **No GitHub link.** The repos are private, so the profile shows almost nothing.
