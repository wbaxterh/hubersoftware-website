import { NAVI } from "./products";

export const FEATURED = [
  {
    slug: "backscroll",
    title: "Backscroll",
    status: "Chrome / Public beta",
    href: "https://backscroll.hubersoftware.com/",
    image: "/work/backscroll-pigeon.webp", width: 1740, height: 1173,
    alt: "Backscroll’s skateboarding pigeon asks “When’s the drop?” beside the Discord exporter and Analyst skill.",
    body: "Export a Discord channel, thread or DM in six formats. The free Analyst skill lets your AI agent search the files and cite the original messages.",
    pricing: "Free for 1,000 messages per export. Paid Pro removes the cap.",
    note: "Manual install, not a Chrome Web Store listing. Exporting can put your Discord account at risk. Only save chats you have permission to use.",
    actions: [["Try the demo", "#demo"], ["Analyst skill", "agents.html"], ["Install guide", "install.html"]],
  },
  {
    slug: "cliptube",
    title: "ClipTube",
    status: "Browser / Windows",
    href: "https://cliptube.hubersoftware.com/",
    image: "/work/cliptube.webp", width: 1480, height: 925,
    alt: "ClipTube’s video trimmer with a Long Beach sample clip",
    body: "Trim a video in your browser and save an MP4 without uploading the file. For your own YouTube videos, use the Windows helper with Chrome.",
    pricing: "One free export per UTC day with a verified account. Pro is $5/month.",
    note: "Local files need no installation. YouTube exports require Windows, Chrome and Python 3.10 or newer. Only export videos you own or have permission to download.",
    actions: [["Trim a video", "trim.html"], ["Windows setup", "#how"], ["Pricing", "#pricing"]],
  },
] as const;

export const HIGHLIGHTS = [
  {
    slug: "tide", title: "Tide", license: "Apache-2.0",
    href: "https://github.com/wbaxterh/tide", logo: "/tools/tide.svg", print: "/tools/tide-print.webp",
    overview: "https://wbaxterh.github.io/tide/", action: "Read the docs",
    body: "Build native iOS and Android screens from one MoonBit model. Tide renders SwiftUI and Jetpack Compose controls. Test the app logic without a simulator.",
  },
  {
    slug: "navi-notetaker", title: NAVI.name, license: "Apache-2.0",
    href: NAVI.github, logo: NAVI.image, print: NAVI.print,
    overview: NAVI.path, action: "Explore Navi", body: NAVI.summary,
  },
];

export const REPOS = [
  {
    slug: "pokedocs", title: "PokeDocs", license: "MIT",
    body: "Publish Docusaurus docs with built-in search, Mermaid diagrams and Markdown copies for AI tools.",
  },
  {
    slug: "teams2kb", title: "teams2kb", license: "MIT",
    body: "Turn Microsoft Teams chat exports into readable Markdown and JSONL records for search.",
  },
  {
    slug: "kith", title: "Kith", license: "MIT",
    body: "Add real-time voice, interruption handling and avatar controls to AI agents with Pipecat or LiveKit.",
  },
  {
    slug: "compact-lint", title: "compact-lint", license: "Apache-2.0",
    body: "Run static checks on Midnight smart contracts written in Compact.",
  },
  {
    slug: "vouched", title: "Vouched", license: "Apache-2.0",
    body: "A Midnight demo for writing a verified-purchase review without disclosing the buyer’s identity.",
  },
  {
    slug: "basilisk", title: "Basilisk", license: "MIT",
    body: "Explore Cardano markets, token charts and wallets through a dashboard, API or MCP server.",
  },
].map((repo) => ({
  ...repo,
  href: `https://github.com/wbaxterh/${repo.slug}`,
  logo: `/tools/${repo.slug}.${["pokedocs", "basilisk"].includes(repo.slug) ? "png" : "svg"}`,
}));
