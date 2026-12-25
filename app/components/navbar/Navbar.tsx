'use client'
import { links } from "@/app/utils/data";
import Link from "next/link";
import { useRef } from "react";
import Blank from "../Blank";
import Handwriting from "../Handwriting";
import Rise from "../Rise";
import RollText from "../RollText";
import SocialLinks from "../SocialLinks";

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

    return (
        <nav aria-label="Main" className="flex items-center justify-between py-4 md:py-5">
            <Link href={onHome ? "#home" : "/"} className="group/roll"><RollText>Placeholder</RollText></Link>
            <ul className="hidden gap-8 md:flex">
                {links.map((link) => (
                    <li key={link.path}>
                        <Link href={base + link.path} className="group/roll"><RollText>{link.name}</RollText></Link>
                    </li>
                ))}
            </ul>
            <Link href={`${base}#contact`} className="group/roll hidden border-b md:block"><RollText>Fill the blank</RollText></Link>
            <button type="button" onClick={openMenu} aria-haspopup="dialog" className="-my-3 cursor-pointer py-3 underline underline-offset-4 md:hidden">Menu</button>

            <dialog
                ref={menuRef}
                onClose={handleClose}
                aria-label="Menu"
                data-lenis-prevent
                className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-crimson text-white md:hidden"
            >
                <div className="flex min-h-full flex-col px-4 pb-8 pt-4">
                    <div className="flex justify-between">
                        <span>Placeholder</span>
                        <button type="button" onClick={closeMenu} className="-my-3 cursor-pointer py-3 underline underline-offset-4">Close</button>
                    </div>
                    <ul className="mt-12 font-display text-[clamp(2.5rem,15.4vw,5rem)] font-black leading-[1.12]">
                        {links.map((link, idx) => (
                            <li key={link.path} className="tracking-[-0.03em]">
                                <Link href={base + link.path} onClick={closeMenu}><Rise as="span" delay={0.25 + idx * 0.06}>{link.name}</Rise></Link>
                            </li>
                        ))}
                    </ul>
                    <div className="my-8 mr-2 size-44 rotate-[5deg] self-end text-ink">
                        <Blank delay={0.3} className="size-full bg-blush">
                            <Handwriting delay={0.9} className="left-[16%] top-[20%] -rotate-[8deg] text-[4rem] text-crimson">your<br />idea?</Handwriting>
                        </Blank>
                    </div>
                    <div className="mt-auto">
                        <Link href={`${base}#contact`} onClick={closeMenu} className="inline-block bg-white px-8 py-6 font-display text-[1.625rem] font-black leading-none tracking-[-0.02em] text-ink">Fill the blank</Link>
                        <SocialLinks className="mt-6" />
                    </div>
                </div>
            </dialog>
        </nav>
    );
};

export default Navbar;
