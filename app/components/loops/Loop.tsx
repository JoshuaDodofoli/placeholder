'use client'
import classNames from "classnames";
import { useInView } from "motion/react";
import { useRef } from "react";
import styles from "./Loop.module.css";
import Stairs from "./Stairs";
import Stare from "./Stare";
import Stretch from "./Stretch";
import Stroll from "./Stroll";
import Turn from "./Turn";

const loops = {
  stairs: { Art: Stairs, viewBox: "0 0 400 500" },
  stare: { Art: Stare, viewBox: "0 0 400 500" },
  stretch: { Art: Stretch, viewBox: "0 0 440 540" },
  stroll: { Art: Stroll, viewBox: "0 0 400 500" },
  turn: { Art: Turn, viewBox: "0 0 400 400" },
};

export type LoopName = keyof typeof loops;

// A short animation that repeats without a visible join. It only runs while on screen.
const Loop = ({ name, alt }: { name: LoopName; alt: string }) => {
  const ref = useRef<SVGSVGElement>(null);
  const onScreen = useInView(ref);
  const { Art, viewBox } = loops[name];

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={!alt || undefined}
      className={classNames("absolute inset-0 size-full", styles.loop, onScreen && styles.playing)}
    >
      <Art />
    </svg>
  );
};

export default Loop;
