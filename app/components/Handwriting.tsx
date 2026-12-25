'use client'
import classNames from "classnames";
import { motion } from "motion/react";

interface HandwritingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

// A decorative note, revealed left to right as if it were being written.
const Handwriting = ({ children, className, delay = 0.2 }: HandwritingProps) => {
  return (
    <motion.span
      aria-hidden="true"
      initial="hidden"
      whileInView="written"
      viewport={{ once: true }}
      className={classNames("pointer-events-none absolute z-10 block whitespace-nowrap font-hand leading-[0.9]", className)}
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
