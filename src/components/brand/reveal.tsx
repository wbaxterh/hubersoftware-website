import type { HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article";
  delay?: number;
};

// Content is visible in server HTML. SiteMotion progressively enhances it.
export function Reveal({ as: Element = "div", delay = 0, ...props }: RevealProps) {
  return (
    <Element
      {...props}
      data-reveal=""
      data-reveal-delay={Math.min(200, Math.max(0, delay))}
    />
  );
}
