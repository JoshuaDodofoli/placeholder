'use client'
import classNames from "classnames";
import { motion } from "motion/react";
import { useRef } from "react";
import { useShown } from "./useShown";

interface HandwritingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  inline?: boolean; // keep in the flow, for when a parent sets the position
}

// A decorative note, revealed left to right as if it were being written.
// It keeps shivering slightly, like two frames of a hand-drawn film.
const Handwriting = ({ children, className, delay = 0.2, inline = false }: HandwritingProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useShown(ref);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={classNames("shiver pointer-events-none z-10 block font-hand leading-[0.9]", !inline && "absolute", !className?.includes("whitespace-") && "whitespace-nowrap", className)}
    >
      <motion.span
        initial={{ clipPath: "inset(-20% 100% -20% -5%)" }}
        animate={{ clipPath: shown ? "inset(-20% -5% -20% -5%)" : "inset(-20% 100% -20% -5%)" }}
        transition={{ duration: 0.9, delay, ease: "easeInOut" }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
};

export default Handwriting;
