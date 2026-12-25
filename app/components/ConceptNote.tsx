'use client'
import { createContext, useCallback, useContext, useRef, useState } from "react";
import Blank from "./Blank";
import Handwriting from "./Handwriting";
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
        className="pop m-auto max-h-[calc(100dvh-3rem)] w-[calc(100%-2.5rem)] max-w-[36rem] -rotate-2 overflow-y-auto overscroll-contain bg-blush text-ink backdrop:bg-ink/75"
      >
        <div className="p-5 md:p-8">
          {/* A new key each time, so the box is drawn again. Hidden on phones held sideways, where it won’t fit. */}
          <Blank key={opened} delay={0.15} className="@container h-36 bg-white md:h-48 [@media(max-height:30rem)]:hidden">
            <Handwriting delay={0.6} className="inset-x-0 top-[24%] -rotate-[5deg] text-center text-[20cqw] text-crimson">you got us!</Handwriting>
          </Blank>
          <h2 id="concept-title" className="mt-6 font-display text-[clamp(2rem,9vw,3rem)] font-black leading-[0.95] tracking-[-0.03em] md:mt-8 [@media(max-height:30rem)]:mt-0">None of this is&nbsp;real</h2>
          <p id="concept-text" className="mt-4">This whole project is just a concept, made for a portfolio. There’s no studio and no inbox, so nothing gets sent anywhere.</p>
          <button type="button" onClick={close} className="group/roll mt-6 cursor-pointer bg-ink px-7 py-5 font-display text-[1.375rem] font-black leading-none tracking-[-0.02em] text-white transition-transform hover:-rotate-2 active:scale-95 md:mt-8"><RollText>Fair enough</RollText></button>
        </div>
      </dialog>
    </ConceptContext>
  );
};

export default ConceptNote;
