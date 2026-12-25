'use client'
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { loose } from "../utils/motion";
import { useShown } from "./useShown";

interface TiltProps {
  children: React.ReactNode;
  rotate: number;
  straighten?: boolean; // sit straight while the pointer is over it
  lift?: number; // pixels to rise while the pointer is over it
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

const limit = (value: number, max: number) => Math.max(-max, Math.min(max, value));

// Lands at an angle once it scrolls into view. A pointer sweeping across knocks it
// in the same direction, and it swings back.
const Tilt = ({ children, rotate, straighten = false, lift = 0, delay = 0, className, style }: TiltProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useShown(ref, 0.2);
  const still = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const angle = useMotionValue(0);

  useEffect(() => {
    if (!shown) return;
    if (still) {
      angle.jump(rotate);
      return;
    }
    const landing = animate(angle, rotate, { type: "spring", duration: 1, bounce: 0.5, delay });
    return () => landing.stop();
  }, [shown, still, rotate, delay, angle]);

  const arriving = useRef(false);

  // The browser only reports speed on move events, so the first move after arriving does the knocking.
  const knock = ({ pointerType, movementX, movementY }: React.PointerEvent) => {
    if (still || !shown || !arriving.current || pointerType !== "mouse") return;
    arriving.current = false;
    animate(x, 0, { ...loose, velocity: limit(movementX * 45, 1500) });
    animate(y, -lift, { ...loose, velocity: limit(movementY * 45, 1500) });
    animate(angle, straighten ? 0 : rotate, { ...loose, velocity: limit(movementX * 10, 260) });
  };

  const settle = ({ pointerType }: React.PointerEvent) => {
    if (still || !shown || pointerType !== "mouse") return;
    animate(y, 0, loose);
    animate(angle, rotate, loose);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={shown ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
      transition={{ scale: { type: "spring", duration: 0.9, bounce: 0.35, delay }, opacity: { duration: 0.15, delay } }}
      onPointerEnter={() => { arriving.current = true; }}
      onPointerMove={knock}
      onPointerLeave={settle}
      className={className}
      style={{ ...style, x, y, rotate: angle }}
    >
      {children}
    </motion.div>
  );
};

export default Tilt;
