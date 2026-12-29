import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Kicker } from "@/components/brand/datum";
import { NAVI } from "@/lib/products";

export const metadata: Metadata = {
  title: "Navi Notetaker | Local meeting notes for Windows",
  description: NAVI.summary,
  alternates: { canonical: NAVI.path },
};

export default function NaviPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 md:px-10">
      <Link href="/tools" className="text-sm underline underline-offset-4">All Huber Software products</Link>
      <div className="mt-8 grid items-center gap-8 bg-[#10162f] px-7 py-12 text-white md:grid-cols-[3fr_2fr] md:p-16">
        <div>
          <p className="font-heading text-xs tracking-wordmark text-cyan-200">WINDOWS · PRIVATE PREVIEW</p>
          <h1 className="my-6 font-heading text-5xl font-semibold md:text-6xl">{NAVI.name}</h1>
          <p className="text-lg leading-relaxed text-slate-200">{NAVI.summary}</p>
        </div>
        <Image src={NAVI.image} alt="" width={320} height={320} className="mx-auto w-48 md:w-full" priority />
      </div>
      <div className="my-14 grid gap-10 md:grid-cols-2">
        <div className="space-y-5 leading-7">
          <Kicker>During the call</Kicker>
          <h2 className="font-heading text-3xl">Leave the meeting bot out.</h2>
          <p>Record your microphone and computer audio with everyone’s permission, or import a recording. Auto Teams watches for desktop microphone use, which can start in the lobby. You can pause or stop at any time.</p>
          <p>Type your own notes as you listen. Once recording stops, Whisper builds a searchable transcript on your PC.</p>
        </div>
        <div className="border border-divider bg-surface p-7 leading-7">
          <Kicker>Example meeting notes</Kicker>
          <h2 className="my-4 font-heading text-2xl">Release planning</h2>
          <p><strong>08:42 · Decision</strong><br />Keep the pilot to ten customers.</p>
          <p className="mt-4"><strong>12:06 · Follow-up</strong><br />Jamie will send the invite list by Friday.</p>
        </div>
        <div className="space-y-5 leading-7">
          <Kicker>After the call</Kicker>
          <h2 className="font-heading text-3xl">What did we agree to?</h2>
          <p>Review timestamped excerpts, assign actions and check them off. Export a Markdown recap without the full transcript.</p>
          <p>Use Choose model to run summaries and questions locally with Ollama. If you choose a cloud provider, Navi sends the selected transcript and any question to that provider. Account requirements and usage limits vary.</p>
          <p>A floating companion shows when Navi is recording, paused or working on notes. Drag it out of the way or hide it for a quieter desktop.</p>
        </div>
        <div className="space-y-5 leading-7">
          <Kicker>Availability</Kicker>
          <h2 className="font-heading text-3xl">Navi is in private testing.</h2>
          <p>Tell us which meeting apps you use and what you need from a Windows preview.</p>
          <Link className="inline-block border-b border-steel-700 font-medium" href="/contact">Contact Huber Software</Link>
        </div>
      </div>
    </div>
  );
}
