import type { Transition } from "motion/react";

// Fast start, long soft landing. For anything arriving.
export const easeOut = [0.16, 1, 0.35, 1] as const;
// Slow, fast, slow. For the curtain between pages.
export const easeInOut = [0.76, 0, 0.24, 1] as const;
// A loose spring that swings past its mark, like paper on a pin.
export const loose: Transition = { type: "spring", stiffness: 70, damping: 7 };
