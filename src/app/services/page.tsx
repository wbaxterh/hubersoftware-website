import { Metadata } from "next";
import Link from "next/link";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Services | Software, AI and Product Development",
  description:
    "Product engineering, AI systems, mobile apps and white-label development. Work directly with our team, with brand and sales support when you need it.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  {
    n: "01",
    id: "product-engineering",
    title: "Product engineering",
    body: "Web platforms from architecture through deployment. We build the interface, backend and infrastructure, with tests and a plan for maintenance. The Bluegrass claims platform brought three user portals together behind one API over a six-month engagement.",
    tags: ["ARCHITECTURE", "API DESIGN", "AWS", "CI/CD"],
    proof: { label: "See the Bluegrass build", href: "/work/bluegrass-damage-appraisal" },
  },
  {
    n: "02",
    id: "white-label",
    title: "White-label engineering",
    body: "Engineering under your agency's brand. You keep the client relationship; we help deliver the software. We agree on communication, access and confidentiality before starting, whether you need extra capacity or help with a difficult technical piece.",
    tags: ["YOUR BRAND", "AGENCY SUPPORT", "CONFIDENTIALITY"],
    proof: null,
  },
  {
    n: "03",
    id: "ai-engineering",
    title: "AI engineering",
    body: "AI features connected to your data and workflows. Retrieval, tool-using agents and the evaluations needed to understand where they work and where they fail. We build the permissions, monitoring and human handoffs around the model, too.",
    tags: ["RAG", "AGENTS", "EVALS", "MCP"],
    proof: { label: "See the AI support platform", href: "/work/ai-support-platform" },
  },
  {
    n: "04",
    id: "mobile-apps",
    title: "Mobile apps",
    body: "iOS and Android apps, with a native or cross-platform approach based on the product. Our work on TrickBook includes the app, backend and releases through both app stores.",
    tags: ["REACT NATIVE", "APP STORE", "GOOGLE PLAY"],
    proof: { label: "See TrickBook", href: "/work/trick-book" },
  },
  {
    n: "05",
    id: "blockchain",
    title: "Blockchain development",
    body: "Smart contracts, wallet integrations and on-chain data tools. We work through key handling, indexing and testing as part of the design, and define the review needed before a production release.",
    tags: ["SMART CONTRACTS", "WALLETS", "INDEXING"],
    proof: null,
  },
  {
    n: "06",
    id: "brand-marketing",
    title: "Brand, marketing and sales",
    body: "Kat handles positioning, brand and launch materials. Tripp works on sales and partnerships. Bring them into the project when you need help explaining the product or getting it in front of customers.",
    tags: ["POSITIONING", "LAUNCH", "PARTNERSHIPS"],
    proof: null,
  },
];

const MODELS = [
  {
    kicker: "SCOPE SPRINT",
    title: "Start with a plan",
    body: "A focused scoping engagement to define the architecture, first release and budget. We agree on the fee and deliverables up front.",
  },
  {
    kicker: "BUILD",
    title: "A defined release",
    body: "An agreed scope, budget and delivery plan. Review working software along the way and discuss changes before they become extra work.",
  },
  {
    kicker: "RETAINER",
    title: "Your product team",
    body: "Ongoing engineering, with brand and sales support as needed. Capacity, priorities and notice terms are set in the agreement.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      {/* Intro */}
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 px-5 pb-16 pt-20 md:px-10 md:pt-24 lg:grid-cols-2 lg:gap-[72px]">
        <div className="flex flex-col gap-6">
          <Kicker className="tracking-label">Services</Kicker>
          <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
            Build the product. Keep it working.
          </h1>
        </div>
        <p className="text-[17px] leading-[1.75] text-neutral-700 lg:pt-12">
          Bring us in for a new product, an existing system or one hard
          technical problem. We also work with agencies that need an
          engineering partner under their own brand. Start with the work
          that needs doing, then choose the right engagement.
        </p>
      </div>

      {/* Services list */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-10 md:pb-24">
        <div className="border-t border-divider">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              id={s.id}
              className="grid scroll-mt-24 items-start gap-4 border-b border-divider py-9 md:grid-cols-[46px_230px_1fr] md:gap-9"
            >
              <div className="pt-1.5 font-heading text-[11px] text-neutral-600">
                {s.n}
              </div>
              <h2 className="font-heading text-[27px] leading-tight">{s.title}</h2>
              <div className="flex flex-col gap-3.5">
                <p className="text-[15.5px] leading-[1.75] text-neutral-700">
                  {s.body}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                {s.proof && (
                  <Link
                    href={s.proof.href}
                    className="text-[14px] text-steel-700 underline underline-offset-4 hover:text-steel-800"
                  >
                    {s.proof.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement models */}
      <div className="bg-steel-900 text-ground">
        <div className="mx-auto flex max-w-6xl flex-col gap-11 px-5 py-20 md:px-10 md:py-[88px]">
          <h2 className="font-heading text-3xl font-semibold leading-tight md:text-[38px]">
            Three ways to work with us.
          </h2>
          <Blueprint light className="grid gap-px border-ground/20 bg-ground/20 md:grid-cols-3">
            {MODELS.map((m) => (
              <div key={m.kicker} className="flex flex-col gap-3 bg-steel-900 px-7 py-8">
                <div className="font-heading text-[10.5px] font-semibold tracking-kicker text-steel-400">
                  {m.kicker}
                </div>
                <div className="font-heading text-[26px] font-semibold">{m.title}</div>
                <p className="text-[14.5px] leading-[1.7] text-neutral-400">{m.body}</p>
              </div>
            ))}
          </Blueprint>
          <PrimaryCta href="/contact" className="self-start">
            Book a call
          </PrimaryCta>
        </div>
      </div>
    </div>
  );
}
