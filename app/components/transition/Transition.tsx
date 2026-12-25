'use client'
import { projects } from "@/app/utils/data";
import { easeInOut } from "@/app/utils/motion";
import classNames from "classnames";
import { animate, useReducedMotion } from "motion/react";
import { TransitionRouter } from "next-transition-router";
import { useCallback, useRef, useState } from "react";
import { CoveredContext } from "../useShown";

const homeScene = { className: "bg-crimson", note: "back to blank" };

const sceneFor = (href = "/") => {
    const project = projects.find(({ slug }) => href.split(/[?#]/)[0].endsWith(`/${slug}`));
    return project ? { className: project.home.className, note: project.name } : homeScene;
};

// Between pages, a blank in the next page's colour slides up over the screen,
// then carries on up to show what filled it.
const Transition = ({ children }: { children: React.ReactNode }) => {
    const curtainRef = useRef<HTMLDivElement>(null);
    const [covered, setCovered] = useState(false);
    const [scene, setScene] = useState(homeScene);
    const still = useReducedMotion();

    const move = useCallback((from: string, to: string, fades: [number, number]) => {
        const curtain = curtainRef.current;
        if (!curtain) return Promise.resolve();
        curtain.style.visibility = "visible";

        // Visitors who ask for less motion get a plain fade.
        return still
            ? animate(curtain, { y: "0%", opacity: fades }, { y: { duration: 0 }, opacity: { duration: 0.2 } })
            : animate(curtain, { y: [from, to] }, { duration: 0.7, ease: easeInOut });
    }, [still]);

    // These keep the same identity between renders. The router starts the step again when they change.
    const leave = useCallback(async (next: () => void, _from?: string, to?: string) => {
        setScene(sceneFor(to));
        await move("100%", "0%", [0, 1]);
        setCovered(true);
        next();
    }, [move]);

    const enter = useCallback((next: () => void) => {
        const lift = setTimeout(async () => {
            setCovered(false);
            await move("0%", "-100%", [1, 0]);
            if (curtainRef.current) curtainRef.current.style.visibility = "hidden";
            next();
        }, still ? 50 : 350);
        return () => clearTimeout(lift);
    }, [move, still]);

    return (
        <TransitionRouter auto leave={leave} enter={enter}>
            <CoveredContext value={covered}>
                <div className="min-h-screen">{children}</div>
            </CoveredContext>
            <div ref={curtainRef} aria-hidden="true" className={classNames("fixed inset-0 z-50 grid place-items-center text-white", scene.className)} style={{ visibility: "hidden" }}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" stroke="currentColor" className="absolute inset-0 size-full opacity-40">
                    <path d="M0 0L100 100M100 0L0 100" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
                <p className={classNames("relative px-6 py-2", scene.className)}>
                    <span className="shiver block text-center font-hand text-[clamp(4.5rem,13vw,13rem)] leading-[0.9]">{scene.note}</span>
                </p>
            </div>
        </TransitionRouter>
    );
};

export default Transition;
