import { Metadata } from "next";
import Image from "next/image";
import { Blueprint, Kicker, PrimaryCta, Tag } from "@/components/brand/datum";
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld";
import { UPWORK_PROFILE_URL } from "@/lib/stats";
import { AI_SUPPORT } from "@/lib/products";

export const metadata: Metadata = {
  title: "AI Support Platform Case Study | Production LangGraph Orchestrator",
  description:
    "A LangGraph-based voice and chat support platform, with knowledge retrieval, controlled account operations over MCP, Langfuse tracing and conversation evaluations.",
  alternates: { canonical: "/work/ai-support-platform" },
};

const FACTS = [
  ["CLIENT", "TechInnovators"],
  ["CHANNELS", "Voice and live chat"],
  ["CONTROLS", "Verification and consent"],
  ["QUALITY", "Automated conversation tests"],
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
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-5 pb-20 pt-10 md:px-10 md:pb-24 md:pt-14">
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: "AI Support Platform", path: "/work/ai-support-platform" },
        ])}
      />
      <div className="grid items-center gap-8 lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col gap-6">
          <Kicker className="tracking-label">TechInnovators / AI infrastructure</Kicker>
          <h1 className="text-balance font-heading text-5xl font-semibold leading-[1.05] md:text-6xl">
            One support platform for calls and chat.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-700">
            A customer asking about a license key might need instructions or
            a new copy of the key. We built the routing and account tools
            that let the AI handle those requests differently.
          </p>
        </div>
        <figure>
          <a href={AI_SUPPORT.card} target="_blank" rel="noopener noreferrer">
            <Image src={AI_SUPPORT.card} alt={AI_SUPPORT.previewAlt} width={800} height={600} className="h-auto w-full" priority />
          </a>
          <figcaption className="mt-3 text-sm text-neutral-600">{AI_SUPPORT.note}</figcaption>
        </figure>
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

      <section>
        <Kicker className="mb-4">Inside the chat workflow</Kicker>
        <h2 className="mb-7 font-heading text-4xl font-semibold">Two questions, two different paths</h2>
        <div className="grid gap-px bg-divider md:grid-cols-2">
          <div className="bg-steel-900 p-7 text-ground">
            <h3 className="font-heading text-2xl font-semibold">“Where do I enter my key?”</h3>
            <p className="mt-4 leading-relaxed">
              The assistant searches the product guides and walks the customer
              through activation. It can answer without looking up an account
              or asking for personal details.
            </p>
          </div>
          <div className="bg-surface p-7">
            <h3 className="font-heading text-2xl font-semibold">“I lost my activation key.”</h3>
            <p className="mt-4 leading-relaxed">
              The assistant verifies the account and identifies the product.
              The account service sends the key directly to the customer.
              The assistant receives a delivery status, never the key itself.
            </p>
          </div>
        </div>
      </section>

      <div className="flex max-w-3xl flex-col gap-10 text-[16px] leading-[1.75] text-neutral-700">
        <div>
          <h2 className="mb-3 font-heading text-3xl font-semibold text-ink">
            How the infrastructure works
          </h2>
          <p className="mb-4">
            We connected phone calls over WebSocket and live chat in the
            browser to a TypeScript service built with LangGraph. In chat,
            a router identifies the request and selects a workflow for
            support, activation, sales or retention. Each workflow saves its
            progress so a customer can pick up where they left off.
          </p>
          <p>
            An MCP server handles account lookups, verification codes, orders
            and cancellations. The model can explain an offer, but only the
            sales workflow can confirm an order after the customer explicitly agrees.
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
            The support team can use Langfuse to see which path a conversation
            took and what the account service returned. Automated tests check
            cases such as failed verification and unavailable keys before a
            release. A separate pipeline updates the search index when the
            product documentation changes.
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
        <PrimaryCta href="/contact">Discuss a project</PrimaryCta>
      </div>
    </div>
  );
}
