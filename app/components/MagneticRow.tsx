'use client'
import classNames from "classnames";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useState } from "react";
import { easeOut } from "../utils/motion";

interface MagneticRowProps {
  children: React.ReactNode;
  className?: string;
}

// A row in a list that fills with a solid bar when pointed at. The bar comes in from the
// side the pointer came from and leaves the way it went, so moving down a list looks like
// one bar sticking to the pointer. Children can react with "group-data-active/row:".
const MagneticRow = ({ children, className }: MagneticRowProps) => {
  const [active, setActive] = useState(false);
  const still = useReducedMotion();
  const y = useMotionValue("-101%");

  const sideOf = ({ clientY, currentTarget }: React.PointerEvent) => {
    const { top, height } = currentTarget.getBoundingClientRect();
    return clientY < top + height / 2 ? "-101%" : "101%";
  };

  const fill = (from: string) => {
    if (active) return;
    setActive(true);
    y.jump(from);
    if (still) y.jump("0%");
    else animate(y, "0%", { duration: 0.45, ease: easeOut });
  };

  const empty = (to: string) => {
    setActive(false);
    if (still) y.jump(to);
    else animate(y, to, { duration: 0.45, ease: easeOut });
  };

  return (
    <div
      data-active={active || undefined}
      onPointerEnter={(event) => event.pointerType === "mouse" && fill(sideOf(event))}
      onPointerLeave={(event) => event.pointerType === "mouse" && empty(sideOf(event))}
      onFocus={(event) => event.target.matches(":focus-visible") && fill("-101%")}
      onBlur={() => empty("101%")}
      className={classNames("group/row relative overflow-hidden transition-colors duration-200 data-active:text-white", className)}
    >
      <motion.span aria-hidden="true" style={{ y }} className="absolute inset-0 block bg-ink" />
      <div className="relative">{children}</div>
    </div>
  );
};

export default MagneticRow;
