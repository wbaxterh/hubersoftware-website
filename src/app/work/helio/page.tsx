import { Metadata } from "next";
import Image from "next/image";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { HELIO } from "@/lib/products";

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
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-5 py-20 md:px-10 md:py-24">
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: "Helio", path: "/work/helio" },
        ])}
      />
      <div className="flex flex-col gap-6">
        <Kicker className="tracking-label">Case study / Our product</Kicker>
        <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
          Helio makes machines make sense.
        </h1>
        <p className="max-w-2xl text-lg leading-[1.7] text-neutral-700">
          {HELIO.summary}
        </p>
      </div>

      <figure className="flex flex-col gap-3">
        <Blueprint className="overflow-hidden bg-steel-900">
          <a href={HELIO.screens[0].image} target="_blank" rel="noopener noreferrer" aria-label="Open full-size HView plant overview demo">
            <Image
              src={HELIO.screens[0].image}
              alt={HELIO.screens[0].alt}
              width={2000}
              height={948}
              sizes="(max-width: 896px) 100vw, 896px"
              className="h-auto w-full"
              priority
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

      <div className="flex flex-col gap-10 text-[16px] leading-[1.75] text-neutral-700">
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            HLink connects the equipment
          </h2>
          <p>
            HLink reads the machine controller through a direct, read-only
            Ethernet connection. It sends data over private cellular by
            default, without joining the plant network. Segmented plant
            Wi-Fi is an option when that is the better fit.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {STACK.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            HView makes the data useful
          </h2>
          <p>
            Start with the plant overview, open a machine to see its trends,
            then use Ask Helio to investigate a question. Status, operating
            history and AI-assisted analysis stay in the same workspace.
            The screens here are the product demos published on the Helio
            website, with illustrative data rather than customer production data.
          </p>
        </div>
      </div>

      <section className="flex flex-col gap-10" aria-label="HView product demos">
        {HELIO.screens.slice(1).map((screen) => (
          <figure key={screen.image} className="flex flex-col gap-4">
            <div>
              <h2 className="font-heading text-3xl font-semibold">{screen.title}</h2>
              <p className="mt-2 text-[16px] leading-[1.75] text-neutral-700">{screen.body}</p>
            </div>
            <Blueprint className="overflow-hidden bg-steel-900">
              <a href={screen.image} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${screen.title} demo`}>
                <Image src={screen.image} alt={screen.alt} width={2000} height={948} sizes="(max-width: 896px) 100vw, 896px" className="h-auto w-full" />
              </a>
            </Blueprint>
            <figcaption className="text-[13px] text-neutral-600">HView · {screen.title} · {HELIO.demoLabel}</figcaption>
          </figure>
        ))}
      </section>

      <div className="text-[16px] leading-[1.75] text-neutral-700">
        <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">What we bring to client work</h2>
        <p>
          Helio brings edge hardware, data pipelines and an AI interface into
          one product. We work through the connection and deployment details
          as well as the screens. Helio currently offers a {HELIO.trial};
          visit the product site for the current program details.
        </p>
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
          Book a call
        </PrimaryCta>
      </div>
    </div>
  );
}
