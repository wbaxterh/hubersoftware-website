import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Github } from "lucide-react";
import { Kicker } from "@/components/brand/datum";
import { NAVI } from "@/lib/products";
import { InlineAd } from "@/components/inline-ad";

const title = "Navi Notetaker | Open-source meeting notes for Windows";
export const metadata: Metadata = {
  title,
  description: NAVI.summary,
  alternates: { canonical: NAVI.path },
  openGraph: {
    title, description: NAVI.summary, url: NAVI.path,
    images: [{ url: NAVI.print, width: 1200, height: 420, alt: NAVI.name }],
  },
  twitter: { card: "summary_large_image", title, description: NAVI.summary, images: [NAVI.print] },
};

export default function NaviPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 md:px-10 md:py-14">
      <Link href="/tools#navi-notetaker" className="text-sm underline underline-offset-4">← All tools</Link>
      <div className="mt-6 grid border border-divider bg-[#faf6e9] text-[#0c3932] lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-center gap-5 px-5 py-7 sm:p-9">
          <h1>
            <Image src={NAVI.print} alt={NAVI.name} width={1200} height={420} priority
              sizes="(max-width: 640px) 90vw, 420px" className="h-auto w-full max-w-md mix-blend-multiply" />
          </h1>
          <Kicker className="text-[#146151]">Windows preview · Open source</Kicker>
          <p className="text-lg leading-relaxed">{NAVI.summary}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href={NAVI.setup} className="button-motion bg-[#0c3932] px-5 py-3 text-sm font-semibold text-white hover:bg-[#146151]">
              Set up on Windows ↗
            </a>
            <a href={NAVI.github} className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
              <Github size={17} aria-hidden /> GitHub ↗
            </a>
          </div>
        </div>
        <a href={NAVI.desktop} target="_blank" rel="noopener noreferrer"
          className="flex flex-col justify-center gap-4 bg-[#0c3932] p-4 text-white sm:p-8">
          <Image src={NAVI.desktop} width={1458} height={904} priority quality={94}
            alt="Navi’s desktop workspace with meeting search, to-dos, recording and transcript import"
            sizes="(max-width: 1023px) 90vw, 580px" className="h-auto w-full rounded-lg shadow-lg" />
          <span className="self-end text-sm underline underline-offset-4">View full-size screenshot ↗</span>
        </a>
      </div>
      <section className="my-12 grid gap-9 leading-7 md:grid-cols-2 md:gap-14">
        <div className="space-y-4">
          <Kicker>During the call</Kicker>
          <h2 className="font-heading text-3xl font-semibold">Take notes without a meeting bot.</h2>
          <p>With everyone’s permission, record your microphone and computer audio. Type a note and insert a timestamp when you hear something you want to revisit.</p>
          <p>Whisper transcribes the recording on your PC. Already have a transcript? Import it and skip the recording step.</p>
        </div>
        <div className="space-y-4">
          <Kicker>After the call</Kicker>
          <h2 className="font-heading text-3xl font-semibold">What did we agree to?</h2>
          <p>Check a highlighted decision against the transcript. Select the next step, choose <strong>Make to-do</strong> and add an owner and due date. The Markdown recap leaves out the full transcript and audio.</p>
          <p>Use Ollama for local summaries and questions. If you choose a cloud model, Navi sends the selected transcript and any question to that provider.</p>
          <a className="inline-block text-steel-700 underline underline-offset-4" href={`${NAVI.docs}privacy`}>Data and privacy ↗</a>
        </div>
      </section>
      <InlineAd className="mb-12" />
      <section className="flex flex-wrap items-center gap-5 border-t border-divider pt-8">
        <Image src={NAVI.image} alt="" width={60} height={60} />
        <div className="min-w-[min(100%,16rem)] flex-1">
          <h2 className="font-heading text-2xl font-semibold">Run the Windows 11 preview from source.</h2>
          <p className="mt-2 text-sm leading-relaxed">You’ll need Git, Python 3.12, Node.js 24 with npm and WebView2.</p>
        </div>
        <a className="font-medium text-steel-700 underline underline-offset-4" href={NAVI.setup}>Windows setup guide ↗</a>
      </section>
    </div>
  );
}
