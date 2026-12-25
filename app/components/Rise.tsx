'use client'
import classNames from "classnames";
import { motion } from "motion/react";
import { Children, useRef } from "react";
import { easeOut } from "../utils/motion";
import { useShown } from "./useShown";

interface RiseProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "p" | "dt" | "div" | "span";
  className?: string;
  delay?: number;
}

// Words come up from behind an invisible edge, one after another.
// Anything that isn't plain text, like a picture in a sentence, moves as one word.
const Rise = ({ children, as: Tag = "p", className, delay = 0 }: RiseProps) => {
  const ref = useRef<HTMLElement>(null);
  const shown = useShown(ref as React.RefObject<Element | null>, 0.2);
  const words = Children.toArray(children).flatMap<React.ReactNode>((child) => (typeof child === "string" ? child.split(/(\s+)/).filter(Boolean) : [child]));
  const step = Math.min(0.06, 0.5 / words.length);

  return (
    <Tag ref={ref as React.RefObject<never>} className={classNames(Tag === "span" && "tracking-[inherit]", className)}>
      {words.map((word, idx) => {
        if (typeof word === "string" && !word.trim()) return " ";
        if (typeof word === "object" && word && "type" in word && word.type === "br") return word;

        return (
          <span key={idx} className="inline-block tracking-[inherit] [clip-path:inset(-0.12em_-0.1em_-0.2em)]">
            <motion.span
              initial={{ y: "135%" }}
              animate={{ y: shown ? "0%" : "135%" }}
              transition={{ duration: 1, ease: easeOut, delay: delay + idx * step }}
              className="inline-block tracking-[inherit]"
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
};

export default Rise;
