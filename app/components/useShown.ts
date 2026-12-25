'use client'
import { useInView } from "motion/react";
import { createContext, useContext, type RefObject } from "react";

// True while the curtain between two pages hides the screen.
export const CoveredContext = createContext(false);

// Turns true once an element has scrolled into view and nothing is covering it,
// so entrances wait for the curtain to lift.
export const useShown = (ref: RefObject<Element | null>, amount = 0.3) => {
  const inView = useInView(ref, { once: true, amount });
  const covered = useContext(CoveredContext);
  return inView && !covered;
};
