// Portfolio data. tools/render-projects.mjs writes the homepage rows from it into index.html and
// pl/index.html as static HTML; no page loads this file. To add a project:
//   1. add an object below
//   2. create apps/<slug>.html for its detail page, with the same structure as the others, and
//      pl/apps/<slug>.html once it is Live
//   3. run `node tools/render-projects.mjs` (Jenkins fails while either homepage is out of date)
//
// name:        project name
// slug:        detail page filename (apps/<slug>.html) and screenshot prefix (assets/shots/<slug>-N.png)
// status:      one of "Live", "Built, not yet released", "MVP ready", "In development" (statusClass matches it).
//              The homepage shows Live apps in full and hides the rest. Order here is the homepage order.
// blurb:       one sentence, what it does for people
// pl:          the Polish blurb (and name, if it differs) for pl/index.html; every Live entry needs one
// tags:        the same tags as the detail page, in the same order
// image:       the card thumbnail, the reduced copy of the project's first screenshot (or null)
// imageTall:   true for a phone screenshot, so the card shows it whole instead of cropping it
const PROJECTS = [
  {
    name: "Mój Dzionek",
    slug: "mojdzionek",
    status: "Live",
    statusClass: "live",
    blurb: "A preschool’s day on the parents’ phones, with a web panel for the director.",
    pl: { blurb: "Dzień przedszkolaka w telefonie rodzica i panel w przeglądarce dla dyrekcji." },
    tags: ["React Native","Expo","Kotlin","Ktor"],
    image: "assets/shots/small/mojdzionek-1.webp",
    imageTall: true,
  },
  {
    name: "CzymTaniej",
    slug: "czymtaniej",
    status: "Live",
    statusClass: "live",
    blurb: "See what a trip across Poland really costs by car, train, coach or plane: fuel or charging, motorway tolls, parking and tickets.",
    pl: { blurb: "Sprawdź, ile naprawdę kosztuje podróż po Polsce samochodem, pociągiem, autokarem albo samolotem. Policzysz paliwo lub ładowanie, autostrady, parking i bilety." },
    tags: ["React","TypeScript","Kotlin","Ktor"],
    image: "assets/shots/small/czymtaniej-1.webp",
    imageTall: false,
  },
  {
    name: "Audio guides",
    slug: "audioguides",
    status: "Live",
    statusClass: "live",
    blurb: "Audio guides that open in the phone’s browser. The first one takes visitors around the open-air museum in Ochla.",
    pl: { name: "Audioprzewodniki", blurb: "Audioprzewodniki, które otwierasz w przeglądarce telefonu. Pierwszy oprowadza po skansenie w Ochli." },
    tags: ["JavaScript","Leaflet","WordPress"],
    image: "assets/shots/small/audioguides-1.webp",
    imageTall: true,
  },
  {
    name: "Zium",
    slug: "zium",
    status: "Live",
    statusClass: "live",
    blurb: "On-call, code review, standups, incidents, Kanban and a wiki for software teams.",
    pl: { blurb: "Dyżury, code review, standupy, incydenty, Kanban i wiki dla zespołów programistów." },
    tags: ["Kotlin","Ktor","React","React Native"],
    image: "assets/shots/small/zium-1.webp",
    imageTall: false,
  },
  {
    name: "Doorwell",
    slug: "doorwell",
    status: "Built, not yet released",
    statusClass: "built",
    blurb: "Landlords and tenants see the same leases, rent, documents and repair requests.",
    tags: ["Android","Next.js","Kotlin","Ktor"],
    image: "assets/shots/small/doorwell-1.webp",
    imageTall: false,
  },
  {
    name: "PollDrop",
    slug: "polldrop",
    status: "Built, not yet released",
    statusClass: "built",
    blurb: "Create a poll in seconds and share the link. No account needed.",
    tags: ["React","TypeScript","Kotlin","Ktor"],
    image: "assets/shots/small/polldrop-1.webp",
    imageTall: false,
  },
  {
    name: "Odomo",
    slug: "odomo",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "What each of your vehicles costs, what it needs next, and when its papers expire.",
    tags: ["Android","Kotlin","Jetpack Compose","Ktor"],
    image: "assets/shots/small/odomo-1.webp",
    imageTall: true,
  },
  {
    name: "ArcheryHelper",
    slug: "archeryhelper",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "Log your gear, score your practice and keep your sight marks, on an Android phone.",
    tags: ["Android","Kotlin","Jetpack Compose","Ktor"],
    image: "assets/shots/small/archeryhelper-1.webp",
    imageTall: true,
  },
  {
    name: "HavenEasy",
    slug: "haveneasy",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "Chores, shopping and bills for a shared household, in sync on everyone’s phone.",
    tags: ["Android","Kotlin","Jetpack Compose","Ktor"],
    image: "assets/shots/small/haveneasy-1.webp",
    imageTall: true,
  },
  {
    name: "procrast.io",
    slug: "procrastio",
    status: "MVP ready",
    statusClass: "mvp",
    blurb: "A focus timer for Windows that blocks distracting websites, with an Android companion.",
    tags: ["Kotlin","JavaFX","Android","Ktor"],
    image: "assets/shots/small/procrastio-1.webp",
    imageTall: true,
  },
  {
    name: "Brown Map",
    slug: "brownmap",
    status: "Built, not yet released",
    statusClass: "built",
    blurb: "A silly social map of every place you have ever pooped, with friends, groups and synchronized Squad Drops.",
    tags: ["React Native","Expo","Kotlin","Ktor"],
    image: "assets/shots/small/brownmap-1.webp",
    imageTall: true,
  },
  {
    name: "Mapowieść",
    slug: "mapowiesc",
    status: "In development",
    statusClass: "dev",
    blurb: "Museums, towns and trails build their own audio guides, and visitors open them in the phone’s browser.",
    tags: ["React","TypeScript","Kotlin","Ktor"],
    image: null,
    imageTall: false,
  },
  {
    name: "Arcade",
    slug: "arcade",
    status: "Live",
    statusClass: "live",
    blurb: "Small browser games: thirteen to play right now, and online party games in preview.",
    pl: { blurb: "Małe gry w przeglądarce. W trzynaście zagrasz od razu, a imprezowe gry online możesz na razie obejrzeć w podglądzie." },
    tags: ["TypeScript","Vite","Canvas","Cloudflare"],
    image: "assets/shots/small/arcade-1.webp",
    imageTall: false,
  },
];
