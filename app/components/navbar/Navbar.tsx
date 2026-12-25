'use client'
import { links } from "@/app/utils/data";
import Link from "next/link";
import { useRef } from "react";
import Blank from "../Blank";
import Handwriting from "../Handwriting";
import Logo from "../Logo";
import Rise from "../Rise";
import RollText from "../RollText";
import SocialLinks from "../SocialLinks";
import ReturningBar from "./ReturningBar";

interface NavbarProps {
    // The sections live on the homepage, so other pages link back to it.
    onHome?: boolean;
}

const Navbar = ({ onHome = false }: NavbarProps) => {
    const base = onHome ? "" : "/";
    const menuRef = useRef<HTMLDialogElement>(null);

    const openMenu = () => {
        menuRef.current?.showModal();
        document.documentElement.style.overflow = "hidden";
    };

    // Runs however the menu closes: the button, a link or the Escape key.
    const handleClose = () => {
        document.documentElement.style.overflow = "";
    };

    const closeMenu = () => {
        // Unlock scrolling first so the link that was tapped can scroll to its section.
        handleClose();
        menuRef.current?.close();
    };

    const bar = (
        <>
            <Link href={onHome ? "#home" : "/"} className="group/logo -my-2 py-2"><Logo /></Link>
            <button type="button" onClick={openMenu} aria-haspopup="dialog" className="group/roll -my-3 cursor-pointer py-3"><RollText>Menu</RollText></button>
        </>
    );

    return (
        <nav aria-label="Main" className="flex items-center justify-between py-4 md:py-5">
            {bar}
            <ReturningBar>{bar}</ReturningBar>

            <dialog
                ref={menuRef}
                onClose={handleClose}
                aria-label="Menu"
                data-lenis-prevent
                className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-crimson text-white"
            >
                <div className="relative mx-auto flex min-h-full max-w-[1760px] flex-col px-4 pb-8 pt-4 md:px-6 md:pb-10 md:pt-5">
                    <div className="flex items-center justify-between">
                        <Logo />
                        <button type="button" onClick={closeMenu} className="group/roll -my-3 cursor-pointer py-3"><RollText>Close</RollText></button>
                    </div>
                    <ul className="mt-12 font-display text-[clamp(2.5rem,15.4vw,5rem)] font-black leading-[1.12] md:mt-[5vh] md:text-[clamp(3.5rem,min(9.5vw,13.5vh),10rem)] md:leading-none">
                        {links.map((link, idx) => (
                            <li key={link.path} className="tracking-[-0.03em]">
                                <Link href={base + link.path} onClick={closeMenu} className="inline-block transition-transform duration-500 ease-out hover:translate-x-[0.15em] focus-visible:translate-x-[0.15em] motion-reduce:transition-none"><Rise as="span" delay={0.25 + idx * 0.06}>{link.name}</Rise></Link>
                            </li>
                        ))}
                    </ul>
                    <div className="my-8 mr-2 size-44 rotate-[5deg] self-end text-ink md:absolute md:bottom-10 md:right-10 md:m-0 md:size-[min(24vw,42vh)]">
                        <Blank delay={0.3} className="@container size-full bg-blush">
                            <Handwriting delay={0.9} className="left-[16%] top-[20%] -rotate-[8deg] text-[36cqw] text-crimson">your<br />idea?</Handwriting>
                        </Blank>
                    </div>
                    <div className="mt-auto md:pt-10">
                        <Link href={`${base}#contact`} onClick={closeMenu} className="group/roll inline-block bg-white px-8 py-6 font-display text-[1.625rem] font-black leading-none tracking-[-0.02em] text-ink"><RollText>Fill the blank</RollText></Link>
                        <SocialLinks className="mt-6" />
                    </div>
                </div>
            </dialog>
        </nav>
    );
};

export default Navbar;
