'use client'
import { cubicBezier, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";

interface DriftProps {
  children: React.ReactNode;
  by: number; // percent of its own height it starts away from its place
  className?: string;
  style?: React.CSSProperties;
}

const settle = cubicBezier(0.3, 0.4, 0.6, 1);

// Slides into place as it scrolls up to the middle of the screen, then stays there.
// Scrolling back never plays it in reverse.
export const Drift = ({ children, by, className, style }: DriftProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const furthest = useRef(0);
  const still = useReducedMotion();
  const y = useMotionValue(`${by}%`);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progress <= furthest.current) return;
    furthest.current = progress;
    y.set(`${by * (1 - settle(progress))}%`);
  });

  return <motion.div ref={ref} className={className} style={{ ...style, y: still ? 0 : y }}>{children}</motion.div>;
};

// Holds its content back as it leaves the top of the screen, so the next section
// looks like it slides over this one. Once it has left, it stays in place for good.
export const SlideUnder = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const still = useReducedMotion();
  const y = useMotionValue("0%");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (played.current) return;
    played.current = progress >= 1;
    // It is off screen by now, so nobody sees it go back to its place.
    y.set(played.current ? "0%" : `${progress * 28}%`);
  });

  return (
    <div ref={ref} className="relative overflow-clip">
      <motion.div style={{ y: still ? 0 : y }}>{children}</motion.div>
    </div>
  );
};
