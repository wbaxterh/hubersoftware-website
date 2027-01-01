import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, FilePenLine, Files, Github } from "lucide-react";
import { Blueprint, Kicker } from "@/components/brand/datum";
import { SudokuFeature } from "@/components/brand/sudoku-feature";
import { InlineAd } from "@/components/inline-ad";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/site";
import { HELIO, SUDOKU, TRICKBOOK } from "@/lib/products";
import { FEATURED, HIGHLIGHTS, REPOS } from "@/lib/tools";

const TITLE = "Tools & Open Source: Backscroll, ClipTube and More";
const DESCRIPTION =
  "Search Discord exports with Backscroll, trim video locally with ClipTube or explore Huber Software’s utilities, apps and open-source projects.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tools" },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: "/tools", siteName: SITE.name, type: "website",
    images: [{ url: SITE.socialImage, width: 1200, height: 630, alt: "Tools and products by Huber Software" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SITE.socialImage] },
};

const UTILITIES = [
  {
    slug: "pdf-merger", title: "PDF Merger", href: "/tools/pdf-merger", icon: Files,
    body: "Put PDFs and images in order, upload them to the merge service and download one PDF. No account needed.",
    status: "Free",
  },
  {
    slug: "nda-sign", title: "NDA Signing", href: "/nda-sign", icon: FilePenLine,
    body: "Review and sign a mutual NDA with Huber Software. NDA signing asks for signer details. Download the signed PDF for your records.",
    status: "Free",
  },
];

const PRODUCTS = [
  {
    slug: "helio", title: HELIO.name, href: HELIO.url, body: HELIO.summary,
    logo: HELIO.logo, image: HELIO.preview, alt: HELIO.previewAlt,
    note: HELIO.demoLabel,
  },
  {
    slug: "trick-book", title: TRICKBOOK.name, href: TRICKBOOK.url, body: TRICKBOOK.summary,
    logo: TRICKBOOK.logo, image: TRICKBOOK.preview, alt: TRICKBOOK.previewAlt,
  },
];

const CATALOG = [
  ...FEATURED,
  ...HIGHLIGHTS.map((repo) => ({ ...repo, href: repo.overview })),
  ...REPOS, ...UTILITIES,
  { title: SUDOKU.name, href: SUDOKU.url, body: SUDOKU.summary },
  ...PRODUCTS,
];

