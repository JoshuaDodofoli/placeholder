'use client'
import classNames from "classnames";
import { motion } from "motion/react";
import { useRef } from "react";
import { easeInOut, easeOut } from "../utils/motion";
import { useShown } from "./useShown";

interface BlankProps {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
}

// Drawn in order: around the box, then the cross.
const edges = [
  { x1: 0, y1: 0, x2: 100, y2: 0, hidden: { scaleX: 0 }, style: { originX: 0 } },
  { x1: 100, y1: 0, x2: 100, y2: 100, hidden: { scaleY: 0 }, style: { originY: 0 } },
  { x1: 100, y1: 100, x2: 0, y2: 100, hidden: { scaleX: 0 }, style: { originX: 1 } },
  { x1: 0, y1: 100, x2: 0, y2: 0, hidden: { scaleY: 0 }, style: { originY: 1 } },
];
const crosses = [
  { x1: 0, y1: 0, x2: 100, y2: 100 },
  { x1: 100, y1: 0, x2: 0, y2: 100 },
];

// The crossed box designers draw where a picture will go. Children fill the blank.
const Blank = ({ children, className, delay = 0 }: BlankProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useShown(ref, 0.2);

  return (
    <div ref={ref} className={classNames("relative", className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" stroke="currentColor" className="absolute inset-0 size-full">
        {/* The outer half of each edge is cut off by the box, leaving 2px. */}
        {edges.map(({ hidden, style, ...line }, idx) => (
          <motion.line
            key={idx}
            {...line}
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
            style={style}
            initial={hidden}
            animate={shown ? { scaleX: 1, scaleY: 1 } : hidden}
            transition={{ duration: 0.22, ease: easeInOut, delay: delay + idx * 0.09 }}
          />
        ))}
        {crosses.map((line, idx) => (
          <motion.line
            key={idx}
            {...line}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            initial={{ scale: 0 }}
            animate={{ scale: shown ? 1 : 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: delay + 0.25 + idx * 0.1 }}
          />
        ))}
      </svg>
      {children}
    </div>
  );
};

export default Blank;
