import { Metadata } from "next";
import Image from "next/image";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { TRICKBOOK } from "@/lib/products";

export const metadata: Metadata = {
  title: "TrickBook Case Study | An Action-Sports App We Build and Run",
  description: TRICKBOOK.summary,
  alternates: { canonical: "/work/trick-book" },
};

const FACTS = [
  ["ROLE", "Founder, designer, engineer"],
  ["DISTRIBUTION", "App Store and Google Play"],
  ["SPOT MAP", `${TRICKBOOK.mappedSpots} locations`],
  ["AI COACH", "Kaori"],
];

const STACK = [
  "REACT NATIVE",
  "NEXT.JS",
  "EXPRESS",
  "MONGODB",
  "AWS",
  "STRIPE",
];

export default function TrickBookCaseStudy() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-5 py-20 md:px-10 md:py-24">
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: TRICKBOOK.name, path: "/work/trick-book" },
        ])}
      />
      <div className="flex flex-col gap-6">
        <Kicker className="tracking-label">Case study / Our product</Kicker>
        <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
          Built for the next session.
        </h1>
        <p className="max-w-2xl text-lg leading-[1.7] text-neutral-700">
          {TRICKBOOK.summary}
        </p>
      </div>

      <Blueprint className="relative aspect-[16/10]">
        <Image
          src="/work/trick-book.webp"
          alt="TrickBook website preview"
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover object-top"
          priority
        />
      </Blueprint>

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

      <div className="flex flex-col gap-10 text-[16px] leading-[1.75] text-neutral-700">
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            What it is
          </h2>
          <p>
            TrickBook brings trick tutorials, progression tracking and a map
            of {TRICKBOOK.mappedSpots} spots together with events, shops and
            riding media. The product includes React Native apps on both
            stores, a Next.js website and an Express and MongoDB backend on AWS.
          </p>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            Kaori, the AI coach
          </h2>
          <p>
            Kaori helps riders work through tricks and plan what to try next.
            The coaching sits alongside the tutorials and progression tools,
            so a rider can move from a question to something to practice.
            The product site has the current feature details and app downloads.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {STACK.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            What we bring to client work
          </h2>
          <p>
            We handle the app, backend, store releases and ongoing product
            work. Running the product ourselves keeps us close to the
            maintenance and distribution work that continues after a launch.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 border-t border-divider pt-10">
        <a
          href={TRICKBOOK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[15px] text-steel-700 underline underline-offset-4 hover:text-steel-800"
        >
          Visit thetrickbook.com
        </a>
        <PrimaryCta href="/contact" className="ml-auto">
          Book a call
        </PrimaryCta>
      </div>
    </div>
  );
}
