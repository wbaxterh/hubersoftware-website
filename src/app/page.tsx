import { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Blueprint,
  Kicker,
  PrimaryCta,
  SecondaryCta,
  SectionHeader,
} from "@/components/brand/datum";
import { STATS } from "@/lib/stats";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/brand/reveal";
import { HELIO, TRICKBOOK } from "@/lib/products";
import { TEAM } from "@/lib/team";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | ${SITE.tagline}` },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const CLIENTS = [
  "Bluegrass Damage Appraisal",
  "TechInnovators",
  "Interact Brands",
];

const WORK: Array<{
  kicker: string;
  title: string;
  href: string;
  label: string;
  body: string;
  image?: string;
  alt?: string;
  imageNote?: string;
}> = [
  {
    kicker: "OUR PRODUCT",
    title: "Helio",
    href: "/work/helio",
    label: "HELIO",
    body: HELIO.summary,
    image: HELIO.screens[0].image,
    alt: HELIO.screens[0].alt,
    imageNote: HELIO.demoLabel,
  },
  {
    kicker: "OUR PRODUCT",
    title: TRICKBOOK.name,
    href: "/work/trick-book",
    label: "TRICK BOOK APP",
    body: TRICKBOOK.summary,
    image: "/work/trick-book.webp",
    alt: "TrickBook website preview",
  },
  {
    kicker: "CLIENT PLATFORM",
    title: "Bluegrass Damage Appraisal",
    href: "/work/bluegrass-damage-appraisal",
    label: "CLAIMS PLATFORM",
    body: "A claims platform delivered over six months. One backend API, separate portals for appraisers, adjusters and clients, and AWS infrastructure with automated deployments.",
    image: "/work/bluegrass-claims.webp",
    alt: "Bluegrass Damage Appraisal admin portal: the claims management table",
  },
];

const REVIEWS = [
  {
    quote:
      "Wes built out a substantial full-stack platform over a six-month engagement, including backend API, three user portals, AWS infrastructure, and CI/CD pipelines. He was responsive to feedback and willing to put in long hours when production issues came up.",
    name: "Cody Underwood",
    org: "Bluegrass Damage Appraisal",
  },
  {
    quote:
      "Wes is a highly engaged and sharp developer who proactively analyzes systems and naturally looks for optimizations.",
    name: "Armando Farr",
    org: "TechInnovators",
  },
  {
    quote:
      "Wes has fantastic web development skills and web development knowledge. I am happy with his work on both my websites.",
    name: "Verified client",
    org: "Two website builds",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-16 md:px-10 md:pb-[88px] md:pt-[108px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-[72px]">
          <div className="flex flex-col gap-7">
            <Kicker className="hero-enter hero-eyebrow tracking-label">
              Product engineering &nbsp;/&nbsp; {SITE.locationLine}
            </Kicker>
            <h1 className="hero-title font-heading text-5xl font-semibold leading-[1.02] md:text-6xl lg:text-[82px]">
              {SITE.taglineLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && " "}
                  <span className="hero-line"><span>{line}</span></span>
                </Fragment>
              ))}
            </h1>
            <div className="hero-rule" aria-hidden="true" />
            <p className="hero-enter hero-lede max-w-lg text-lg leading-[1.7] text-neutral-700">
              We build software and help turn it into a business. Wes leads
              the engineering, Kat handles brand and marketing, and Tripp
              handles sales and partnerships. A family team in Long Beach,
              working directly with founders and agencies.
            </p>
            <div className="hero-enter hero-actions flex flex-wrap items-center gap-5">
              <PrimaryCta href="/contact">Book a call with Wes</PrimaryCta>
              <SecondaryCta href="/services">See what we do</SecondaryCta>
            </div>
          </div>

          <Blueprint className="hero-enter hero-panel flex flex-col divide-y divide-divider bg-divider">
            {STATS.map((s) => (
              <Link
                key={s.label}
                href={s.sourceUrl}
                className="flex flex-col gap-1.5 bg-ground px-6 py-6 transition-colors hover:bg-surface"
                {...(s.sourceUrl.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <div className="font-heading text-4xl font-semibold leading-none text-steel-700">
                  {s.value}
                </div>
                <div className="text-[13.5px] leading-snug text-neutral-600">
                  {s.label}
                </div>
              </Link>
            ))}
          </Blueprint>
        </div>
      </section>

      {/* Trusted by */}
      <section className="border-y border-divider bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-5 py-6 md:px-10">
          <span className="font-heading text-[10.5px] font-semibold uppercase tracking-kicker text-neutral-600">
            Client work
          </span>
          {CLIENTS.map((name, i) => (
            <span key={name} className="flex items-center gap-10">
              <span className="text-[15px] text-neutral-700">{name}</span>
              {i < CLIENTS.length - 1 && (
                <span className="hidden h-3.5 w-px bg-divider sm:block" />
              )}
            </span>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 md:px-10 md:py-24">
        <SectionHeader
          kicker="Selected work"
          title="Our products and client work."
        />
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {WORK.map((w, i) => (
            <Link key={w.title} href={w.href} data-reveal="" data-reveal-delay={i * 75} className="work-card group flex flex-col gap-4">
              {w.image ? (
                <Blueprint className="image-frame relative aspect-[4/3]">
                  <Image
                    src={w.image}
                    alt={w.alt ?? w.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={w.imageNote ? "bg-steel-900 object-contain" : "object-cover object-top"}
                  />
                </Blueprint>
              ) : (
                <Blueprint className="hatch flex aspect-[4/3] items-end p-4">
                  <span className="font-heading text-[10px] tracking-wordmark text-neutral-600">
                    {w.label}
                  </span>
                </Blueprint>
              )}
              <div className="flex flex-col gap-2">
                <div className="font-heading text-[10px] font-semibold tracking-kicker text-steel-700">
                  {w.kicker}
                </div>
                <h3 className="font-heading text-2xl leading-tight transition-colors group-hover:text-steel-700">
                  {w.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-neutral-700">
                  {w.body}
                </p>
                {w.imageNote && <p className="text-xs text-neutral-600">{w.imageNote}</p>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-steel-900 text-ground">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-24">
          <Reveal className="grid gap-4 md:grid-cols-[200px_1fr] md:items-end md:gap-12">
            <div className="font-heading text-[11px] font-semibold uppercase tracking-kicker text-steel-400">
              The team
            </div>
            <h2 className="max-w-xl font-heading text-3xl font-semibold leading-tight md:text-[40px]">
              You will know all three of us by name.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 75} className="flex flex-col gap-4">
                <Blueprint light className="image-frame relative aspect-square border-ground/20">
                  <div className="duotone absolute inset-0">
                    <Image
                      src={m.image}
                      alt={`Portrait of ${m.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Blueprint>
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading text-2xl">{m.name}</h3>
                  <div className="font-heading text-[10px] font-semibold tracking-kicker text-steel-400">
                    {m.role}
                  </div>
                  <p className="text-[14.5px] leading-[1.7] text-neutral-400">
                    {m.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 md:px-10 md:py-24">
        <SectionHeader kicker="In their words" title="What clients said." />
        <Blueprint className="mt-12 grid gap-px bg-divider md:grid-cols-3">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="flex flex-col justify-between gap-6 bg-ground p-8"
            >
              <p className="font-heading text-xl font-semibold leading-normal">
                {r.quote}
              </p>
              <div>
                <div className="text-sm font-medium">{r.name}</div>
                <div className="mt-1 text-[13px] text-neutral-600">{r.org}</div>
              </div>
            </div>
          ))}
        </Blueprint>
        <p className="mt-5 text-[13.5px] text-neutral-600">
          Excerpts from client reviews on{" "}
          <a
            href="https://www.upwork.com/freelancers/~01387050d017e0878f"
            target="_blank"
            rel="noopener noreferrer"
            className="text-steel-700 underline underline-offset-4"
          >
            Wes&apos;s Upwork profile
          </a>
          .
        </p>
      </section>

      {/* CTA band */}
      <section className="border-t border-divider bg-surface">
        <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-10 px-5 py-16 md:px-10 md:py-[88px]">
          <div className="flex max-w-xl flex-col gap-3.5">
            <h2 className="font-heading text-3xl font-semibold leading-tight md:text-[40px]">
              Tell us what you are trying to ship.
            </h2>
            <p className="text-base leading-[1.7] text-neutral-700">
              Start with a conversation with Wes. We will talk through the
              problem, what a useful first release looks like and whether
              we are a good fit.
            </p>
          </div>
          <PrimaryCta href="/contact" className="px-9 py-[18px] text-base">
            Book a call
          </PrimaryCta>
        </Reveal>
      </section>
    </div>
  );
}
