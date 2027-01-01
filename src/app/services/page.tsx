import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClaimsPreview, ClientQuote } from "@/components/brand/client-proof";
import { InlineAd } from "@/components/inline-ad";
import { Blueprint, Kicker, PrimaryCta } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { AI_SUPPORT, BLUEGRASS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Services | Software, AI and Product Development",
  description: "Work directly with Wes Huber to launch a web or mobile app, repair an existing system or build an AI feature. White-label engineering for agencies.",
  alternates: { canonical: "/services" },
};

const PROJECTS = [
  {
    id: "product-engineering", title: "Launch a product",
    body: "Start with one task a customer needs to finish. We design the screens, build the backend and put a working version in your hands before release.",
    example: "For Bluegrass, an appraiser submits an inspection, an adjuster reviews it and a client checks the same claim.",
    link: "See the claims platform", href: BLUEGRASS.href,
  },
  {
    id: "rescue", title: "Fix an existing system",
    body: "Show us the bug that keeps coming back or the release your team is afraid to ship. We reproduce the failure and trace it through the code.",
    example: "You get a fix, a test that catches the original failure and a plan to roll back if the release goes wrong.",
    link: "Describe the problem", href: "/contact?topic=rescue",
  },
  {
    id: "ai-engineering", title: "Add an AI feature",
    body: "Give the assistant a specific job. We connect it to your data, define which actions need approval and test what happens when it can’t finish the task.",
    example: "For TechInnovators, the assistant can explain how to use a license key. Sending a replacement requires account verification.",
    link: "Explore voice and chat", href: AI_SUPPORT.href,
  },
];

const SPECIALTIES = [
  { id: "mobile-apps", title: "Mobile apps", body: "We build and maintain iOS and Android apps, from the first prototype through store review and updates.", label: "See TrickBook", href: "/work/trick-book" },
  { id: "white-label", title: "White-label engineering", body: "Your agency keeps the client relationship. We agree on access, confidentiality and how to work under your brand before the first handoff.", label: "Discuss an agency project", href: "/contact?topic=agency" },
  { id: "blockchain", title: "Blockchain development", body: "We build wallet integrations, smart contracts and tools to inspect on-chain data. Explore our open-source Cardano dashboard and API.", label: "See Basilisk", href: "/tools#basilisk" },
  { id: "brand-marketing", title: "Brand, marketing and sales", body: "Kat helps define who the product is for and how to introduce it. Tripp works with customers, resellers and partners to bring it to market.", label: "Meet the team", href: "/about" },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-10 md:gap-20 md:px-10 md:py-16">
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h1 className="hero-enter text-balance font-heading text-5xl font-semibold leading-[1.02] md:text-7xl">
            What do you need your software <span className="text-steel-700">to do?</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-neutral-700">
            Work directly with Wes Huber to launch an app, fix a system you depend on or put AI to work on a specific task.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <PrimaryCta href="/contact" className="bg-steel-700 hover:bg-steel-900">Talk to Wes</PrimaryCta>
            <a href="#white-label" className="text-sm font-medium text-steel-700 underline underline-offset-4">For agencies</a>
          </div>
        </div>
        <Link href={BLUEGRASS.href} className="hero-enter hero-panel group relative block bg-steel-900 text-ground">
          <ClaimsPreview />
          <div className="flex items-center justify-between gap-3 px-[7%] pb-7">
            <div>
              <Kicker className="text-steel-300">{BLUEGRASS.review.org}</Kicker>
              <p className="mt-1 font-heading text-2xl font-semibold group-hover:underline sm:text-3xl">Three portals, live in six months.</p>
            </div>
            <ArrowUpRight aria-hidden className="shrink-0" />
          </div>
        </Link>
      </div>
      <section aria-label="Engineering services" className="grid gap-9 md:grid-cols-3 md:gap-7">
        {PROJECTS.map((project, i) => (
          <div key={project.id} id={project.id} className="flex scroll-mt-24 flex-col items-start gap-4 border-t-2 border-steel-700 pt-4">
            <Kicker className="text-steel-700">0{i + 1}</Kicker>
            <h2 className="font-heading text-3xl font-semibold leading-tight">{project.title}</h2>
            <p className="leading-relaxed">{project.body}</p>
            <p className="text-[15px] leading-relaxed text-neutral-700">{project.example}</p>
            <Link href={project.href} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-steel-700 hover:underline">
              {project.link} <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        ))}
      </section>
      <section className="bg-steel-900 p-6 text-ground md:p-10">
        <Kicker className="text-steel-300">Working together</Kicker>
        <h2 className="mt-3 font-heading text-4xl font-semibold">Start with a plan, a release or ongoing help.</h2>
        <div className="mt-8 grid gap-6 leading-relaxed md:grid-cols-3">
          <p><strong>Scope sprint.</strong> Leave with a first release plan, an architecture and a budget. We agree on a fee up front.</p>
          <p><strong>Project build.</strong> Agree on what ships and when. Review working software along the way and approve changes to cost or scope.</p>
          <p><strong>Retainer.</strong> Reserve engineering time for fixes and new features. Set priorities, capacity and notice terms together.</p>
        </div>
      </section>
      <InlineAd />
      <section>
        <h2 className="mb-7 font-heading text-4xl font-semibold">Specialist support</h2>
        <Blueprint className="grid gap-px bg-divider md:grid-cols-2">
          {SPECIALTIES.map((s) => (
            <div key={s.id} id={s.id} className="scroll-mt-24 bg-ground p-6 md:p-8">
              <h3 className="font-heading text-2xl font-semibold">{s.title}</h3>
              <p className="my-3 leading-relaxed text-neutral-700">{s.body}</p>
              <Link className="text-sm font-medium text-steel-700 underline underline-offset-4" href={s.href}>{s.label} ↗</Link>
            </div>
          ))}
        </Blueprint>
      </section>
      <div className="grid items-center justify-items-start gap-8 md:grid-cols-[1fr_auto] md:gap-16">
        <ClientQuote review={AI_SUPPORT.review} />
        <PrimaryCta href="/contact" className="bg-steel-700 hover:bg-steel-900">Talk to Wes</PrimaryCta>
      </div>
    </div>
  );
}
