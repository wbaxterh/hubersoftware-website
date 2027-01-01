import { Metadata } from "next";
import Image from "next/image";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { HELIO } from "@/lib/products";
import { InlineAd } from "@/components/inline-ad";

export const metadata: Metadata = {
  title: "Helio Case Study | HLink and HView Machine Monitoring",
  description: HELIO.summary,
  alternates: { canonical: "/work/helio" },
};

const FACTS = [
  ["ROLE", "Founders and builders"],
  ["PRODUCTS", "HLink and HView"],
  ["BUILT FOR", "Manufacturers"],
  ["TRIAL", HELIO.trial],
];

const STACK = ["READ-ONLY PLC DATA", "EDGE CONNECTIVITY", "MACHINE TRENDS", "AI INVESTIGATION"];

export default function HelioCaseStudy() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-5 pb-20 pt-10 md:px-10 md:pb-24 md:pt-14">
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: "Helio", path: "/work/helio" },
        ])}
      />
      <div className="grid items-center gap-8 md:grid-cols-[2fr_3fr]">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 font-heading text-3xl font-semibold">
            <Image src={HELIO.logo} width={40} height={40} alt="" /> Helio
          </div>
          <h1 className="text-balance font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
            The mill stopped. What happened?
          </h1>
          <p className="text-lg leading-relaxed text-neutral-700">
            A red light tells you a machine stopped. It doesn’t tell you what
            changed in the minutes before it did. We built Helio so a shift
            lead can trace a fault back to the readings behind it.
          </p>
          <a href={HELIO.trialUrl} className="button-motion self-start bg-steel-800 px-5 py-3 font-semibold text-white hover:bg-steel-900">
            Start a {HELIO.trial} ↗
          </a>
        </div>
        <div>
          <a href={HELIO.preview} target="_blank" rel="noopener noreferrer">
            <Image src={HELIO.preview} alt={HELIO.previewAlt} width={1920} height={1280}
              sizes="(max-width: 767px) 100vw, 560px" priority />
          </a>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-steel-700">
            <span className="text-neutral-600">{HELIO.demoLabel}</span>
            <a className="underline underline-offset-4" href={HELIO.screens[1].image} target="_blank" rel="noopener noreferrer">HView screenshot ↗</a>
            <a className="underline underline-offset-4" href="/work/helio-device.webp" target="_blank" rel="noopener noreferrer">HLink close-up ↗</a>
          </div>
        </div>
      </div>

      <div className="grid items-center gap-8 bg-steel-900 p-6 text-ground md:grid-cols-[2fr_3fr] md:p-9">
        <Image src="/work/helio-bench.webp" width={1600} height={1446} sizes="(max-width: 767px) 100vw, 350px"
          alt="Siemens S7-1200 controller wired to the HLink edge device on the test bench" />
        <div>
          <Kicker className="text-steel-400">01 / HLink</Kicker>
          <h2 className="my-3 font-heading text-3xl font-semibold">Read the machine without changing it.</h2>
          <p className="leading-relaxed">On our test bench, HLink reads a Siemens S7-1200 controller over a read-only Ethernet connection.
            It sends readings over private cellular by default, so the device
            can stay off the plant network.</p>
        </div>
      </div>

      <figure className="flex flex-col gap-3">
        <Kicker>02 / HView</Kicker>
        <h2 className="font-heading text-3xl font-semibold">Find the machine that needs attention.</h2>
        <p className="mb-3 leading-relaxed text-neutral-700">{HELIO.screens[0].body}</p>
        <Blueprint className="overflow-hidden bg-steel-900">
          <a href={HELIO.screens[0].image} target="_blank" rel="noopener noreferrer" aria-label="Open full-size HView plant overview demo">
            <Image
              src={HELIO.screens[0].image}
              alt={HELIO.screens[0].alt}
              width={2000}
              height={948}
              sizes="(max-width: 1024px) 100vw, 944px"
              className="h-auto w-full"
            />
          </a>
        </Blueprint>
        <figcaption className="text-[13px] text-neutral-600">
          HView · {HELIO.screens[0].title} · {HELIO.demoLabel}. Open the image for a full-size view.
        </figcaption>
      </figure>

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

      <InlineAd />
      <section className="flex flex-col gap-10" aria-label="HView product demos">
        {[HELIO.screens[1], {
          title: "Alarm 2041: the spindle overheated",
          image: "/work/helio-hview-fault.webp",
          alt: "Ask Helio comparing a spindle overheat alarm with the motor temperature on a Haas VF-2 mill",
          body: "In this demo, the mill reports a spindle overheat alarm, but the motor reads a normal 22°C. Those readings come from different places. Ask Helio points the technician toward the spindle bearing temperature sensor for a closer look.",
        }, HELIO.screens[2]].map((screen) => (
          <figure key={screen.image} className="flex flex-col gap-4">
            <div>
              <h2 className="font-heading text-3xl font-semibold">{screen.title}</h2>
              <p className="mt-2 text-[16px] leading-[1.75] text-neutral-700">{screen.body}</p>
            </div>
            <Blueprint className="overflow-hidden bg-steel-900">
              <a href={screen.image} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${screen.title} demo`}>
                <Image src={screen.image} alt={screen.alt} width={2000} height={948} sizes="(max-width: 1024px) 100vw, 944px" className="h-auto w-full" />
              </a>
            </Blueprint>
            <figcaption className="text-[13px] text-neutral-600">HView · {screen.title} · {HELIO.demoLabel}</figcaption>
          </figure>
        ))}
      </section>

      <div className="text-[16px] leading-[1.75] text-neutral-700">
        <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">What the shift lead can hand to maintenance</h2>
        <p>
          Instead of “the mill stopped,” the team can share the alarm code,
          the normal motor reading and a specific sensor to check.
          We built the hardware connection, the operating history and the
          investigation tools together. Manufacturers can try them on their
          own equipment with a {HELIO.trial}.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {STACK.map((t) => <Tag key={t}>{t}</Tag>)}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 border-t border-divider pt-10">
        <a
          href={HELIO.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[15px] text-steel-700 underline underline-offset-4 hover:text-steel-800"
        >
          Visit helioiot.com
        </a>
        <PrimaryCta href="/contact" className="ml-auto">
          Discuss a project
        </PrimaryCta>
      </div>
    </div>
  );
}
