import type { Transition } from "motion/react";

/**
 * Typed design-system tokens mirroring the CSS custom properties in `src/index.css`.
 * Components should reference CSS variables (`var(--...)`) or Tailwind token classes
 * rather than hardcoded hex values.
 */
export const TICKET_MOTION = {
  ease: [0.22, 1, 0.36, 1] as const,
  durationFast: 0.18,
  durationBase: 0.35,
  durationSlow: 0.65,
  staggerStep: 0.055,
  springSnappy: {
    type: "spring",
    stiffness: 420,
    damping: 34,
    mass: 0.7,
  } satisfies Transition,
  cardEnter: (index = 0): Transition => ({
    duration: 0.4,
    delay: index * 0.055,
    ease: [0.22, 1, 0.36, 1],
  }),
} as const;

export const CHART_PALETTE_VARS = {
  series1: "var(--chart-1)",
  series2: "var(--chart-2)",
  series3: "var(--chart-3)",
  series4: "var(--chart-4)",
  series5: "var(--chart-5)",
} as const;

export const FONT_TOKENS = {
  display: "var(--font-display)",
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
} as const;

export const SPACING_TOKENS = {
  pageGap: "space-y-6",
  gridGap: "gap-5",
  cardPadding: "p-5 sm:p-6",
  ticketRadius: "rounded-3xl",
  controlRadius: "rounded-xl",
} as const;
