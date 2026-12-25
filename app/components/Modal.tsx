'use client';

import { motion, useIsPresent } from "motion/react";
import { useEffect, useRef } from "react";
import { Buttonvariants } from "./navbar/Anime";


interface ModalProps {
    onClose: () => void;
}

const Modal = ({ onClose }: ModalProps) => {
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const isPresent = useIsPresent();

    // Lock page scroll and hold focus until the modal starts closing.
    useEffect(() => {
        if (!isPresent) return;

        const root = document.documentElement;
        const { overflow, scrollbarGutter } = root.style;
        const previousFocus = document.activeElement;

        // Keep the scrollbar's space reserved so the page doesn't shift.
        if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
        root.style.overflow = "hidden";
        closeButtonRef.current?.focus({ preventScroll: true });

        return () => {
            root.style.overflow = overflow;
            root.style.scrollbarGutter = scrollbarGutter;
            if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
        };
    }, [isPresent]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }

            // The close button is the only focusable element, so keep focus on it.
            if (event.key === "Tab" && isPresent) {
                event.preventDefault();
                closeButtonRef.current?.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose, isPresent]);

    return (
        <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(5px)", transition: { duration: 0.3 } }}
            exit={{ opacity: 0, transition: { delay: 0.3 } }}
            onClick={onClose}
            data-lenis-prevent
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.3, delay: 0.3, type: "spring", bounce: 0.35 } }}
            initial={{ opacity: 0, scale: 0.8 }}
            exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.3 } }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="bg-paper w-full max-w-xs sm:max-w-sm min-h-48 p-4 rounded-lg relative">
                <div className="absolute top-2 right-2 flex items-center justify-end">
                    <motion.button
                        ref={closeButtonRef}
                        type="button"
                        aria-label="Close modal"
                        onClick={onClose}
                        variants={Buttonvariants}
                        whileHover="hover"
                        whileTap="tap"
                        className="bg-white size-9 shadow-sm relative cursor-pointer rounded-full flex items-center justify-center">
                        <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
                            <line x1="1" y1="1" x2="19" y2="19" strokeWidth="2" strokeLinecap="round" className="stroke-dark-grey" />
                            <line x1="19" y1="1" x2="1" y2="19" strokeWidth="2" strokeLinecap="round" className="stroke-dark-grey" />
                        </svg>
                    </motion.button>
                </div>
                <div className="flex items-center justify-center h-full">
                    <p id="concept-modal-title" className="text-dark-grey text-lg">This project is just a concept.</p>
                </div>
            </motion.div>
        </motion.div>

    );
};
export default Modal
