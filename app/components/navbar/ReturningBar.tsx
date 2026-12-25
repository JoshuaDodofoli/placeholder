'use client'
import { easeOut } from "@/app/utils/motion";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import Frame from "../Frame";

const top = 120; // above this the page's own nav is on screen
const upBy = 24; // pixels to scroll up before the bar comes back
const downBy = 8; // pixels to scroll down before it leaves again

// The nav again, sliding down from the top edge when the visitor scrolls back up a little.
const ReturningBar = ({ children }: { children: React.ReactNode }) => {
    const { scrollY } = useScroll();
    const turnedAt = useRef(0); // where the scroll last changed direction
    const [shown, setShown] = useState<boolean | null>(null); // null until it first appears

    useMotionValueEvent(scrollY, "change", (value) => {
        // Phones let the page bounce past its ends. That isn't a change of direction.
        const end = document.documentElement.scrollHeight - window.innerHeight;
        const y = Math.max(0, Math.min(value, end));
        const previous = Math.max(0, Math.min(scrollY.getPrevious() ?? 0, end));

        if (y < top) {
            turnedAt.current = y;
            setShown((current) => current && false);
            return;
        }

        // While shown, remember the highest point reached. While hidden, the lowest.
        if (shown ? y < previous && y < turnedAt.current : y > previous && y > turnedAt.current) turnedAt.current = y;

        if (shown && y - turnedAt.current > downBy) {
            turnedAt.current = y;
            setShown(false);
        } else if (!shown && turnedAt.current - y > upBy) {
            turnedAt.current = y;
            setShown(true);
        }
    });

    if (shown === null) return null;

    // Placed on the body because the header it belongs to moves as the page scrolls.
    // It has no background: the words invert whatever is behind them, so they read over any colour.
    return createPortal(
        <AnimatePresence>
            {shown && (
                <motion.nav
                    aria-label="Main, while scrolling"
                    initial={{ y: "-100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.45, ease: easeOut }}
                    className="pointer-events-none fixed inset-x-0 top-0 z-40 text-white mix-blend-difference"
                >
                    <Frame className="flex items-center justify-between py-4 *:pointer-events-auto md:py-5">{children}</Frame>
                </motion.nav>
            )}
        </AnimatePresence>,
        document.body,
    );
};

export default ReturningBar;
