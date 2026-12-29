import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { SITE } from "@/lib/site";
import { TEAM } from "@/lib/team";
import { ContactForm, TopicForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact | Talk With Wes",
  description: "Tell Wes what you are building, what needs fixing and where you need help. Start a conversation about the scope, budget and next step.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl items-start gap-7 px-5 py-9 md:px-10 md:py-16 lg:grid-cols-[4fr_5fr] lg:gap-x-16">
      <div className="flex flex-col gap-5 lg:pt-6">
        <h1 className="font-heading text-5xl font-semibold leading-none md:text-7xl">Talk to <span className="text-steel-700">Wes.</span></h1>
        <div className="flex items-center gap-4">
          <Image src={TEAM[0].image} width={88} height={88} priority alt="" className="size-16 rounded-full md:size-20" />
          <div>
            <p className="font-semibold">Wes Huber <span className="block text-sm font-normal text-neutral-700">Founder &amp; lead engineer</span></p>
            <a href={`mailto:${SITE.email}`} className="text-sm text-steel-700 underline underline-offset-4">{SITE.email}</a>
          </div>
        </div>
        <p className="max-w-lg text-[17px] leading-relaxed text-neutral-700">
          A few sentences are enough. I’ll read your message and reply by email with the questions I’d ask first and a suggested next step.
        </p>
      </div>
      <div className="border border-divider border-t-4 border-t-steel-800 bg-white p-5 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-10">
        <Suspense fallback={<ContactForm />}>
          <TopicForm />
        </Suspense>
      </div>
      <div className="flex flex-col gap-6 border-t border-divider pt-6 lg:col-start-1 lg:self-stretch">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Partnerships and sales</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            Talk to Tripp about distribution or a partnership.{" "}
            <a href={`mailto:${SITE.partnershipsEmail}`} className="text-steel-700 underline underline-offset-4">{SITE.partnershipsEmail}</a>
          </p>
        </div>
        <Link className="text-sm font-medium text-steel-700 hover:underline" href="/work">Explore recent projects ↗</Link>
        {SITE.bookingUrl && (
          <iframe src={SITE.bookingUrl} title="Book a call with Wes" className="h-[560px] w-full border border-divider" />
        )}
      </div>
    </div>
  );
}
