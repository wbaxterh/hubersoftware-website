// Public product descriptions reviewed against helioiot.com and
// thetrickbook.com on 2026-12-02. Keep repeated facts in one place.
export const HELIO = {
  name: "Helio",
  logo: "/work/helio-mark.webp",
  url: "https://helioiot.com",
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
  image: "/work/navi.svg",
  summary: "A Windows meeting notebook that transcribes audio on your PC. Find a decision by timestamp, track follow-ups and export meeting notes as Markdown.",
} as const;

// Public snapshot: https://api.thetrickbook.com/api/stats, Dec 29, 2026.
const mappedSpots = "8,294";
export const TRICKBOOK = {
  name: "TrickBook",
  logo: "/work/tb-icon.webp",
  url: "https://thetrickbook.com",
  previewAlt: "TrickBook’s website alongside a snowboard clip in the mobile app’s feed",
  card: "/work/tb-card.webp",
  mappedSpots,
  tricks: "2,132",
  lists: "538",
  riders: "431",
  entries: "389",
  summary:
    `An action-sports app with ${mappedSpots} mapped spots and Kaori, an AI snowboard coach. Riders build trick lists and track what they land. Available on the App Store and Google Play.`,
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
