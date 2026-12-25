'use client'
import classNames from "classnames";
import { motion } from "motion/react";

interface HandwritingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  inline?: boolean; // keep in the flow, for when a parent sets the position
}

// A decorative note, revealed left to right as if it were being written.
const Handwriting = ({ children, className, delay = 0.2, inline = false }: HandwritingProps) => {
  return (
    <motion.span
      aria-hidden="true"
      initial="hidden"
      whileInView="written"
      viewport={{ once: true }}
      className={classNames("pointer-events-none z-10 block font-hand leading-[0.9]", !inline && "absolute", !className?.includes("whitespace-") && "whitespace-nowrap", className)}
    >
      <motion.span
        variants={{
          hidden: { clipPath: "inset(-20% 100% -20% -5%)" },
          written: { clipPath: "inset(-20% -5% -20% -5%)" },
        }}
        transition={{ duration: 0.9, delay, ease: "easeInOut" }}
        className="block"
      >
        {children}
      </motion.span>
    </motion.span>
  );
};

export default Handwriting;
