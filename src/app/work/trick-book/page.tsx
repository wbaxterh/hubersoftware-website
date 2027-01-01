import { Metadata } from "next";
import Image from "next/image";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { TRICKBOOK } from "@/lib/products";
import { InlineAd } from "@/components/inline-ad";

export const metadata: Metadata = {
  title: "TrickBook Case Study | An Action-Sports App We Build and Run",
  description: TRICKBOOK.summary,
  alternates: { canonical: "/work/trick-book" },
};

const FACTS = [
  ["Mapped spots", TRICKBOOK.mappedSpots],
  ["Tricks tracked", TRICKBOOK.tricks],
  ["TrickLists", TRICKBOOK.lists],
  ["Riders", TRICKBOOK.riders],
  ["Trickipedia entries", TRICKBOOK.entries],
];

const GALLERY = [
  {
    title: "Pick a trick. Keep score.",
    body: "A rider can go from watching a tutorial to adding the trick to a list for Saturday. Each landing fills in the progress bar. Snowboarders can ask Kaori what to try next, based on what they already ride.",
    screens: [["trickipedia", "Trick tutorials and difficulty levels"], ["tricklists", "Lists with landed progress bars"], ["homies", "Messages with friends and Kaori"]],
  },
  {
    title: "Plan a day in a new city.",
    body: "Find a park on the map, check the local shop directory for gear and see if there’s a contest or film premiere nearby.",
    screens: [["spots", "Spot map with clustered pins"], ["shops", "Local skate shop directory"], ["events", "Contests and premieres"]],
  },
  {
    title: "Share the clip that took all day.",
    body: "Post a make to the crew’s feed, look up a favorite pro or settle in for a full film on The Couch.",
    screens: [["feed", "Session clips in The Feed"], ["pros", "Pro rider directory"], ["couch", "Films on The Couch"]],
  },
] as const;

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
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-5 pb-20 pt-10 md:px-10 md:pb-24 md:pt-14">
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: TRICKBOOK.name, path: "/work/trick-book" },
        ])}
      />
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Image src={TRICKBOOK.logo} width={56} height={56} alt="" />
          <Kicker className="tracking-label">TrickBook / Our product</Kicker>
        </div>
        <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
          From “I want to try that” to “I landed it.”
        </h1>
        <p className="max-w-2xl text-lg leading-[1.7] text-neutral-700">
          {TRICKBOOK.summary}
        </p>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <a className="button-motion bg-steel-900 px-5 py-3 text-white hover:bg-steel-700" href={TRICKBOOK.appStore}>App Store ↗</a>
          <a className="button-motion bg-steel-900 px-5 py-3 text-white hover:bg-steel-700" href={TRICKBOOK.googlePlay}>Google Play ↗</a>
        </div>
        <figure className="mt-2">
          <a href={TRICKBOOK.preview} target="_blank" rel="noopener noreferrer"
            className="group block text-sm text-steel-700">
            <Image
              src={TRICKBOOK.preview}
              alt={TRICKBOOK.previewAlt}
              width={2640}
              height={1760}
              quality={92}
              sizes="(max-width: 1024px) 100vw, 944px"
              className="h-auto w-full"
              priority
            />
            <span className="mt-3 block text-right underline underline-offset-4 group-hover:text-steel-900">
              Open full-size website screenshot ↗
            </span>
          </a>
        </figure>
      </div>

      <section>
        <Kicker className="mb-4">TrickBook in numbers / December 29, 2026</Kicker>
      <Blueprint className="grid gap-px bg-divider grid-cols-2 md:grid-cols-5">
        {FACTS.map(([k, v]) => (
          <div key={k} className="flex flex-col-reverse justify-end gap-1.5 bg-steel-900 px-4 py-5 text-ground max-md:last:col-span-2">
            <div className="text-sm">
              {k}
            </div>
            <div className="font-heading text-4xl font-semibold">{v}</div>
          </div>
        ))}
      </Blueprint>
      </section>

      <InlineAd />
      {GALLERY.map(({title, body, screens}) => (
        <section key={title}>
          <h2 className="font-heading text-4xl font-semibold">{title}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-neutral-700">{body}</p>
          <div className="mt-6 flex snap-x gap-5 overflow-x-auto bg-surface p-5 sm:grid sm:grid-cols-3">
            {screens.map(([id, caption]) => (
              <a key={id} href={`/work/tb-${id}.webp`} target="_blank" rel="noopener noreferrer"
                className="w-4/5 shrink-0 snap-center text-sm hover:underline sm:w-auto">
                <Image src={`/work/tb-${id}.webp`} width={640} height={1385} sizes="(max-width:640px) 75vw, 260px"
                  alt="" className="mb-3 w-full rounded-2xl" />
                {caption} ↗
              </a>
            ))}
          </div>
        </section>
      ))}

      <div className="flex flex-col gap-10 text-[16px] leading-[1.75] text-neutral-700">
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            One product across web, iOS and Android
          </h2>
          <p>
            Wes founded, designed and built TrickBook. We maintain the React Native
            apps, the Next.js site and the Express and MongoDB backend on AWS.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {STACK.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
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
        <PrimaryCta href="/contact?topic=product" className="ml-auto bg-steel-700 hover:bg-steel-900">
          Discuss an app
        </PrimaryCta>
      </div>
    </div>
  );
}
