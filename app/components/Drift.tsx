'use client'
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface DriftProps {
  children: React.ReactNode;
  by: number; // percent of its own height, up or down, between entering and leaving the screen
  className?: string;
  style?: React.CSSProperties;
}

// Moves a little faster or slower than the page as it scrolls past.
export const Drift = ({ children, by, className, style }: DriftProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : [`${by}%`, `${-by}%`]);

  return <motion.div ref={ref} className={className} style={{ ...style, y }}>{children}</motion.div>;
};

// Holds its content back as it leaves the top of the screen, so the next section
// looks like it slides over this one.
export const SlideUnder = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["0%", "28%"]);

  return (
    <div ref={ref} className="relative overflow-clip">
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};
