import { Metadata } from "next";
import Image from "next/image";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { UPWORK_PROFILE_URL } from "@/lib/stats";

export const metadata: Metadata = {
  title: "Bluegrass Damage Appraisal Case Study | Claims Platform on AWS",
  description:
    "A claims platform delivered over six months, with one backend API, portals for appraisers, adjusters and clients, and AWS infrastructure with automated deployments.",
  alternates: { canonical: "/work/bluegrass-damage-appraisal" },
};

const FACTS = [
  ["ENGAGEMENT", "Six months, fixed price"],
  ["SHAPE", "One API, three portals"],
  ["INFRASTRUCTURE", "AWS with CI/CD pipelines"],
  ["REVIEW", "Client review on Upwork"],
];

const STACK = ["NEXT.JS", "NODE", "AWS", "CI/CD", "WEWEB", "XANO"];

export default function BluegrassCaseStudy() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-5 py-20 md:px-10 md:py-24">
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: "Bluegrass Damage Appraisal", path: "/work/bluegrass-damage-appraisal" },
        ])}
      />
      {/* Header */}
      <div className="flex flex-col gap-6">
        <Kicker className="tracking-label">Case study / Client platform</Kicker>
        <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
          A claims platform with three portals, live in six months.
        </h1>
        <p className="max-w-2xl text-lg leading-[1.7] text-neutral-700">
          Bluegrass Damage Appraisal runs vehicle damage claims across
          appraisers, adjusters and end clients. The project brought those
          workflows into one system, with a separate portal for each role.
        </p>
      </div>

      <Blueprint className="relative aspect-[16/10]">
        <Image
          src="/work/bluegrass-claims.webp"
          alt="Bluegrass Damage Appraisal admin portal: the claims management table"
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover object-top"
          priority
        />
      </Blueprint>

      {/* Facts strip */}
      <Blueprint className="grid gap-px bg-divider sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1.5 bg-ground px-6 py-5">
            <div className="font-heading text-[10px] font-semibold tracking-kicker text-neutral-600">
              {k}
            </div>
            <div className="text-[14.5px] font-medium">{v}</div>
          </div>
        ))}
      </Blueprint>

      {/* Narrative */}
      <div className="flex flex-col gap-10 text-[16px] leading-[1.75] text-neutral-700">
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            The problem
          </h2>
          <p>
            Each claim moves between people with different responsibilities.
            Appraisers need to capture inspections, adjusters need to review
            them, and clients need status updates. The platform needed to
            support those handoffs without maintaining separate copies of
            the same claim.
          </p>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            The build
          </h2>
          <p className="mb-4">
            We scoped the architecture first: one backend API as the single
            source of truth, and three separate portals shaped around how each
            role works. Appraisers get scheduling and inspection
            capture. Adjusters get review queues and decisions. Clients get
            status without phone calls.
          </p>
          <p>
            The work included AWS infrastructure, CI/CD pipelines and a
            staging environment the client could review during the build.
            That deployment setup also supported fixes after launch.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {STACK.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            The delivery
          </h2>
          <p>
            The six-month engagement delivered the backend, three portals
            and deployment infrastructure at a fixed price. Handoff included
            both repositories, their commit history and a delivery summary.
            The client&apos;s review is below.
          </p>
        </div>

        <figure className="flex flex-col gap-3">
          <Blueprint className="relative aspect-[16/10]">
            <Image
              src="/work/bluegrass-live.webp"
              alt="The production sign in page at app.bluegrass.claims"
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover object-top"
            />
          </Blueprint>
          <figcaption className="text-[13px] text-neutral-600">
            The production sign in at app.bluegrass.claims.
          </figcaption>
        </figure>
      </div>

      {/* The review, verbatim */}
      <Blueprint className="flex flex-col gap-6 bg-neutral-100 p-8 md:p-10">
        <Kicker>The client review, verbatim</Kicker>
        <blockquote className="font-heading text-2xl font-semibold leading-normal">
          &ldquo;Wes built out a substantial full-stack platform over a
          six-month engagement, including backend API, three user portals, AWS
          infrastructure, and CI/CD pipelines. He was responsive to feedback
          and willing to put in long hours when production issues came up.
          Communication was generally clear throughout the project.&rdquo;
        </blockquote>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium">Cody Underwood</div>
            <div className="mt-1 text-[13px] text-neutral-600">
              Bluegrass Damage Appraisal
            </div>
          </div>
          <a
            href={UPWORK_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13.5px] text-steel-700 underline underline-offset-4 hover:text-steel-800"
          >
            Read the review on Upwork
          </a>
        </div>
      </Blueprint>

      {/* CTA */}
      <div className="flex flex-wrap items-center justify-between gap-8 border-t border-divider pt-10">
        <p className="max-w-md text-base leading-[1.7] text-neutral-700">
          Building a platform with several user roles, or untangling one
          that already exists? Tell us where you need help.
        </p>
        <PrimaryCta href="/contact">Book a call</PrimaryCta>
      </div>
    </div>
  );
}
