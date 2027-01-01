import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Blueprint, Kicker, PrimaryCta } from "@/components/brand/datum";
import { TEAM } from "@/lib/team";
import { InlineAd } from "@/components/inline-ad";

export const metadata: Metadata = {
  title: "About | Meet the Huber Team",
  description: "Meet Wes, Kat and Tripp Huber, a family team in Long Beach, California working across engineering, brand and sales.",
  alternates: { canonical: "/about" },
};

const PROCESS = [
  ["Define the work", "We agree on what the first release needs to do, how much it costs and what can wait."],
  ["Review a working build", "Try the software in a staging environment. We walk through open questions and changes together."],
  ["Launch together", "We plan the rollout, set up monitoring and agree on who handles issues after launch."],
  ["Keep building or hand off", "We can stay on for the next release or give your team the code, documentation and a walkthrough."],
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-10 md:gap-20 md:px-10 md:py-16">
      <section>
        <div className="mb-9 grid items-end gap-6 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <h1 className="hero-enter text-balance font-heading text-5xl font-semibold leading-[1.04] md:text-7xl">
            We build the best and we <span className="text-steel-700">have fun doing it.</span>
          </h1>
          <div>
            <p className="text-lg leading-relaxed text-neutral-700">
              We’re Wes, Kat and Tripp Huber, a family team in Long Beach. Wes leads every build. Kat and Tripp join when you need help reaching customers.
            </p>
            <Link href="/contact" className="mt-4 inline-block font-semibold text-steel-700 underline underline-offset-4">Talk to Wes ↗</Link>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {TEAM.map((member) => (
            <article key={member.name} className="grid grid-cols-[30%_1fr] items-start gap-4 md:block">
              <div className="duotone aspect-square">
                <Image src={member.image} alt="" width={800} height={800} priority sizes="(min-width: 1152px) 342px, 30vw" />
              </div>
              <div className="md:pt-5">
                <h2 className="font-heading text-3xl font-semibold">{member.name}</h2>
                <Kicker className="mt-1 text-steel-700">{member.role}</Kicker>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">{member.body}</p>
                {member.links.length > 0 && (
                  <div className="mt-4 flex gap-4 text-sm text-steel-700">
                    {member.links.map((link) => (
                      <a key={link.href} href={link.href} className="underline underline-offset-4">{link.label} ↗</a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="grid items-center gap-8 border-y border-divider py-12 md:grid-cols-2 md:gap-12">
        <figure>
          <Image src="/about/family-house.webp" width={1400} height={933} alt="Pencil sketch of the house the Hubers grew up in" sizes="(max-width: 768px) 95vw, 510px" />
          <figcaption className="mt-2 text-sm text-neutral-700">The house we grew up in.</figcaption>
        </figure>
        <div className="space-y-5 leading-relaxed">
          <h2 className="font-heading text-4xl font-semibold">One family, three different jobs.</h2>
          <p>We grew up in the same house. Today we bring different questions to a project. Can we build it? Can someone explain it in a sentence? Who would buy it?</p>
          <p>
            We ask those questions about our own software too. Wes built{" "}
            <Link href="/work/trick-book" className="text-steel-700 underline underline-offset-4">TrickBook</Link>{" "}
            for riders who want to track the tricks they land. We still run the app, support riders and ship updates across the web and both app stores.
          </p>
        </div>
      </section>
      <InlineAd />
      <section>
        <h2 className="mb-7 font-heading text-4xl font-semibold">How we work with you</h2>
        <Blueprint className="grid gap-px bg-divider sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map(([title, body], index) => (
            <div key={title} className="space-y-3 bg-ground p-6">
              <Kicker className="text-steel-700">0{index + 1}</Kicker>
              <h3 className="font-heading text-2xl font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-neutral-700">{body}</p>
            </div>
          ))}
        </Blueprint>
        <PrimaryCta href="/contact" className="mt-8 bg-steel-700 hover:bg-steel-900">Tell us about your project</PrimaryCta>
      </section>
    </div>
  );
}
