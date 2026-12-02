import { Metadata } from "next";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { UPWORK_PROFILE_URL } from "@/lib/stats";

export const metadata: Metadata = {
  title: "AI Support Platform Case Study | Production LangGraph Orchestrator",
  description:
    "A LangGraph-based voice and chat support platform, with knowledge retrieval, controlled account operations over MCP, Langfuse tracing and conversation evaluations.",
  alternates: { canonical: "/work/ai-support-platform" },
};

const FACTS = [
  ["CLIENT", "TechInnovators"],
  ["CHANNELS", "Voice and live chat"],
  ["CONTROLS", "Compliance-gated flows"],
  ["QUALITY", "Eval harnesses in CI"],
];

const STACK = [
  "LANGGRAPH",
  "TYPESCRIPT",
  "QDRANT",
  "MCP",
  "LANGFUSE",
  "VUE 3",
  "FASTIFY",
];

export default function AiPlatformCaseStudy() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-5 py-20 md:px-10 md:py-24">
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: "AI Support Platform", path: "/work/ai-support-platform" },
        ])}
      />
      <div className="flex flex-col gap-6">
        <Kicker className="tracking-label">Case study / Client platform</Kicker>
        <h1 className="font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
          AI support, connected to the systems behind it.
        </h1>
        <p className="max-w-2xl text-lg leading-[1.7] text-neutral-700">
          A consumer software company needed support across voice and chat,
          with access to product knowledge and account workflows. The work
          included the agent, its tools and the controls around them.
        </p>
      </div>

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
            The build
          </h2>
          <p className="mb-4">
            The build used a TypeScript LangGraph orchestrator with hybrid
            search over the company&apos;s documentation. Separate flows
            handled support, sales, retention and spam routing. A WebSocket
            adapter connected voice, alongside live chat in the browser.
          </p>
          <p>
            Account lookups, verification codes, orders and cancellations
            were exposed through an MCP server over JSON-RPC. That kept
            credentials in the service layer and gave account actions a
            controlled interface.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {STACK.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            Monitoring and evaluation
          </h2>
          <p>
            Langfuse traces support conversation review. Evaluation harnesses
            check behavior against test cases, and an ingestion pipeline
            updates the knowledge base as documentation changes. These give
            the team a way to investigate failures and check changes before
            release.
          </p>
        </div>
      </div>

      <Blueprint className="flex flex-col gap-6 bg-neutral-100 p-8 md:p-10">
        <Kicker>The client review, verbatim</Kicker>
        <blockquote className="font-heading text-2xl font-semibold leading-normal">
          &ldquo;Wes is a highly engaged and sharp developer who proactively
          analyzes systems and naturally looks for optimizations.&rdquo;
        </blockquote>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium">Armando Farr</div>
            <div className="mt-1 text-[13px] text-neutral-600">TechInnovators</div>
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

      <div className="flex flex-wrap items-center justify-between gap-8 border-t border-divider pt-10">
        <p className="max-w-md text-base leading-[1.7] text-neutral-700">
          Need an AI feature connected to your own data and workflows?
          Tell us what it needs to do.
        </p>
        <PrimaryCta href="/contact">Book a call</PrimaryCta>
      </div>
    </div>
  );
}
