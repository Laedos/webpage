# SEO plan: sbdevworks.com Done | Done | Done (Organization, no Person) | Done (ico + apple-touch; no SVG, the logo is a bitmap) | Done | Done | Done | Done | Open |

Status (2026-12-09): Phase 1 T1–T8 live on sbdevworks.com since 2026-12-09 (47408a7; live checks passed). T9
(measuring) is open because the keyless PageSpeed quota was used up. Phase 2 waits for the owner.

## Goal

People who search for a developer to build an app (Kotlin/Ktor backend, React, React Native/Expo,
Android) should find sbdevworks.com and see live apps they can open, then write to
sbdevworks@proton.me. The site also passes visitors and link weight to the apps' own sites
(mojdzionek.pl, czymtaniej.pl, zium.sbdevworks.com, play.sbdevworks.com), which is where those
apps make money.

## Where we stand

Checked live on 2026-12-09 with curl. The live site is commit 8e3f4aa; 76fb24d (CzymTaniej
second, LinkedIn links, certificates line) is committed but not pushed.

Good:

- HTTPS on GitHub Pages; `http://` and `www.` both 301 to `https://sbdevworks.com/` in one hop.
- An unknown path returns a real 404.
- `robots.txt` returns 200, allows everything and names the sitemap.
- The sitemap lists only the five indexable pages: `/` and the four Live apps.
- Every page has its own title, description, canonical URL and Open Graph tags.
  `assets/social.png` is 1200×630. Non-Live app pages carry `noindex`.
- `/index.html` returns 200 but canonicalizes to `/`; `/apps/x` and `/apps/x.html` both serve, and
  the canonical points to `.html`. No duplicate problem.

Problems, worst first:

1. **The project list isn't in the HTML.** `index.html:100` is an empty
   `<ol id="project-grid">`; `script.js` fills it from `projects.js`. The homepage has 0
   `href="apps/..."` links in the HTML the server sends. Google renders JS and also has the
   sitemap, so it is the least affected. Bing, DuckDuckGo, LinkedIn, Facebook and most AI crawlers
   read only the initial HTML: to them the homepage shows no apps and no links to the app pages.
2. **The homepage title is only the brand.** `<title>SB Dev Works</title>` says nothing about
   what the site offers. The description ("Ten years of building JVM software at scale…") has no
   searchable phrase either.
3. **No structured data.** There is no Organization or Person JSON-LD, so search engines can't tie
   the site to the LinkedIn profile, the email address or the apps.
4. **Favicon:** `/favicon.ico` returns 404 and there's no `apple-touch-icon`. The only icon is
   `<link rel="icon" href="assets/logo-64.png">`. 64 px meets Google's 48 px minimum, so this is
   hygiene, not a blocker.
5. **The 404 page is GitHub's own** ("Page not found · GitHub Pages"), with no way back to the
   site.
6. **The sitemap has no `lastmod`.**
7. **App pages don't set image sizes.** For example, `apps/czymtaniej.html` has `<img ... loading="lazy">`
   with no `width`/`height`, so the layout can shift while images load.
8. **Fonts load from Google Fonts** (Martian Mono, two preconnects, plus a stylesheet that blocks
   rendering). This is the usual reason a static page loses LCP points. Not measured: the keyless
   PageSpeed API returned 429 (daily quota used up).
9. **Nothing to rank for apart from the brand.** The site is one homepage and four short app
   pages: no write-ups and no page about services or the stack. Search engines have little text
   to match a query against.

## Competition and our gap

From two research passes on 2026-12-09. The search tool was US-based, so the rankings are
unverified.

- "Hire a Kotlin/Ktor developer" is dominated by marketplaces: Toptal, Arc.dev, Proxify, Upwork,
  freelancermap. Polish B2B roles are on JustJoin.it. No Polish solo Ktor portfolio showed up.
- "Software house / programista / aplikacje mobilne Zielona Góra" returns directories
  (TechBehemoths, startup-house.com, D&B) and job boards, not developer sites. No local solo
  developer with a portfolio was found.
- "React Native / Expo developer Poland" returns B2B job posts and marketplace profiles. A live
  Expo app with OTA updates and store builds is rare proof in those profiles.
- "MVP app development Poland" shows agencies listed on Clutch and GoodFirms that publish a price
  band (from about PLN 10k or $5–10k, vendor claims). Their listings rely on reviews, which a solo
  studio doesn't have yet.
