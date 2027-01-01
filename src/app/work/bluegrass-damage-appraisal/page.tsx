import { Metadata } from "next";
import { ArrowRight, ClipboardCheck, FileSearch, MonitorCheck } from "lucide-react";
import { ClaimsPreview, ClientQuote } from "@/components/brand/client-proof";
import { Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { BLUEGRASS } from "@/lib/products";
import { InlineAd } from "@/components/inline-ad";

export const metadata: Metadata = {
  title: "Bluegrass Damage Appraisal Case Study | Claims Platform on AWS",
  description: "A claims platform delivered over six months, with one backend API, portals for appraisers, adjusters and clients, and AWS infrastructure with automated deployments.",
  alternates: { canonical: BLUEGRASS.href },
};

const STEPS = [
  { role: "Appraiser", icon: ClipboardCheck, title: "Submit the inspection", body: "The appraiser schedules a vehicle inspection and records the damage on the claim." },
  { role: "Adjuster", icon: FileSearch, title: "Review the findings", body: "The adjuster opens the inspection from a review queue and records a decision." },
  { role: "Client", icon: MonitorCheck, title: "Check the status", body: "The client sees the updated status in their own portal without calling for an update." },
];

export default function BluegrassCaseStudy() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-10 md:gap-16 md:px-10 md:py-16">
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }, { name: BLUEGRASS.review.org, path: BLUEGRASS.href }])} />
      <div className="grid items-center gap-8 lg:grid-cols-[4fr_5fr]">
        <div className="flex flex-col items-start gap-5">
          <Kicker className="text-steel-700">{BLUEGRASS.review.org}</Kicker>
          <h1 className="text-balance font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
            A claims platform with three portals, <span className="text-steel-700">live in six months.</span>
          </h1>
          <p className="text-lg leading-relaxed text-neutral-700">
            Bluegrass needed appraisers, adjusters and clients to work from the same claim. We built a different view for each role, all backed by one API.
          </p>
          <PrimaryCta href="/contact?topic=product" className="bg-steel-700 hover:bg-steel-900">Discuss a similar project</PrimaryCta>
        </div>
        <a href={BLUEGRASS.card} target="_blank" rel="noopener noreferrer" className="group">
          <ClaimsPreview />
          <span className="mt-2 block text-right text-sm text-steel-700 underline underline-offset-4">Open full-size dashboard ↗</span>
        </a>
      </div>
      <ClientQuote review={BLUEGRASS.review} />
      <section>
        <h2 className="mb-7 font-heading text-4xl font-semibold">Follow one claim through the system.</h2>
        <ol className="grid gap-px bg-steel-700 md:grid-cols-3">
          {STEPS.map(({ role, icon: Icon, title, body }, i) => (
            <li key={role} className="relative bg-steel-900 p-7 text-ground">
              <Icon size={32} aria-hidden className="text-steel-300" />
              <Kicker className="mb-2 mt-6 text-steel-300">0{i + 1} / {role}</Kicker>
              <h3 className="font-heading text-2xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed">{body}</p>
              {i < STEPS.length - 1 && (
                <ArrowRight size={28} aria-hidden className="absolute -bottom-3.5 left-7 z-10 rotate-90 bg-steel-900 text-steel-300 md:-right-3.5 md:left-auto md:top-7 md:rotate-0" />
              )}
            </li>
          ))}
        </ol>
      </section>
      <InlineAd />
      <section className="grid gap-5 md:grid-cols-[1fr_2fr]">
        <h2 className="font-heading text-4xl font-semibold">What we handed over</h2>
        <div className="space-y-5 leading-relaxed text-neutral-700">
          <p>We delivered the API, three portals and AWS infrastructure at a fixed price. Bluegrass could review changes in a staging environment before we released them.</p>
          <p>The handoff included both code repositories, their commit history, automated deployment pipelines and a delivery summary.</p>
          <div className="flex flex-wrap gap-2">
            {["NEXT.JS", "NODE", "AWS", "CI/CD", "WEWEB", "XANO"].map((tool) => <Tag key={tool}>{tool}</Tag>)}
          </div>
        </div>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-divider pt-8">
        <p className="font-heading text-3xl font-semibold">Where does work get stuck between teams?</p>
        <PrimaryCta href="/contact" className="bg-steel-700 hover:bg-steel-900">Talk to Wes</PrimaryCta>
      </div>
    </div>
  );
}
