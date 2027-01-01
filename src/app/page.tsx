import { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Blueprint,
  PrimaryCta,
  SecondaryCta,
  SectionHeader,
} from "@/components/brand/datum";
import { ArrowUpRight } from "lucide-react";
import { HuberMark } from "@/components/brand/logo";
import { ClientReviews } from "@/components/brand/client-reviews";
import { UPWORK_PROFILE_URL } from "@/lib/stats";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/brand/reveal";
import { AI_SUPPORT, HELIO, SUDOKU, TRICKBOOK } from "@/lib/products";
import { TEAM } from "@/lib/team";
import { InlineAd } from "@/components/inline-ad";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | ${SITE.tagline}` },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const SERVICES = [
  ["product-engineering", "Launch a product", "Build a first release for the web or mobile."],
  ["ai-engineering", "Add AI to your software", "Connect voice and chat to your data and tools."],
  ["white-label", "Extend your agency", "Bring in engineers under your own brand."],
] as const;

const WORK: Array<{
  kicker: string;
  title: string;
  href: string;
  logo?: string;
  body: string;
  image: string;
  alt: string;
  imageNote?: string;
}> = [
  {
    kicker: "OUR PRODUCT",
    title: "Helio",
    href: "/work/helio",
    logo: HELIO.logo,
    body: "HLink reads factory equipment. HView helps a shift lead trace a stopped mill back to a spindle alarm and see what changed before it stopped.",
    image: HELIO.card,
    alt: HELIO.previewAlt,
    imageNote: HELIO.demoLabel,
  },
  {
    kicker: "OUR PRODUCT",
    title: TRICKBOOK.name,
    href: "/work/trick-book",
    logo: TRICKBOOK.logo,
    body: TRICKBOOK.summary,
    image: TRICKBOOK.card,
    alt: TRICKBOOK.previewAlt,
  },
  {
    kicker: "CLIENT PLATFORM",
    title: AI_SUPPORT.name,
    href: AI_SUPPORT.href,
    body: AI_SUPPORT.summary,
    image: AI_SUPPORT.card,
    alt: AI_SUPPORT.previewAlt,
    imageNote: AI_SUPPORT.note,
  },
];

const FOUNDER = TEAM[0];

const BLUEGRASS_REVIEW = {
  quote: "He was responsive to feedback and willing to put in long hours when production issues came up.",
  name: "Cody Underwood",
  org: "Bluegrass Damage Appraisal",
  href: "/work/bluegrass-damage-appraisal",
};
const WEBSITE_REVIEW = {
  quote: "Wes has fantastic web development skills and web development knowledge. I am happy with his work on both my websites.",
  name: "Verified client",
  org: "Two website builds",
};

const REVIEWS = [
  {
    ...BLUEGRASS_REVIEW,
    quote: `Wes built out a substantial full-stack platform over a six-month engagement, including backend API, three user portals, AWS infrastructure, and CI/CD pipelines. ${BLUEGRASS_REVIEW.quote}`,
  },
  { ...WEBSITE_REVIEW, href: undefined },
];

const HERO_REVIEWS = [
  { ...AI_SUPPORT.review, href: AI_SUPPORT.href },
  BLUEGRASS_REVIEW,
  { ...WEBSITE_REVIEW, href: UPWORK_PROFILE_URL },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-5 py-10 md:px-10 md:py-16">
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-5 md:gap-6">
            <h1 className="hero-title font-heading text-[clamp(2.5rem,14vw,5.5rem)] font-semibold leading-[1.02] lg:text-[min(7vw,5.125rem)]">
              {SITE.taglineLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && " "}
                  <span className="hero-line"><span>{line}</span></span>
                </Fragment>
              ))}
            </h1>
            <p className="hero-enter hero-lede max-w-md text-lg leading-relaxed text-neutral-700">
              We build web apps, mobile apps and AI systems for founders and
              agencies. Work directly with the three Hubers, from your first
              prototype to launch.
            </p>
            <div className="hero-enter hero-actions flex flex-wrap items-center gap-3">
              <PrimaryCta href="/contact" className="bg-steel-700 px-5">Talk to Wes</PrimaryCta>
              <SecondaryCta href="/work">See our work</SecondaryCta>
            </div>
          </div>

          <aside aria-labelledby="founder-title" className="hero-enter hero-panel bg-steel-900 text-ground md:max-lg:grid md:max-lg:grid-cols-2">
            <div className="relative isolate flex flex-col justify-center overflow-hidden p-6 lg:p-8">
              <div className="pointer-events-none absolute -right-12 -top-10 -z-10 opacity-[0.07]">
                <HuberMark size={310} variant="inverse" decorative />
              </div>
              <h2 id="founder-title" className="text-balance font-heading text-3xl font-semibold leading-[1.05] sm:text-4xl lg:text-[42px]">
                The founder conducts your code.
              </h2>
              <div className="mt-6 flex items-center gap-4 sm:gap-5">
                <Image src={FOUNDER.image} alt="" width={96} height={96} priority
                  className="size-20 shrink-0 rounded-full object-cover lg:size-24" />
                <div>
                  <p className="font-heading text-2xl font-semibold">{FOUNDER.name}</p>
                  <p className="text-sm text-steel-300 sm:text-base">Founder &amp; lead engineer</p>
                  <p className="mt-1 text-sm sm:text-base">10+ years building software</p>
                </div>
              </div>
            </div>
            <ClientReviews reviews={HERO_REVIEWS} />
          </aside>
        </div>
      </section>

      <section aria-label="Services" className="border-y border-divider bg-surface">
        <div className="mx-auto grid max-w-6xl divide-y divide-divider px-5 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-10">
          {SERVICES.map(([id, title, body]) => (
            <Link key={id} href={`/services#${id}`} className="group py-6 md:px-6 md:first:pl-0 md:last:pr-0">
              <h2 className="flex items-center justify-between gap-2 font-heading text-2xl font-semibold group-hover:text-steel-700">
                {title} <ArrowUpRight className="shrink-0 text-steel-700" size={18} aria-hidden />
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{body}</p>
            </Link>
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
              <Blueprint className="image-frame relative aspect-[4/3]">
                <Image
                  src={w.image}
                  alt={w.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </Blueprint>
              <div className="flex flex-col gap-2">
                <div className="font-heading text-[10px] font-semibold tracking-kicker text-steel-700">
                  {w.kicker}
                </div>
                <h3 className="flex items-center gap-2 font-heading text-2xl leading-tight transition-colors group-hover:text-steel-700">
                  {w.logo && <Image src={w.logo} width={24} height={24} alt="" />}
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
        <a href={`${SUDOKU.url}#play`} className="group mt-9 flex flex-wrap items-center gap-4 border-y border-divider py-5">
          <Image src={SUDOKU.logo} width={40} height={40} alt="" />
          <div className="min-w-[min(100%,12rem)] flex-1">
            <h3 className="font-heading text-2xl font-semibold">Sudoku by Huber Software</h3>
            <p className="text-sm text-neutral-700">30 puzzles generated with MoonBit. Play free without signing in.</p>
          </div>
          <span className="text-sm font-semibold text-steel-700 underline-offset-4 group-hover:underline">Play Sudoku ↗</span>
        </a>
        <InlineAd className="mt-14" />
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
        <Blueprint className="mt-12 grid gap-px bg-divider md:grid-cols-[3fr_2fr]">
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
                {r.href ? (
                  <Link href={r.href} className="mt-1 inline-flex items-center gap-1 text-sm text-steel-700 underline underline-offset-4">
                    {r.org} <ArrowUpRight size={14} aria-hidden />
                  </Link>
                ) : (
                  <div className="mt-1 text-[13px] text-neutral-600">{r.org}</div>
                )}
              </div>
            </div>
          ))}
        </Blueprint>
        <p className="mt-5 text-[13.5px] text-neutral-600">
          Excerpts from client reviews on{" "}
          <a
            href={UPWORK_PROFILE_URL}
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
            Tell us about your project
          </PrimaryCta>
        </Reveal>
      </section>
    </div>
  );
}