- Indie developer portfolios mostly show screenshots, not running products.

**Positioning line:** one developer who builds whole apps, from the Kotlin server to the phone,
and shows them running in production, not in a slide deck.

## Phase 1: technical foundation (code, Claude builds)

| # | Fix | Files | Status |
|---|---|---|---|
| T1 | Put the Live project rows in the static HTML of `index.html`. The rows still come from `projects.js`: a dependency-free `tools/render-projects.mjs`, run by hand after editing `projects.js`, writes them between two markers in `index.html`, and the Jenkins job fails if they are stale. `script.js` stops rendering the rows. `CLAUDE.md` names it as the one exception to "no build step". | `index.html`, `script.js`, `projects.js`, `Jenkinsfile` | Done |
| T2 | Homepage title and description built around what the site offers, brand last. Draft: "App developer: Kotlin, React and mobile apps \| SB Dev Works" (about 58 characters); the description names the live apps. App page titles stay as they are. | `index.html` | Done |
| T3 | Organization JSON-LD on the homepage: name, url, logo, email, `sameAs` LinkedIn. No GitHub: `CLAUDE.md` says no GitHub link while the repos are private. A Person block only if the owner agrees to put their name on the site (see Owner decisions). | `index.html` | Done, Organization only |
| T4 | `/favicon.ico` (32 px), `apple-touch-icon.png` (180 px) and `favicon.svg` rendered from the logo with Playwright, linked from every page. | root, `index.html`, `apps/*.html` | Done, no SVG (bitmap logo) |
| T5 | Our own `404.html` in the site's style, with links home and to the projects. GitHub Pages serves it for any missing path. | `404.html` | Done |
| T6 | `lastmod` in the sitemap, set from the date each page's content really changed. | `sitemap.xml`, `CLAUDE.md` (rule: update `lastmod` when a page changes) | Done |
| T7 | `width`/`height` on every screenshot `<img>` in the app pages. | `apps/*.html` | Done |
| T8 | Host Martian Mono ourselves (woff2 subset, `font-display: swap`, preload) instead of Google Fonts. This also stops a third-party request on every visit. | `assets/fonts/`, `styles.css`, all heads | Done |
| T9 | Measure with PageSpeed or local Lighthouse before and after T8. | — | Open |

## Phase 2: owner setup

1. Google Search Console: add a Domain property for `sbdevworks.com` with a DNS TXT record in
   Cloudflare (this also covers `play.` and `zium.`). Submit `https://sbdevworks.com/sitemap.xml`,
   then run URL Inspection on `/` and request indexing.
2. Bing Webmaster Tools: import the site from Search Console. Bing also feeds DuckDuckGo and
   Ecosia.
3. Use the same name, logo and one-line description on LinkedIn, GitHub and anywhere else you
   list the site. Add sbdevworks.com to the LinkedIn profile's website field.
4. Don't create a Google Business Profile. A remote studio with no in-person service isn't
   eligible.

## Phase 3: content

Content is where a portfolio can rank for more than its own name. Every page here is written by
the owner or with the owner, in English. A Polish version is optional (see Owner decisions).

1. **Turn the app pages into case studies.** Each Live app page gets a short write-up: the problem,
   who uses it, the stack, one hard problem and how it was solved, and what it costs to run.
   Examples: Mój Dzionek's OTA updates and EU data residency; CzymTaniej's toll and fuel model
   with the static pages around the React app. This is the "live apps, not screenshots" gap
   turned into text.
2. **One "What I build" page** (`/services.html` or a homepage section): the kinds of jobs taken
   on (MVP for a small business, a Ktor backend for an existing app, an Expo app), how work starts,
   and the stack. A price band only if the owner wants one; agencies publish theirs.
3. **Build notes, a few per year, not a blog schedule:** longer write-ups of real problems from
   the apps (for example a self-hosted multi-app server for about €X a month, or Expo OTA
   channels in production). Publish on sbdevworks.com first. Cross-post to dev.to or Hashnode
   only after Google has indexed the original, with `rel=canonical` pointing back.
4. **Local signal, small:** "based in Zielona Góra, working remotely" in About and in the
   Organization data. Directories don't cover solo developers there, so the line costs nothing.

## Phase 4: links and mentions (owner)

- **Our own apps:** CzymTaniej's footer now links to sbdevworks.com (2026-12-09). Do the same on
  mojdzionek.pl, zium.sbdevworks.com and play.sbdevworks.com: one plain "sbdevworks.com" link in
  the footer, the same everywhere. Linking between your own related sites is fine. Paid or swapped
  links with other sites are not.
