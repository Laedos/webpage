# SB Dev Works — Pre-publish QA

Manual checklist to run before pushing to the branch GitHub Pages (or any static host) serves
from. No automated tests exist for this site — see [CLAUDE.md](CLAUDE.md) for why.

**Checked by / date:** _______________

## 1. Content is real, not placeholder

- [ ] `index.html`'s contact section still links `mailto:sbdevworks@proton.me` (the default
      contact address across every project under `C:\Dev`), not a placeholder.
- [ ] No link to the GitHub profile: every project repo except Arcade and this site is private,
      so the profile shows almost nothing (removed 2026-09-18).
- [ ] Every entry in `projects.js` reflects the current state of that project (name, status, blurb,
      tags) and matches its detail page: same status label, same tags in the same order —
      cross-check against the project's own README.

## 2. Every project card works

For each entry in `PROJECTS` (`projects.js`):

- [ ] A `Live` entry has a homepage row with the right name, blurb, and tags; other statuses have none.
- [ ] Its page opens at `apps/<slug>.html` (not a 404) — every `slug` in `projects.js` has a
      matching file in `apps/`.
- [ ] The detail page's title, tagline, overview, features, and "Built with" sections are accurate
      and not copy-pasted leftovers from whichever page it was cloned from.

- [ ] The Polish page says the same as the English one, and the PL/EN link in the header switches between them.

## 3. Visual / cross-page checks

- [ ] Homepage and every `apps/*.html` page share the same header/footer/nav look (via
      `styles.css`) — no page has drifted to a different layout.
- [ ] Logo loads in the header (`assets/logo-64.png`) and the browser tab, and the hero draws it in glyphs.
- [ ] Footer year (`year.js`) shows the current year on every page.
- [ ] Resize to a narrow (mobile-width) viewport — header nav, hero, project grid, and contact
      section all stay readable, no horizontal scroll.

## 4. Local preview before pushing

- [ ] `node tools/render-projects.mjs --check` passes (Jenkins fails otherwise).

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

- [ ] Click through every nav link, every project card, and the hero buttons from the local
      server — no console errors in devtools.

## 5. After publishing

- [ ] Visit the live URL (GitHub Pages / custom domain) and repeat the project-card and
      cross-page checks above — a path or case-sensitivity issue that's invisible on a local
      `file://` or `localhost` preview can still break on the actual host.
