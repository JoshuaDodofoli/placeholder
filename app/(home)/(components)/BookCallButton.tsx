'use client'
import Modal from "@/app/components/Modal";
import { AnimatePresence } from "motion/react";
import { useState } from "react";

const BookCallButton = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <>
            <button type="button" onClick={() => setIsOpen(true)} className="flex w-full max-w-xs items-center justify-between gap-3 cursor-pointer bg-white p-2 text-left sm:w-auto">
                <div className="flex min-w-0 items-center gap-3 sm:mr-8">
                    <div className="size-12 sm:size-15 shrink-0 rounded-lg bg-black flex items-center justify-center">
                        <div className="size-7 sm:size-8 bg-paper rounded-lg" />
                    </div>
                    <div className="flex min-w-0 flex-col">
                        <span className="text-sm text-dark-grey">Project discovery</span>
                        <p className="text-sm font-medium">Book a call</p>
                    </div>
                </div>
                <div className="size-10 shrink-0 bg-paper flex items-center justify-center rounded-full">
                    <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
                        <line x1="0" y1="6" x2="18" y2="6" stroke="black" strokeWidth="2" strokeLinecap="round" />
                        <line x1="12" y1="1" x2="19" y2="6" stroke="black" strokeWidth="2" strokeLinecap="round" />
                        <line x1="12" y1="11" x2="19" y2="6" stroke="black" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <Modal onClose={() => setIsOpen(false)} />
                )}
            </AnimatePresence>
        </>
    );
};

export default BookCallButton;
