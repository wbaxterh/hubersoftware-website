import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Blueprint, Kicker } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { AI_SUPPORT, HELIO, TRICKBOOK } from "@/lib/products";

export const metadata: Metadata = {
  title: "Work | Products and Client Platforms",
  description:
    "A look at Helio, TrickBook, the Bluegrass claims platform and an AI support system. What we built, how it works and links to the products and client reviews.",
  alternates: { canonical: "/work" },
};

const STUDIES: Array<{
  kicker: string;
  title: string;
  href: string;
  logo?: string;
  summary: string;
  facts: string[];
  image: string;
  cardBackground?: string;
  alt: string;
  imageNote?: string;
}> = [
  {
    kicker: "OUR PRODUCT",
    title: "Helio",
    href: "/work/helio",
    logo: HELIO.logo,
    summary: HELIO.summary,
    facts: ["HLINK + HVIEW", "MACHINE MONITORING", HELIO.trial.toUpperCase()],
    image: HELIO.card,
    cardBackground: "bg-[#5254fb]",
    alt: HELIO.previewAlt,
    imageNote: HELIO.demoLabel,
  },
  {
    kicker: "OUR PRODUCT",
    title: TRICKBOOK.name,
    href: "/work/trick-book",
    logo: TRICKBOOK.logo,
    summary: TRICKBOOK.summary,
    facts: ["APP STORE", "GOOGLE PLAY", `${TRICKBOOK.mappedSpots} SPOTS`],
    image: TRICKBOOK.card,
    cardBackground: "bg-[#ffec38]",
    alt: TRICKBOOK.previewAlt,
  },
  {
    kicker: "CLIENT PLATFORM",
    title: "Bluegrass Damage Appraisal",
    href: "/work/bluegrass-damage-appraisal",
    summary:
      "A claims platform delivered over six months: one backend API, three user portals and AWS infrastructure with automated deployments.",
    facts: ["6 MONTHS", "3 PORTALS", "CLIENT REVIEW"],
    image: "/work/bluegrass-claims.webp",
    alt: "Bluegrass Damage Appraisal admin portal: the claims management table",
  },
  {
    kicker: "CLIENT PLATFORM",
    title: AI_SUPPORT.name,
    href: AI_SUPPORT.href,
    summary: AI_SUPPORT.summary,
    image: AI_SUPPORT.card,
    cardBackground: "bg-gradient-to-br from-[#04616e] to-[#9affc9]",
    alt: AI_SUPPORT.previewAlt,
    imageNote: AI_SUPPORT.note,
    facts: ["VOICE + CHAT", "LANGGRAPH", "ACCOUNT VERIFICATION"],
  },
];

export default function WorkPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-20 md:px-10 md:py-24">
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }])} />
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-[72px]">
        <div className="flex flex-col gap-6">
          <Kicker className="tracking-label">Selected work</Kicker>
          <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
            The work, explained.
          </h1>
        </div>
        <p className="text-[17px] leading-[1.75] text-neutral-700 lg:pt-12">
          Our own products sit alongside client platforms here. Each case
          study explains what we built and links to the product or client
          review where it is public.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {STUDIES.map((s) => (
          <Link key={s.href} href={s.href} className="group">
            <Blueprint className="grid gap-px bg-divider md:grid-cols-[1.1fr_2fr]">
              <div className={`relative min-h-[180px] overflow-hidden ${s.cardBackground ? `${s.cardBackground} pb-[75%]` : ""}`}>
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className={s.cardBackground ? "object-contain" : "object-cover object-top"}
                />
              </div>
              <div className="flex flex-col justify-between gap-6 bg-ground p-8">
                <div className="flex flex-col gap-2.5">
                  <div className="font-heading text-[10px] font-semibold tracking-kicker text-steel-700">
                    {s.kicker}
                  </div>
                  <h2 className="flex items-center gap-2.5 font-heading text-3xl leading-tight transition-colors group-hover:text-steel-700">
                    {s.logo && <Image src={s.logo} width={30} height={30} alt="" />}
                    {s.title}
                  </h2>
                  <p className="max-w-2xl text-[15px] leading-[1.7] text-neutral-700">
                    {s.summary}
                  </p>
                  {s.imageNote && <p className="text-xs text-neutral-600">{s.imageNote}</p>}
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-2">
                  {s.facts.map((f) => (
                    <span
                      key={f}
                      className="font-heading text-[10.5px] tracking-wordmark text-neutral-600"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </Blueprint>
          </Link>
        ))}
      </div>
    </div>
  );
}
