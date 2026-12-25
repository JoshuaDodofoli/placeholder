'use client'
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { easeOut } from "../utils/motion";
import { wordmarks, type WordmarkName } from "../utils/wordmarks";
import { useShown } from "./useShown";

interface WordmarkProps {
  name: WordmarkName;
  className?: string;
  delay?: number;
}

// Letters rise one after another, and squash when the pointer touches them.
const Wordmark = ({ name, className, delay = 0 }: WordmarkProps) => {
  const { width, height, letters } = wordmarks[name];
  const ref = useRef<SVGSVGElement>(null);
  const shown = useShown(ref, 0.2);
  const still = useReducedMotion();

  const squash = (event: React.MouseEvent<SVGPathElement>) => {
    if (still) return;
    event.currentTarget.animate(
      { transform: ["scaleY(1)", "scaleY(0.8)", "scaleY(1.05)", "scaleY(0.98)", "scaleY(1)"] },
      { duration: 700, easing: "ease-out" },
    );
  };

  return (
    <svg ref={ref} viewBox={`0 0 ${width} ${height}`} className={className} style={{ clipPath: "inset(-5% -2% -5% -2%)" }} fill="currentColor" aria-hidden="true">
      {letters.map((letter, idx) => (
        <motion.g
          key={idx}
          initial={{ y: height * 1.2 }}
          animate={{ y: shown ? 0 : height * 1.2 }}
          transition={{ duration: 1.2, ease: easeOut, delay: delay + (idx / letters.length) * 0.35 }}
        >
          <path d={letter} onMouseEnter={squash} className="origin-bottom [transform-box:fill-box]" />
        </motion.g>
      ))}
    </svg>
  );
};

export default Wordmark;
