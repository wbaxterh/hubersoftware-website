import { Metadata } from "next";
import Image from "next/image";
import { Blueprint, Kicker } from "@/components/brand/datum";
import { TEAM } from "@/lib/team";

export const metadata: Metadata = {
  title: "About | Meet the Huber Team",
  description:
    "Huber Software is Wes, Kat and Tripp Huber: engineering, brand and sales as one accountable team in Long Beach, California. Here is how an engagement runs.",
  alternates: { canonical: "/about" },
};

const PROCESS = [
  {
    n: "01",
    title: "Define the work",
    body: "Start with the problem, the constraints and a useful first release. Agree on the plan and budget before the build.",
  },
  {
    n: "02",
    title: "Build in the open",
    body: "Review working software as it takes shape. Use a staging environment and regular check-ins to catch problems early.",
  },
  {
    n: "03",
    title: "Launch properly",
    body: "Plan the deployment, monitoring and handoff. Bring in Kat for brand and launch work when the project needs it.",
  },
  {
    n: "04",
    title: "Stay or hand off",
    body: "Keep us involved for ongoing work, or hand the code and documentation to your team. Plan for either from the start.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-5 py-20 md:gap-[88px] md:px-10 md:py-24">
      {/* Intro */}
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-[72px]">
        <div className="flex flex-col gap-6">
          <Kicker className="tracking-label">Our culture</Kicker>
          <h1 className="text-balance font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
            We build the best and we <span className="text-steel-700">have fun doing it.</span>
          </h1>
          <figure className="mt-4 flex flex-col gap-3">
            <Blueprint className="relative aspect-[3/2] bg-neutral-100">
              <Image
                src="/about/family-house.webp"
                alt="Pencil sketch of the house the Hubers grew up in"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </Blueprint>
            <figcaption className="font-heading text-[10.5px] tracking-kicker text-neutral-600">
              THE HOUSE WE GREW UP IN
            </figcaption>
          </figure>
        </div>
        <div className="flex flex-col gap-5 text-[17px] leading-[1.75] text-neutral-700 lg:pt-12">
          <p>
            We are Wes, Kat and Tripp Huber. We bring engineering, brand
            and sales together in one small team. Some projects need all
            three. Others need an engineer who can get into the code and
            work through a difficult problem.
          </p>
          <p>
            We build our own products as well as client software, so the
            work includes what happens after launch. Deployments, support
            and the next release all matter. We use AI throughout the build
            process, with code review and testing still part of the job.
          </p>
          <p>
            You work directly with the people doing the work. We explain
            the tradeoffs, show progress and tell you when the plan needs
            to change.
          </p>
        </div>
      </div>

      {/* Process */}
      <div className="flex flex-col gap-8">
        <Kicker>How an engagement runs</Kicker>
        <Blueprint className="grid gap-px bg-divider sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step) => (
            <div key={step.n} className="flex flex-col gap-3 bg-ground px-7 py-8">
              <div className="font-heading text-[10.5px] font-semibold tracking-kicker text-steel-700">
                {step.n}
              </div>
              <div className="font-heading text-[22px]">{step.title}</div>
              <p className="text-[14.5px] leading-[1.7] text-neutral-700">
                {step.body}
              </p>
            </div>
          ))}
        </Blueprint>
      </div>

      {/* Team */}
      <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((m) => (
          <div key={m.name} className="flex flex-col gap-4">
            <Blueprint className="relative aspect-[4/5]">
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
            <div className="flex flex-col gap-1.5">
              <div className="font-heading text-2xl">{m.name}</div>
              <div className="font-heading text-[10px] font-semibold tracking-kicker text-steel-700">
                {m.role}
              </div>
              <p className="mt-1.5 text-[14.5px] leading-[1.7] text-neutral-700">
                {m.body}
              </p>
              {m.links.length > 0 && (
                <div className="mt-2 flex gap-4">
                  {m.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13.5px] text-steel-700 underline underline-offset-4 hover:text-steel-800"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
