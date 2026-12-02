// Public product descriptions reviewed against helioiot.com and
// thetrickbook.com on 2026-12-02. Keep repeated facts in one place.
export const HELIO = {
  name: "Helio",
  url: "https://helioiot.com",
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

export const TRICKBOOK = {
  name: "TrickBook",
  url: "https://thetrickbook.com",
  mappedSpots: "4,900+",
  summary:
    "An action-sports app for learning tricks, tracking progress and finding places to ride. Available on the App Store and Google Play, with 4,900+ mapped spots and Kaori, an AI riding coach.",
} as const;
