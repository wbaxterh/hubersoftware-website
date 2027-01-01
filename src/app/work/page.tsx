import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClaimsPreview } from "@/components/brand/client-proof";
import { SudokuFeature } from "@/components/brand/sudoku-feature";
import { InlineAd } from "@/components/inline-ad";
import { Kicker, PrimaryCta } from "@/components/brand/datum";
import { Reveal } from "@/components/brand/reveal";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { AI_SUPPORT, BLUEGRASS, HELIO, TRICKBOOK } from "@/lib/products";

export const metadata: Metadata = {
  title: "Work | Products and Client Platforms",
  description: "See the Bluegrass claims platform, AI support for TechInnovators and three products we run ourselves: Helio, TrickBook and Sudoku.",
  alternates: { canonical: "/work" },
};

const CASES = [
  {
    ...BLUEGRASS,
    title: "Three portals. One claims platform.",
    summary: "In six months we brought inspections, review and client updates into one system. Each person sees the same claim through a portal built for their role.",
    note: "Bluegrass claims dashboard",
  },
  {
    ...AI_SUPPORT,
    title: "One support platform for calls and chat.",
    summary: "We built an assistant that can explain how to activate software or help recover a lost key. Only one of those requests needs an account lookup.",
  },
];

const PRODUCTS = [
  { ...HELIO, href: "/work/helio", note: HELIO.demoLabel },
  { ...TRICKBOOK, href: "/work/trick-book", note: "TrickBook homepage" },
];

export default function WorkPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-10 md:gap-20 md:px-10 md:py-16">
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }])} />
      <section>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
          <h1 className="hero-enter text-balance font-heading text-5xl font-semibold leading-none md:text-7xl">
            Built for <span className="text-steel-700">our clients.</span>
          </h1>
          <a href="#products" className="pb-1 text-sm font-medium text-steel-700 underline underline-offset-4">Skip to our products ↓</a>
        </div>
        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
          {CASES.map((study) => (
            <Link key={study.href} href={study.href} className="group flex flex-col items-start">
              {study.href === BLUEGRASS.href ? <ClaimsPreview /> : (
                <div className="image-frame aspect-[4/3] w-full">
                  <Image src={study.card} alt={study.previewAlt} width={800} height={600} className="w-full" priority />
                </div>
              )}
              <p className="mt-2 text-xs text-neutral-700">{study.note}</p>
              <Kicker className="mt-6 text-steel-700">{study.review.org}</Kicker>
              <h2 className="mt-2 text-balance font-heading text-4xl font-semibold leading-[1.1] group-hover:text-steel-700 md:text-[42px]">{study.title}</h2>
              <p className="my-4 leading-relaxed text-neutral-700">{study.summary}</p>
              <span className="mt-auto border-b border-steel-700 pb-1 text-sm font-semibold text-steel-700">Read the case study ↗</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-5 bg-steel-900 p-7 text-ground md:p-10">
        <h2 className="text-balance font-heading text-3xl font-semibold md:text-4xl">Have a similar project in mind?</h2>
        <PrimaryCta href="/contact" className="bg-white text-steel-900 hover:bg-steel-100">Talk to Wes</PrimaryCta>
      </div>
      <section id="products" className="scroll-mt-24">
        <h2 className="mb-8 font-heading text-4xl font-semibold leading-tight md:text-5xl">Products we own and operate.</h2>
        <div className="mb-10 grid gap-12 md:grid-cols-2 md:gap-8">
          {PRODUCTS.map((product) => (
            <Reveal key={product.href}>
              <Link href={product.href} className="group block">
                <div className="image-frame relative aspect-[4/3]">
                  <Image src={product.card} alt={product.previewAlt} fill sizes="(min-width:768px) 510px, 95vw" />
                </div>
                <p className="mt-2 text-xs text-neutral-700">{product.note}</p>
                <h3 className="mt-5 flex items-center gap-3 font-heading text-3xl font-semibold group-hover:text-steel-700">
                  <Image src={product.logo} width={32} height={32} alt="" /> {product.name} ↗
                </h3>
                <p className="mt-3 leading-relaxed text-neutral-700">{product.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <InlineAd className="my-14" />
        <SudokuFeature />
      </section>
    </div>
  );
}
