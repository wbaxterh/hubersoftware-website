import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/brand/reveal";

/* A simple hairline frame, without decorative registration marks. */
export function Blueprint({
  children,
  className,
  id,
  light = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  light?: boolean;
}) {
  return (
    <Reveal id={id} className={cn("blueprint", light && "blueprint-light", className)}>
      {children}
    </Reveal>
  );
}

/* Small technical label: Barlow Condensed, uppercase, tracked, Neutral 600. */
export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "font-heading text-[11px] font-semibold uppercase tracking-kicker text-neutral-600",
        className
      )}
    >
      {children}
    </div>
  );
}

/* Section header row: kicker column + heading, per the design doc grid. */
export function SectionHeader({
  kicker,
  title,
  className,
  dark = false,
}: {
  kicker: string;
  title: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <Reveal
      className={cn(
        "grid gap-4 md:grid-cols-[200px_1fr] md:items-end md:gap-12",
        className
      )}
    >
      <Kicker className={dark ? "text-steel-400" : undefined}>{kicker}</Kicker>
      <h2 className="max-w-2xl font-heading text-3xl font-semibold leading-tight md:text-[40px]">
        {title}
      </h2>
    </Reveal>
  );
}

/* Primary CTA: the one solid object in the system. */
export function PrimaryCta({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "button-motion inline-flex items-center justify-center gap-3 bg-steel px-7 py-4 font-heading text-[15px] font-semibold text-ground hover:bg-steel-600 active:bg-steel-700",
        className
      )}
    >
      {children}
      <span className="cta-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}

export function SecondaryCta({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "button-motion inline-flex items-center justify-center border border-divider px-6 py-4 font-heading text-[15px] font-semibold text-ink hover:bg-ink/5 active:bg-ink/10",
        className
      )}
    >
      {children}
    </Link>
  );
}

/* Chip fill tag (Steel 100 on Steel 800 text). */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="bg-steel-100 px-3 py-1 font-heading text-[11px] tracking-wordmark text-steel-800">
      {children}
    </span>
  );
}
