# SB Dev Works

Personal developer portfolio: a short intro, a projects grid, an About section, and a contact
section. Plain HTML/CSS/JS — no build step, no dependencies, no framework.

## Structure

```
index.html    page structure
styles.css    all styling (shared by the homepage and app detail pages); imports tokens.css and base.css
tokens.css    colours, type, spacing (the Terminal theme: Martian Mono on blue-black, the logo blue as the accent)
base.css      base element rules
projects.js   portfolio data (edit this to add/remove projects)
tools/render-projects.mjs  writes the Live apps from projects.js into both homepages as static rows
script.js     the email copy button
404.html      the page GitHub Pages serves for a missing path
favicon.ico, apple-touch-icon.png  icons browsers look for in the root
logo-glyphs.js  the logo as a grid of brightness levels, generated from assets/logo.png
logo-art.js   draws that grid on the hero canvas (the <pre> in index.html is the no-script copy)
year.js       footer year, shared by every page
assets/       logo.png (source), logo-64.png / logo-176.png (sizes the pages use),
              social.png and social-pl.png (link-preview images), shots/<slug>-N.png (project screenshots; shots/small/ holds the reduced copies pages show),
              fonts/ (Martian Mono, self-hosted, OFL)
apps/         one detail page per project (apps/<slug>.html)
pl/           the Polish version: homepage and the pages reachable from it, same structure
sitemap.xml   canonical URL of every page, for search engines
robots.txt    points crawlers at the sitemap
```

## Adding a project

1. Open `projects.js` and add one object to the `PROJECTS` array:

   ```js
   {
     name: "MyNewApp",
     slug: "my-new-app",                      // apps/my-new-app.html, assets/shots/my-new-app-N.png
     status: "MVP ready",                     // "Live", "Built, not yet released", "MVP ready" or "In development"
     statusClass: "mvp",                      // live, built, mvp or dev, matching the status
     blurb: "One sentence about what it does for people.",
     pl: { blurb: "Jedno zdanie po polsku." }, // required once Live; add name if it differs
     tags: ["Android", "Kotlin"],             // the same tags as the detail page, same order
     image: "assets/shots/small/my-new-app-1.webp",  // card thumbnail, or null
   },
   ```

2. Copy an existing file in `apps/` to `apps/<slug>.html` and edit the status, title, tagline,
   tags, hero screenshot gallery, overview, features, and "Built with" sections. Point its Open Graph tags at
   the new page and its first screenshot. See CLAUDE.md's "Content conventions" for the rules.

   For a Live app also write `pl/apps/<slug>.html`, with `hreflang` links in both.
3. Add the page's canonical URL to `sitemap.xml` with today's date as `lastmod`.
4. Run `node tools/render-projects.mjs` to rewrite the homepage rows. Jenkins fails while
   they don't match `projects.js`.

Each homepage row comes from `projects.js` and links to `apps/<slug>.html`.

## Contact info

The contact section links `mailto:sbdevworks@proton.me` — the default contact address across
every project under `C:\Dev`.

## Hosting

Hosted on **GitHub Pages** at **sbdevworks.com**. A workflow at
`.github/workflows/deploy-pages.yml` copies the site files (not the docs, tools or `projects.js`) and
deploys them on every push to `main` with GitHub's official Pages actions — no build step involved. `CNAME` (repo root) pins the custom domain; the
`Settings → Pages` custom-domain field is set to match. DNS at the registrar points the apex
domain at GitHub Pages' four A records (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`) —
see GitHub's [custom domain docs](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)
if the domain ever needs to move to a new registrar/DNS provider. HTTPS enforcement turns on
automatically once GitHub finishes DNS verification and provisions the certificate (can take up
to 24h after DNS propagates) — until then the site may only be reachable over plain HTTP.

Any push to `main` automatically redeploys the live site — no build/deploy step of your own. The
old `https://laedos.github.io/webpage/` URL keeps working as a GitHub-provided fallback.

### Alternatives

- **Netlify / Vercel**: connect the GitHub repo, leave the build command empty and the
  publish directory as `/` — both auto-deploy on every push and give you free HTTPS.
- **Any static file host** (S3 + CloudFront, Cloudflare Pages, a plain web server, etc.):
  upload the files the workflow's "Stage the site files" step copies.

## Local preview

Opening `index.html` straight from disk works for the homepage, but the app pages link home
with `../`, which a `file://` browser shows as a folder listing. Use a local server to click
through:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
