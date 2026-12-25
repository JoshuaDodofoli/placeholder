'use client'
import { motion, type HTMLMotionProps } from "motion/react";

interface TiltProps extends HTMLMotionProps<"div"> {
  rotate: number;
}

// Sits straight, then settles at an angle once it scrolls into view.
const Tilt = ({ rotate, ...props }: TiltProps) => {
  return (
    <motion.div
      initial={{ rotate: 0 }}
      whileInView={{ rotate }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", duration: 0.9, bounce: 0.45 }}
      {...props}
    />
  );
};

export default Tilt;
