"use client";

import { useEffect, useRef } from "react";

const CLIENT = "ca-pub-1227415973838241";
const SCRIPT = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`;

declare global {
  interface Window {
    adsbygoogle?: object[];
  }
}

// Only mount at editorial breaks. Never load the ad network from a preview.
export function InlineAd({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container || location.hostname !== "hubersoftware.com" || !window.IntersectionObserver) return;
    container.hidden = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || container.clientWidth < 250) return;
      observer.disconnect();
      if (container.querySelector("ins")) return;

      const unit = document.createElement("ins");
      unit.className = "adsbygoogle";
      unit.style.cssText = "display:block;width:100%;max-width:970px;height:90px;margin:auto";
      unit.dataset.adClient = CLIENT;
      unit.dataset.adSlot = "8304107090";
      container.append(unit);
      if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
        const script = document.createElement("script");
        script.async = true;
        script.crossOrigin = "anonymous";
        script.src = SCRIPT;
        script.onerror = () => {
          script.remove();
          document.querySelectorAll<HTMLElement>("[data-inline-ad]").forEach(el => { el.hidden = true; });
        };
        document.head.append(script);
      }
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }, { rootMargin: "250px 0px" });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <aside ref={ref} hidden data-inline-ad="" aria-label="Advertisement"
      className={`mx-auto min-h-[114px] w-full max-w-[970px] text-center text-xs text-neutral-700 ${className}`}>
      <span className="mb-2 block">Advertisement</span>
    </aside>
  );
}