export default function ToolsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-12 md:gap-16 md:px-10 md:py-16">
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
          name: "Huber Software tools and products",
          numberOfItems: CATALOG.length,
          itemListElement: CATALOG.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "WebPage", name: p.title, url: new URL(p.href, SITE.url).href, description: p.body },
          })),
        },
      }} />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Kicker className="mb-3 tracking-label">Huber Software</Kicker>
          <h1 className="font-heading text-5xl font-semibold leading-none md:text-6xl">
            Tools &amp; open source
          </h1>
        </div>
        <nav aria-label="Tools sections" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-steel-700">
          {["Open source", "Utilities", "Products"].map((title) => (
            <a key={title} href={`#${title.toLowerCase().replace(" ", "-")}`} className="inline-flex items-center gap-1 pb-1 hover:underline">
              {title} <ArrowDown size={14} aria-hidden />
            </a>
          ))}
          <a href="https://github.com/wbaxterh" className="inline-flex items-center gap-1.5 pb-1 hover:underline">
            <Github size={16} aria-hidden /> GitHub ↗
          </a>
        </nav>
      </div>

      <section aria-label="Featured tools" className="grid gap-7">
        {FEATURED.map((p) => (
          <Blueprint key={p.slug} id={p.slug} className="grid scroll-mt-24 bg-ground md:grid-cols-2 lg:grid-cols-[3fr_2fr]">
            <a href={p.href} className={`flex items-center border-b border-divider md:border-b-0 md:border-r ${
              p.slug === "backscroll" ? "bg-[#fff6dc]" : "bg-white"
            }`}>
              <Image src={p.image} width={p.width} height={p.height} alt={p.alt}
                priority={p.slug === "backscroll"} quality={92}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 644px" className="h-auto w-full" />
            </a>
            <div className="flex flex-col justify-center gap-4 p-5 lg:p-7">
              <div className="flex items-center gap-3">
                <Image src={`/tools/${p.slug}.png`} alt="" width={46} height={46} />
                <div>
                  <Kicker className="tracking-label">{p.status}</Kicker>
                  <h2 className="font-heading text-4xl font-semibold">
                    <a className="hover:text-steel-700" href={p.href}>{p.title}</a>
                  </h2>
                </div>
              </div>
              <p className="text-[15px] leading-relaxed text-neutral-700">{p.body}</p>
              <p className="text-sm font-medium">{p.pricing}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                {p.actions.map(([label, path], index) => (
                  <a key={path} href={p.href + path} className={index === 0
                    ? "inline-flex items-center gap-2 bg-steel-900 px-4 py-3 text-sm font-medium text-ground hover:bg-steel-700"
                    : "text-sm font-medium text-steel-700 underline underline-offset-4 hover:text-steel-900"}>
                    {label}{index === 0 && <ArrowUpRight size={16} aria-hidden />}
                  </a>
                ))}
              </div>
              <p className="border-t border-divider pt-4 text-[13px] leading-relaxed text-neutral-700">{p.note}</p>
            </div>
          </Blueprint>
        ))}
      </section>

      <InlineAd />
      <section id="open-source" className="scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-4xl font-semibold">Open source</h2>
          <Kicker className="text-steel-700">{HIGHLIGHTS.length + REPOS.length} public projects</Kicker>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {HIGHLIGHTS.map((repo) => (
            <Blueprint key={repo.slug} id={repo.slug} className="flex scroll-mt-24 flex-col">
              <Link href={repo.overview}>
                <Image src={repo.print} alt={repo.title} width={1200} height={420}
                  sizes="(max-width: 767px) 100vw, 528px" className="h-auto w-full border-b border-divider" />
              </Link>
              <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Image src={repo.logo} alt="" width={44} height={44} className="object-contain" />
                  <h3 className="font-heading text-3xl font-semibold">{repo.title}</h3>
                  <span className="ml-auto text-xs">{repo.license}</span>
                </div>
                <p className="text-sm leading-relaxed text-neutral-700">{repo.body}</p>
                <div className="mt-auto flex flex-wrap items-center gap-5 text-sm font-medium text-steel-700">
                  <Link href={repo.overview} className="underline underline-offset-4">{repo.action} ↗</Link>
                  {repo.slug === "tide" && <a className="underline underline-offset-4" href="#sudoku">Sudoku ↓</a>}
                  <a href={repo.href} className="inline-flex items-center gap-2 hover:underline">
                    <Github size={16} aria-hidden /> <span className="sr-only">{repo.title} on </span>GitHub ↗
                  </a>
                </div>
              </div>
            </Blueprint>
          ))}
          {REPOS.map((repo) => (
            <a key={repo.slug} id={repo.slug} href={repo.href}
              className="group flex scroll-mt-24 items-start gap-4 border border-divider p-5 transition-colors hover:bg-surface md:p-6">
              <Image src={repo.logo} width={48} height={48} alt="" className="shrink-0" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-x-3">
                  <h3 className="font-heading text-2xl font-semibold group-hover:text-steel-700">{repo.title}</h3>
                  <span className="text-xs">{repo.license}</span>
                  <ArrowUpRight className="ml-auto" size={18} aria-hidden />
                </div>
                <p className="mt-2 text-sm leading-relaxed">{repo.body}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="utilities" className="scroll-mt-24">
        <h2 className="mb-6 font-heading text-4xl font-semibold">Utilities</h2>
        <Blueprint className="grid gap-px bg-divider md:grid-cols-2">
          {UTILITIES.map(({ slug, title, href, icon: Icon, body, status }) => (
            <Link key={slug} id={slug} href={href} className="group scroll-mt-24 bg-ground p-6 hover:bg-surface">
              <div className="mb-4 flex items-center justify-between">
                <Icon className="h-12 w-12 bg-steel-900 p-2.5 text-ground" aria-hidden />
                <Kicker>{status}</Kicker>
              </div>
              <h3 className="flex items-center justify-between font-heading text-2xl font-semibold group-hover:text-steel-700">
                {title}<ArrowUpRight size={18} aria-hidden />
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{body}</p>
            </Link>
          ))}
        </Blueprint>
      </section>

      <InlineAd />
      <section id="products" className="scroll-mt-24">
        <h2 className="mb-6 font-heading text-4xl font-semibold">Products</h2>
        <SudokuFeature />
        <div className="mt-7 grid gap-7 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <Blueprint key={p.slug} id={p.slug} className="flex scroll-mt-24 flex-col">
              <div className="relative aspect-[3/2] bg-steel-900">
                <Image src={p.image} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 525px" className="object-contain" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="flex items-center gap-3 font-heading text-3xl font-semibold">
                  <Image src={p.logo} width={40} height={40} alt="" />{p.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-700">{p.body}</p>
                {p.note && <p className="text-xs text-neutral-600">{p.note}</p>}
                <div className="mt-auto flex flex-wrap gap-5 pt-3 text-sm text-steel-700">
                  <a href={p.href} className="hover:underline">Visit {p.title} ↗</a>
                  <Link href={`/work/${p.slug}`} className="underline underline-offset-4">Read the case study</Link>
                </div>
              </div>
            </Blueprint>
          ))}
        </div>
      </section>
    </div>
  );
}
