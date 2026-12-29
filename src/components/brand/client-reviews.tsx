"use client";

import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

type Review = { quote: string; name: string; org: string; href: string };

export function ClientReviews({ reviews }: { reviews: Review[] }) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    setReady(true);
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % reviews.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [playing, hovered, reviews.length]);

  return (
    <section aria-label="Client reviews" aria-roledescription="carousel"
      className="flex flex-col justify-center border border-divider bg-white px-6 pb-3 pt-5 text-ink lg:px-8 lg:pb-4 lg:pt-7">
      {/* Stack the reviews in one grid cell so the tallest sets the panel height. */}
      <div className="grid" aria-live={playing ? "off" : "polite"}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocus={() => setPlaying(false)}>
        {reviews.map((review, index) => (
          <figure key={review.name} aria-hidden={index !== active}
            className={`col-start-1 row-start-1 flex flex-col justify-between gap-4 motion-safe:transition-opacity motion-safe:duration-300 ${
              index === active ? "opacity-100 motion-safe:delay-300" : "pointer-events-none opacity-0"
            }`}>
            <blockquote className="font-heading text-2xl font-medium leading-[1.25] lg:text-[28px]">
              &ldquo;{review.quote}&rdquo;
            </blockquote>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <div>
                <p className="font-semibold">{review.name}</p>
                <p className="text-sm text-neutral-700">{review.org}</p>
              </div>
              <a href={review.href} tabIndex={index === active ? 0 : -1}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-700 underline underline-offset-4 hover:text-steel-900">
                {review.href.startsWith("/") ? "Read the case study" : "View on Upwork"}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={`-mx-2 mt-2 flex items-center justify-between ${ready ? "" : "invisible"}`}>
        <div className="flex">
          {reviews.map((review, index) => (
            <button key={review.name} type="button" aria-label={`Show review by ${review.name}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => { setPlaying(false); setActive(index); }}
              className="group grid size-8 place-items-center">
              <span className={`h-2 rounded-full group-hover:bg-steel-700 ${index === active ? "w-5 bg-steel-800" : "w-2 bg-neutral-400"}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label={playing ? "Pause reviews" : "Play reviews"}
          onClick={() => setPlaying(!playing)} className="grid size-8 place-items-center text-steel-700 hover:bg-surface">
          {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
        </button>
      </div>
    </section>
  );
}
