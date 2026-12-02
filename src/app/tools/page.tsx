import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Blueprint, Kicker } from "@/components/brand/datum";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/site";
import { HELIO, TRICKBOOK } from "@/lib/products";

const TITLE = "Tools & Products: Backscroll, Helio and More";
const DESCRIPTION =
  "Products and tools from Huber Software: Backscroll for Discord exports, Helio machine monitoring, TrickBook, a PDF merger, NDA signing and open-source projects.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tools" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools",
    siteName: SITE.name,
    type: "website",
    images: [{ url: SITE.socialImage, width: 1200, height: 630, alt: "Tools and products by Huber Software" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SITE.socialImage] },
};

const PRODUCTS = [
  {
    slug: "backscroll",
    title: "Backscroll",
    status: "PUBLIC BETA",
    href: "https://backscroll.hubersoftware.com/",
    installHref: "https://backscroll.hubersoftware.com/install.html",
    image: "/work/backscroll.webp",
    alt: "Backscroll Discord chat exporter: local files in HTML, JSON, CSV, TXT, Markdown and JSONL",
    body: "A local-first Discord chat exporter for Chrome. Save channels, threads and DMs in six formats, or prepare cited context for an AI agent. Free includes 1,000 messages per export; paid Pro removes the cap.",
    note: "Manual install, not a Chrome Web Store listing. Discord account risk applies.",
  },
  {
    slug: "helio",
    title: "Helio",
    status: "LIVE",
    href: "https://helioiot.com",
    image: HELIO.screens[0].image,
    alt: HELIO.screens[0].alt,
    imageNote: HELIO.demoLabel,
    body: HELIO.summary,
  },
  {
    slug: "trick-book",
    title: TRICKBOOK.name,
    status: "LIVE",
    href: "https://thetrickbook.com",
    image: "/work/trick-book.webp",
    alt: "TrickBook website preview",
    body: TRICKBOOK.summary,
  },
];

const UTILITIES = [
  {
    title: "PDF Merger",
    href: "/tools/pdf-merger",
    body: "Combine PDFs and images into one PDF. Choose the file order, then upload them to the merge service and download the result.",
  },
  {
    title: "NDA Signing",
    href: "/nda-sign",
    body: "Review and sign a mutual NDA with Huber Software. Use a typed signature and download the signed PDF for your records.",
  },
];

const REPOS = [
  {
    name: "teams2kb",
    href: "https://github.com/wbaxterh/teams2kb",
    body: "Export Microsoft Teams chats as Markdown and JSONL for search and retrieval pipelines.",
  },
  {
    name: "basilisk",
    href: "https://github.com/wbaxterh/basilisk",
    body: "Cardano analytics with token charts, wallet portfolios, a public API and a hosted MCP server.",
  },
  {
    name: "kith",
    href: "https://github.com/wbaxterh/kith",
    body: "A voice framework for AI companions, with Pipecat and LiveKit adapters.",
  },
  {
    name: "pokedocs",
    href: "https://github.com/wbaxterh/pokedocs",
    body: "A documentation framework built on Docusaurus, with Markdown pages and llms.txt for AI tools.",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-20 md:gap-[72px] md:px-10 md:py-24">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${SITE.url}/tools#webpage`,
        name: TITLE,
        description: DESCRIPTION,
        url: `${SITE.url}/tools`,
        isPartOf: { "@id": `${SITE.url}/#website` },
        publisher: { "@id": `${SITE.url}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          name: "Huber Software products",
          numberOfItems: PRODUCTS.length,
          itemListElement: PRODUCTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "WebPage", name: p.title, url: p.href, description: p.body },
          })),
        },
      }} />
      {/* Intro */}
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-[72px]">
        <div className="flex flex-col gap-6">
          <Kicker className="tracking-label">Tools and products</Kicker>
          <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
            Products we run. Tools you can use.
          </h1>
        </div>
        <p className="text-[17px] leading-[1.75] text-neutral-700 lg:pt-12">
          Our products, a few free utilities and public code. Each has its
          own purpose. Follow the product links for current features,
          availability and pricing.
        </p>
      </div>

      {/* Products */}
      <div className="flex flex-col gap-8">
        <Kicker>Our products</Kicker>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Blueprint key={p.title} id={p.slug} className="motion-card flex scroll-mt-24 flex-col bg-ground">
              <div className="image-frame relative aspect-[16/10] border-b border-divider">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={p.slug === "helio" ? "bg-steel-900 object-contain" : p.slug === "backscroll" ? "object-contain" : "object-cover object-top"}
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-[26px]">{p.title}</h2>
                  <span className="font-heading text-[10px] tracking-wordmark text-steel-700">
                    {p.status}
                  </span>
                </div>
                <p className="text-[14.5px] leading-[1.7] text-neutral-700">
                  {p.body}
                </p>
                {p.imageNote && <p className="text-xs text-neutral-600">{p.imageNote}</p>}
                {p.note && <p className="text-xs leading-relaxed text-neutral-600">{p.note}</p>}
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 pt-3">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 font-heading text-[10.5px] tracking-wordmark text-steel-700 hover:text-steel-800"
                  >
                    VISIT {p.title.toUpperCase()}
                  </a>
                  {p.installHref && (
                    <a href={p.installHref} className="mt-1 font-heading text-[10.5px] tracking-wordmark text-steel-700 hover:text-steel-800">
                      INSTALL GUIDE
                    </a>
                  )}
                </div>
              </div>
            </Blueprint>
          ))}
        </div>
      </div>

      {/* Free utilities */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Kicker>Free utilities</Kicker>
          <div className="text-sm text-neutral-600">
            The PDF merger needs no account. NDA signing asks for signer details.
          </div>
        </div>
        <Blueprint className="grid gap-px bg-divider sm:grid-cols-2">
          {UTILITIES.map((u) => (
            <Link
              key={u.title}
              href={u.href}
              className="flex flex-col gap-2.5 bg-ground px-7 py-7 transition-colors hover:bg-surface"
            >
              <div className="text-base font-medium">{u.title}</div>
              <p className="text-sm leading-[1.7] text-neutral-700">{u.body}</p>
              <div className="mt-1 font-heading text-[10.5px] tracking-wordmark text-steel-700">
                OPEN
              </div>
            </Link>
          ))}
        </Blueprint>
      </div>

      {/* Open source */}
      <div className="flex flex-col gap-8">
        <Kicker>Open source</Kicker>
        <Blueprint className="flex flex-wrap items-center justify-between gap-10 bg-surface p-10">
          <p className="max-w-xl font-heading text-2xl font-semibold leading-normal">
            Some of our work is public. Browse the code, read the project
            docs and see whether a tool is useful to you.
          </p>
          <a
            href="https://github.com/wbaxterh"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-steel-300 pb-1 text-[15px] text-steel-700 transition-colors hover:border-steel-700"
          >
            View on GitHub
          </a>
        </Blueprint>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {REPOS.map((r) => (
            <a
              key={r.name}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 border border-divider p-6 transition-colors hover:bg-surface"
            >
              <div className="font-heading text-lg transition-colors group-hover:text-steel-700">
                {r.name}
              </div>
              <p className="text-[13.5px] leading-[1.65] text-neutral-700">
                {r.body}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
