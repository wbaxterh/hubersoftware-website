// Shared product facts for the website, catalog and llms.txt.
export const HELIO = {
  name: "Helio",
  logo: "/work/helio-mark.webp",
  url: "https://helioiot.com",
  trialUrl: "https://helioiot.com/#contact",
  card: "/work/helio-card.webp",
  preview: "/work/helio-preview.webp",
  previewAlt: "HLink edge box beside HView’s mill status timeline, spindle speed and load charts",
  summary:
    "Machine monitoring for manufacturers. HLink reads the equipment; HView puts machine status, operating trends and AI-assisted investigation in one workspace.",
  trial: "3-month trial",
  demoLabel: "Product demo · Illustrative data",
  screens: [
    {
      title: "Plant overview",
      image: "/work/helio-hview-overview.webp",
      source: "https://helioiot.com/hero/01-plant-dashboard-oee.png",
      alt: "HView plant overview demo with machine status, OEE and recent events",
      body: "See machine status, overall equipment effectiveness (OEE) and recent events across the plant.",
    },
    {
      title: "Machine detail",
      image: "/work/helio-hview-machine.webp",
      source: "https://helioiot.com/hero/03-machine-detail-charts.png",
      alt: "HView machine detail demo with a status timeline, spindle speed and spindle load charts",
      body: "Open a machine to investigate its status timeline and operating trends.",
    },
    {
      title: "Ask Helio",
      image: "/work/helio-hview-assistant.webp",
      source: "https://helioiot.com/hero/04-ai-assistant-production.png",
      alt: "Ask Helio demo summarizing production metrics and suggesting areas to investigate",
      body: "Ask questions about production metrics and use the response to guide the next check.",
    },
  ],
} as const;

export const NAVI = {
  name: "Navi Notetaker",
  path: "/tools/navi-notetaker",
  github: "https://github.com/wbaxterh/navi-notetaker",
  docs: "https://wbaxterh.github.io/navi-notetaker/",
  setup: "https://wbaxterh.github.io/navi-notetaker/start",
  image: "/tools/navi-notetaker.png",
  print: "/tools/navi-print.webp",
  desktop: "/work/navi-desktop.webp",
  summary: "Record a meeting or import a transcript on Windows. Jump to the moment someone made a decision, turn it into a to-do and export a Markdown recap.",
} as const;

// Public snapshot: https://api.thetrickbook.com/api/stats, Dec 29, 2026.
const mappedSpots = "8,294";
export const TRICKBOOK = {
  name: "TrickBook",
  logo: "/work/tb-icon.webp",
  url: "https://thetrickbook.com",
  appStore: "https://apps.apple.com/us/app/the-trick-book/id6446022788",
  googlePlay: "https://play.google.com/store/apps/details?id=com.thetrickbook.trickbook",
  previewAlt: "TrickBook’s “Join the Boardsports Platform” homepage with riders surrounding the Trickipedia app",
  card: "/work/trickbook-boardsports-card.webp",
  preview: "/work/trickbook-boardsports.webp",
  mappedSpots,
  tricks: "2,132",
  lists: "538",
  riders: "431",
  entries: "389",
  summary:
    `An action-sports app with ${mappedSpots} mapped spots and Kaori, an AI snowboard coach. Riders build trick lists and track what they land. Available on the App Store and Google Play.`,
} as const;

export const SUDOKU = {
  name: "Sudoku",
  url: "https://sudoku.hubersoftware.com/",
  source: "https://github.com/wbaxterh/tide/tree/main/examples/sudoku",
  logo: "/work/sudoku-icon.webp",
  preview: "/work/sudoku.webp",
  previewAlt: "Sudoku puzzle with a highlighted row and column beside Hokusai’s print of Mount Fuji",
  summary: "Play 30 puzzles across three difficulty levels, free in your browser. No ads or sign-in. Your browser saves your progress and pencil notes.",
  engineering: "We wrote the puzzle generator in MoonBit as part of Tide. It checks that each board has exactly one solution.",
} as const;

export const BLUEGRASS = {
  href: "/work/bluegrass-damage-appraisal",
  card: "/work/bluegrass-claims.webp",
  previewAlt: "Bluegrass claims dashboard with inspection assignments and review status",
  review: {
    name: "Cody Underwood",
    org: "Bluegrass Damage Appraisal",
    quote: "Wes built out a substantial full-stack platform over a six-month engagement, including backend API, three user portals, AWS infrastructure, and CI/CD pipelines. He was responsive to feedback and willing to put in long hours when production issues came up. Communication was generally clear throughout the project.",
  },
} as const;

export const AI_SUPPORT = {
  name: "AI Support Platform",
  href: "/work/ai-support-platform",
  review: {
    quote: "Wes is a highly engaged and sharp developer who proactively analyzes systems and naturally looks for optimizations.",
    name: "Armando Farr",
    org: "TechInnovators",
  },
  card: "/work/ai-support.svg",
  previewAlt: "Voice and chat support illustration showing account verification before activation key delivery",
  note: "Illustrated workflow · Sample conversation",
  summary: "We built voice and chat infrastructure for TechInnovators. The platform answers product questions from documentation and verifies customers before handling account requests.",
} as const;
