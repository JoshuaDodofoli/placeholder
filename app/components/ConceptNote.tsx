'use client'
import { createContext, useCallback, useContext, useRef, useState } from "react";
import Handwriting from "./Handwriting";
import Loop from "./loops/Loop";
import RollText from "./RollText";

const ConceptContext = createContext<() => void>(() => {});

// Opens the "none of this is real" note, for anything that has nowhere to go.
export const useConceptNote = () => useContext(ConceptContext);

// Placeholder is a portfolio piece, so the form and the footer links own up to it here.
const ConceptNote = ({ children }: { children: React.ReactNode }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const unlockRef = useRef<() => void>(() => {});
  const [opened, setOpened] = useState(0);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    // Keep what was there before: the menu may be open underneath with scrolling already locked.
    const { style, clientWidth } = document.documentElement;
    const { overflow, paddingRight } = style;
    style.paddingRight = `${window.innerWidth - clientWidth}px`;
    style.overflow = "hidden";
    unlockRef.current = () => {
      style.overflow = overflow;
      style.paddingRight = paddingRight;
    };

    setOpened((count) => count + 1);
    dialog.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <ConceptContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={() => unlockRef.current()}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        aria-labelledby="concept-title"
        aria-describedby="concept-text"
        data-lenis-prevent
        className="pop m-auto w-[calc(100%-2.5rem)] max-w-[34rem] overflow-visible bg-transparent text-ink backdrop:bg-ink/80"
      >
        {/* Only the sheet behind is tilted. Small text drawn at an angle looks rough. */}
        <div aria-hidden="true" className="absolute inset-0 -rotate-[4deg] bg-cobalt" />
        <div className="relative max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-blush">
          {/* Hidden on phones held sideways, where it won’t fit. */}
          <div className="relative [@media(max-height:30rem)]:hidden">
            <div className="relative aspect-[400/230] overflow-hidden">
              <Loop name="stare" alt="" />
            </div>
            {/* A new key each time, so the note is written again. */}
            <div key={opened} className="absolute -bottom-9 right-3 rotate-[4deg] bg-white px-4 pb-2.5 pt-3.5 md:-bottom-16 md:right-6 md:px-6 md:pb-4 md:pt-5">
              <Handwriting inline delay={0.45} className="text-[2.125rem] text-crimson md:text-[3.25rem]">you got us!</Handwriting>
            </div>
          </div>
          <div className="px-5 pb-6 pt-12 md:px-8 md:pb-8 md:pt-16 [@media(max-height:30rem)]:py-6">
            <h2 id="concept-title" className="text-balance [@media(max-height:30rem)]:text-wrap [@media(max-height:30rem)]:text-[2.5rem] font-display text-[clamp(2.25rem,10.5vw,3.5rem)] font-black leading-[0.92] tracking-[-0.035em]">None of this is&nbsp;real</h2>
            <p id="concept-text" className="mt-4 text-pretty text-[1.125rem] leading-[1.4] tracking-[-0.01em] md:mt-5 md:text-[1.375rem] md:leading-[1.35]">This whole project is just a concept. There’s no studio and no inbox, so nothing gets sent anywhere.</p>
            <button type="button" onClick={close} className="group/roll mt-7 cursor-pointer bg-ink px-7 py-5 font-display text-[1.375rem] font-black leading-none tracking-[-0.02em] text-white transition-transform hover:-rotate-2 active:scale-95 md:mt-8"><RollText>Fair enough</RollText></button>
          </div>
        </div>
      </dialog>
    </ConceptContext>
  );
};

export default ConceptNote;
