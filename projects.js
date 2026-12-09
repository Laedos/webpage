// Portfolio data. tools/render-projects.mjs writes the homepage rows from it into index.html as
// static HTML; no page loads this file. To add a project:
//   1. add an object below
//   2. create apps/<slug>.html for its detail page, with the same structure as the others
//   3. run `node tools/render-projects.mjs` (Jenkins fails while index.html is out of date)
//
// name:        project name
// slug:        detail page filename (apps/<slug>.html) and screenshot prefix (assets/shots/<slug>-N.png)
// status:      one of "Live", "Built, not yet released", "MVP ready", "In development" (statusClass matches it).
//              The homepage shows Live apps in full and hides the rest. Order here is the homepage order.
// blurb:       one sentence, what it does for people
// tags:        the same tags as the detail page, in the same order
// image:       the card thumbnail, the project's first screenshot (or null)
// imageTall:   true for a phone screenshot, so the card crops it from the middle
const PROJECTS = [
  {
    name: "Mój Dzionek",
    slug: "mojdzionek",
    status: "Live",
    statusClass: "live",
    blurb: "A preschool's day in parents' pockets: everyday contact between the preschool and families in one app, with a web panel for the director.",
    tags: ["React Native","Expo","Kotlin","Ktor"],
    image: "assets/shots/mojdzionek-1.png?v=3",
    imageTall: false,
  },
  {
    name: "CzymTaniej",
    slug: "czymtaniej",
    status: "Live",
    statusClass: "live",
    blurb: "See what a trip across Poland really costs by car or by train: fuel or charging, motorway tolls, parking and tickets.",
    tags: ["React","TypeScript","Kotlin","Ktor"],
    image: "assets/shots/czymtaniej-1.jpg",
    imageTall: false,
  },
  {
    name: "Zium",
    slug: "zium",
    status: "Live",
    statusClass: "live",
    blurb: "Everything a dev team runs around its code, in one place: on-call, code review, standups, incidents, Kanban and a wiki.",
    tags: ["Kotlin","Ktor","React","React Native"],
    image: "assets/shots/zium-1.jpg",
    imageTall: false,
  },
  {
    name: "Doorwell",
    slug: "doorwell",
    status: "Built, not yet released",
    statusClass: "built",
    blurb: "Leases, rent, documents and maintenance, shared between landlords and tenants.",
    tags: ["Android","Next.js","Kotlin","Ktor"],
    image: "assets/shots/doorwell-1.jpg",
    imageTall: false,
  },
  {
    name: "PollDrop",
    slug: "polldrop",
    status: "Built, not yet released",
    statusClass: "built",
    blurb: "Create a poll in seconds and share the link. No account needed.",
    tags: ["React","TypeScript","Kotlin","Ktor"],
    image: "assets/shots/polldrop-1.jpg",
    imageTall: false,
  },
  {
    name: "Odomo",
    slug: "odomo",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "Maintenance, costs and paperwork for every vehicle you own.",
    tags: ["Android","Kotlin","Jetpack Compose","Ktor"],
    image: "assets/shots/odomo-1.png",
    imageTall: true,
  },
  {
    name: "ArcheryHelper",
    slug: "archeryhelper",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "Gear, practice sessions, scores and tuning for archers, in one Android app.",
    tags: ["Android","Kotlin","Jetpack Compose","Ktor"],
    image: "assets/shots/archeryhelper-1.png",
    imageTall: true,
  },
  {
    name: "HavenEasy",
    slug: "haveneasy",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "Tasks, shopping, bills and chores for a shared household, in sync for everyone at home.",
    tags: ["Android","Kotlin","Jetpack Compose","Ktor"],
    image: "assets/shots/haveneasy-1.png",
    imageTall: true,
  },
  {
    name: "procrast.io",
    slug: "procrastio",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "A desktop focus timer that blocks distracting websites, with an Android companion.",
    tags: ["Kotlin","JavaFX","Android","Ktor"],
    image: "assets/shots/procrastio-1.png",
    imageTall: true,
  },
  {
    name: "Brown Map",
    slug: "brownmap",
    status: "Built, not yet released",
    statusClass: "built",
    blurb: "A silly social map of every place you have ever pooped, with friends, groups and synchronised Squad Drops.",
    tags: ["React Native","Expo","Kotlin","Ktor"],
    image: "assets/shots/brownmap-1.jpg",
    imageTall: true,
  },
  {
    name: "Arcade",
    slug: "arcade",
    status: "Live",
    statusClass: "live",
    blurb: "Small browser games: seven to play right now, and online party games in preview.",
    tags: ["TypeScript","Vite","Canvas","Cloudflare"],
    image: "assets/shots/arcade-1.jpg",
    imageTall: false,
  },
];