- **Show HN**, only for something people can use right away with no signup: Arcade or CzymTaniej
  fit. Neutral title starting "Show HN:", hand-written text, no upvote asks, and be around to
  answer.
- **Polish communities** (4programmers, Wykop #programowanie, r/Polska): read each one's
  self-promotion rules first, and post a build write-up as a discussion, not a link drop.
- **Freelance directories:** a Useme profile (Polish) and later Clutch once there are client
  reviews. Each links back. Skip paid listings and mass directory submissions.

## AI search

Nothing special to build. Google's AI Overviews use normal indexing, and `llms.txt` is ignored,
so skip it. What helps: T1 (AI crawlers mostly don't run JS), plain answer-first text on the case
studies, a visible contact, and mentions on other sites.

## Measuring

- **Weekly (10 minutes):** Search Console Performance, last 7 days against the 7 days before. Look
  for new queries, and for pages with impressions but no clicks (fix their title or description).
  Also check contact emails that mention finding the site.
- **Monthly:** Performance for pages and queries over 28 days; indexing reasons; sitemap status;
  Core Web Vitals; robots.txt still allows Googlebot and OAI-SearchBot.
- Note the date of each change and compare 4–8 weeks later. The site has no analytics; keep it
  that way, Search Console is enough.

## Owner decisions

Open:

1. ~~**Your name on the site.**~~ Decided 2026-12-09: no name. The site never shows a person's name, only "SB Dev Works". People
   who hire a solo developer search for and trust a person; LinkedIn now links from the site
   anyway. Yes means a Person block in the JSON-LD (T3), the name in About, and "built by <name>"
   on the app pages.
2. **A price band** on the "What I build" page (for example "MVPs from PLN X")?
3. **A Polish version** of the homepage and services page for Polish queries ("programista
   Kotlin", "aplikacja mobilna dla firmy")? That's double the upkeep. Recommended later, after
   Phase 3 in English.
4. ~~**T1 approach:**~~ Decided 2026-12-09: the render script (a). the homepage rows need to be in the HTML. Options: (a) the small render
   script described in T1, which keeps `projects.js` as the one data file but adds a manual
   step; (b) hand-written rows in `index.html` and `projects.js` removed; (c) leave it and rely on
   Google rendering JS. Recommended: (a).

Decided:

- No GitHub link anywhere, including the structured data (`CLAUDE.md`).
- No analytics; Search Console is enough.

## Order of work

1. ~~Owner answers 1 and 4.~~ Done 2026-12-09.
2. Phase 1: T1–T7, then T8 with T9 measurements, then push and deploy (GitHub Pages).
3. Owner does Phase 2 the same week.
4. Phase 3 case studies, one app page at a time, starting with Mój Dzionek and CzymTaniej.
5. Phase 4 footer links on the other apps, then one Show HN when an app
   suits it.

## To verify

- Real Google.pl results for the query families above. All were seen through a US search tool.
  Check them in the owner's Chrome before relying on them.
- That GitHub Pages serves a custom `404.html` on the custom domain. Expected; check after T5.
- Self-promotion rules on 4programmers, Wykop and r/Polska.
- The Show HN rule about LLM-written text (secondary sources only).
- Core Web Vitals: not measured (PageSpeed quota).

## Sources

- Google, Profile page structured data: https://developers.google.com/search/docs/appearance/structured-data/profile-page
- Google, Favicon in search results: https://developers.google.com/search/docs/appearance/favicon-in-search
- Google, Build a sitemap (`lastmod`): https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google, Spam policies (link spam): https://developers.google.com/search/docs/essentials/spam-policies
- Bing on JavaScript and dynamic rendering (2018): https://blogs.bing.com/webmaster/october-2018/bingbot-Series-JavaScript,-Dynamic-Rendering,-and-Cloaking-Oh-My
- Google Business Profile eligibility: https://support.google.com/business/answer/9157481
- Show HN rules: https://news.ycombinator.com/showhn.html
- Marketplaces for Kotlin/Ktor hires: https://www.toptal.com/hire-kotlin-developers, https://arc.dev/hire-developers/ktor
- Zielona Góra directories: https://techbehemoths.com/companies/custom-software-development/zielona-gora
- Poland MVP agencies: https://clutch.co/app-developers/poland
