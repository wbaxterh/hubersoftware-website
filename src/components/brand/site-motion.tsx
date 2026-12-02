"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;

    const animations = new Map<HTMLElement, Animation>();
    const elements = Array.from(document.querySelectorAll<HTMLElement>("main [data-reveal]"))
      .filter((element) => !element.classList.contains("hero-enter") && !element.parentElement?.closest("[data-reveal]"));

    const showImmediately = (element: HTMLElement) => {
      element.classList.remove("reveal-pending");
      animations.get(element)?.cancel();
      animations.delete(element);
      observer.unobserve(element);
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        element.classList.remove("reveal-pending");
        if (preference.matches || typeof element.animate !== "function") continue;

        const delay = Math.min(200, Math.max(0, Number(element.dataset.revealDelay) || 0));
        const animation = element.animate(
          [{ opacity: 0, transform: "translate3d(0, 20px, 0)" }, { opacity: 1, transform: "none" }],
          { duration: 650, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" }
        );
        animations.set(element, animation);
        animation.finished.catch(() => {}).then(() => animations.delete(element));
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    // Never hide content that is already visible, including restored scroll positions.
    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add("reveal-pending");
      observer.observe(element);
    }

    const revealFocusedContent = (event: FocusEvent) => {
      let element = event.target instanceof HTMLElement ? event.target : null;
      while (element) {
        if (element.hasAttribute("data-reveal")) showImmediately(element);
        element = element.parentElement;
      }
    };
    const disableMotion = () => {
      if (!preference.matches) return;
      observer.disconnect();
      for (const element of elements) showImmediately(element);
    };

    document.addEventListener("focusin", revealFocusedContent);
    preference.addEventListener("change", disableMotion);
    return () => {
      observer.disconnect();
      for (const element of elements) showImmediately(element);
      document.removeEventListener("focusin", revealFocusedContent);
      preference.removeEventListener("change", disableMotion);
    };
  }, [pathname]);

  return null;
}
