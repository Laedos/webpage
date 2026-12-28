# webpage — Plan

## Status

Static site, no build step, working and green in CI. `projects.js` (the cross-project sync file)
is current as of 2026-12-28: all 13 projects with a site entry under `C:\Dev` are listed (Mój Dzionek, CzymTaniej, Zium, Doorwell, PollDrop, Odomo, ArcheryHelper, HavenEasy, procrast.io, Brown Map, Mapowieść, audio guides, Arcade), and only the Live ones appear on the homepage. The dated notes below are history; they use the names of their day (Tenanza, RotaHub, Handoffly, Dzieńki are now Doorwell, Zium and Mój Dzionek). Updated 2026-08-29: the
PairProgrammer and ShiftLoop entries were replaced by a single RotaHub entry now that both source
apps have been retired (merged into RotaHub, archived on GitHub) — `apps/pairprogrammer.html` and
`apps/shiftloop.html` removed, `apps/rotahub.html` added. Updated 2026-09-02: RotaHub renamed to
Handoffly (the app outgrew "rotation hub" — it's a general dev-team platform now) —
`apps/rotahub.html` renamed to `apps/handoffly.html`, `projects.js` entry updated to match.
Updated 2026-10-19: Handoffly renamed to Zium — `apps/handoffly.html` → `apps/zium.html`,
`assets/shots/handoffly-N.jpg` → `zium-N.jpg`, `projects.js` entry updated.
Updated 2026-09-18: Arcade added (`apps/arcade.html`), the first page with a "Live" status pill
and a "Play now" link, since it really is deployed (play.sbdevworks.com).
Updated 2026-10-02: Dzieńki added (`apps/dzienki.html`, four phone screenshots of the demo preschool),
and the grid now orders cards by status (Live, then built, then in development) in `script.js`,
whatever the order in `projects.js`.
Updated 2026-10-05: Dzieńki renamed to Mój Dzionek (`apps/mojdzionek.html`, `assets/shots/mojdzionek-*.png`);
"In development" became "MVP ready" the same day.
Updated 2026-10-09: Mój Dzionek's group photo gallery (consent register, retention) added to its blurb
and detail page; no new screenshots yet.
Updated 2026-11-09: Mój Dzionek and Zium marked Live, listed first in `projects.js`, each detail page
with a link to its site (mojdzionek.pl, zium.sbdevworks.com). About rewritten around the
career summary (ten years of Java, ERP, AWS/Docker, team lead), and the homepage sections share one
72px rhythm.
Updated 2026-12-22: Mapowieść added (`apps/mapowiesc.html`, In development, no screenshots yet); Zium's page says
sign-up is closed and offers a demo; the Mój Dzionek gallery shows the parent app on demo data; the link preview
is redrawn in the Terminal theme; the Pages workflow publishes only the site files.
Updated 2026-12-28: audio guides added (`apps/audioguides.html`, Live) with the Ochla museum guide, the first client's,
and Mapowieść inside it as work in progress; Polish version of the homepage and the reachable pages in `pl/`.

## Next steps

1. ~~Replace the placeholder contact email~~ — done: `index.html` now links
   `mailto:sbdevworks@proton.me`, the "TODO: replace with real email" tag and its now-dead
   `.todo-tag` CSS class removed. This is the default contact address across every project under
   `C:\Dev` going forward, not just webpage.
2. No CI split applies — single static site, no backend/mobile stack to separate.

## Docs audit

No stale content — README.md/CLAUDE.md/QA.md are consistent with
each other and with the actual site structure. No cross-project sync update needed from this
session's work (root `CLAUDE.md`'s webpage-sync trigger is new/retired projects or business-facing
description changes — tonight's sweep was CI infra, doc-accuracy, and a JDK version fix, nothing
launch-visible).
