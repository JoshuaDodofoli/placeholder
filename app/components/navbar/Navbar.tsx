'use client'
import { links } from "@/app/utils/data"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Buttonvariants, NavItemVariants, NavVariants } from "./Anime"

const Navbar = () => {

    const [toggleMenu, setToggleMenu] = useState(false);

    const handleToggleMenu = () => {
        setToggleMenu(prev => !prev);
    }

    const handleNavClick = (path: string) => {
        if (path === "#") return;
        
        const elementId = path.replace("#", "");
        const element = document.getElementById(elementId);
        
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setToggleMenu(false);
    }

    return (
        <nav className="fixed right-4 top-4 md:right-7 md:top-8 z-50">
            <div className="relative flex justify-end">
                <motion.button
                    type="button"
                    aria-label={toggleMenu ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={toggleMenu}
                    variants={Buttonvariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={handleToggleMenu} className="bg-white size-11 shadow-2xs relative cursor-pointer rounded-full flex flex-col items-center justify-center">
                    <svg width="20" height="11" viewBox="0 0 20 12" fill="none">
                        <line x1="0" y1="1" x2="20" y2="1" stroke="black" strokeWidth="2" strokeLinecap="round" />
                        <line x1="0" y1="8" x2="20" y2="8" stroke="black" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </motion.button>

                <AnimatePresence>
                    {toggleMenu && (
                        <motion.ul
                            variants={NavVariants}
                            initial="close"
                            animate="open"
                            exit="close"
                            className="flex flex-col items-end absolute right-0 top-14 gap-2 z-60">
                            {
                                links.map((link, idx) => {
                                    return (
                                        <motion.li
                                            variants={NavItemVariants}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            key={idx}
                                            className="list-none"
                                        >
                                            <button
                                                type="button"
                                                onClick={() => handleNavClick(link.path)}
                                                className="bg-black text-base text-white px-3 py-1.5 rounded-full cursor-pointer whitespace-nowrap"
                                            >
                                                {link.name}
                                            </button>
                                        </motion.li>
                                    )
                                })
                            }
                        </motion.ul>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    )
}

export default Navbar
