// Two rotationally symmetric halves with a diagonal cut through the H.
// Fonts come from the layout's --font-body / --font-heading variables.
const COLORS = {
  default: { stem: "#1d1f20", bar: "#5980a6", name: "#1d1f20", sub: "#7a7a7d" },
  inverse: { stem: "#f2f2f3", bar: "#94bce3", name: "#f2f2f3", sub: "#9a9ea4" },
} as const;

type Variant = keyof typeof COLORS;

export function HuberMark({
  size = 40,
  variant = "default",
  decorative = false,
}: {
  size?: number;
  variant?: Variant;
  decorative?: boolean;
}) {
  const c = COLORS[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Huber Software"}
      aria-hidden={decorative || undefined}
    >
      <path d="M6 14 21 5V25H35L26 39H21V51L6 60Z" fill={c.stem} />
      <path d="M58 50 43 59V39H29L38 25H43V13L58 4Z" fill={c.bar} />
    </svg>
  );
}

export function HuberLogo({
  size = 40,
  variant = "default",
  className,
}: {
  size?: number;
  variant?: Variant;
  className?: string;
}) {
  const c = COLORS[variant];
  return (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: size * 0.35 }}
    >
      <HuberMark size={size} variant={variant} decorative />
      <span
        style={{ display: "inline-flex", flexDirection: "column", gap: size * 0.075 }}
      >
        <span
          style={{
            fontFamily: "var(--font-body), system-ui, sans-serif",
            fontSize: size * 0.525,
            fontWeight: 700,
            letterSpacing: "0.08em",
            lineHeight: 1,
            color: c.name,
          }}
        >
          HUBER
        </span>
        <span
          style={{
            fontFamily: "var(--font-heading), system-ui, sans-serif",
            fontSize: size * 0.32,
            fontWeight: 500,
            letterSpacing: "0.22em",
            lineHeight: 1,
            color: c.sub,
          }}
        >
          SOFTWARE
        </span>
      </span>
    </span>
  );
}
