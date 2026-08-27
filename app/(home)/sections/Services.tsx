'use client'
import Wrapper from "@/app/components/Wrapper"
import { projects, services } from "@/app/utils/data"
import BookCallButton from "../(components)/BookCallButton";
import Tag from "@/app/components/Tag";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useState } from "react";

const Services = () => {

    const projectImg = services.map((service) => {
        const project = projects.find((p) => p.service === service);
        return project ? project.images[0] : "";
    });

    const [isHovered, setIsHovered] = useState<number>(0);

    return (
        <section id="services" className="w-full py-4 ">
            <Wrapper>
                <div className="flex flex-col justify-between lg:min-h-[40svh] xl:min-h-[60svh]">
                    <Tag text="Services" />
                    <div className="grid grid-cols-1 xl:grid-cols-[minmax(320px,500px)_minmax(0,1fr)] items-center gap-8 py-8 mt-4 lg:mt-12 xl:mt-16">
                        <ul className="flex flex-col">
                            {
                                services.map((service, idx) => {
                                    return (
                                        <motion.li
                                            key={idx}
                                            onMouseEnter={() => setIsHovered(idx)}
                                            className="group relative list-none py-1 lg:py-2 cursor-pointer w-fit max-w-full px-2 -mx-2"
                                        >
                                            <span className="relative z-10 block text-3xl sm:text-4xl xl:text-5xl leading-none text-black group-hover:text-paper font-medium transition-colors duration-300">
                                                {service}
                                            </span>
                                            <div className="absolute inset-0 bg-black origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100 z-0 pointer-events-none"></div>
                                        </motion.li>
                                    )
                                })
                            }
                        </ul>
                        <div className="relative aspect-video hidden xl:block w-full max-w-2xl justify-self-end overflow-hidden bg-dark-grey/5">
                            <AnimatePresence>
                                <motion.div
                                    key={isHovered}
                                    initial={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
                                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, scale: 0.97, filter: "blur(8px)" }}
                                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={projectImg[isHovered] ?? ""}
                                        alt=""
                                        fill
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                <div className="h-12 md:h-24 xl:h-[25vh]" />

                <div className="grid xl:min-h-[70svh] grid-cols-1 md:grid-cols-[minmax(240px,320px)_1fr] xl:grid-cols-[minmax(320px,450px)_1fr] w-full gap-4">
                    <div className="bg-dark-grey/5 rounded-lg p-4 flex flex-col justify-between min-h-80 md:min-h-96">
                        <div className="">
                            <div className="flex items-start justify-between">
                                <div className="size-10 rounded-lg bg-black flex items-center justify-center">
                                    <div className="size-6 bg-paper rounded-lg" />
                                </div>
                                <span className="bg-dark-grey/20 flex items-center justify-center text-xs rounded-sm px-1.5 uppercase font-medium py-px">Get in touch</span>
                            </div>
                            <div className="space-y-1 mt-4">
                                <h6 className="text-2xl font-medium">Looking for something else?</h6>
                                <p className="text-base">Interested in working together? <br />Let&apos;s talk about it.</p>
                            </div>
                        </div>
                        <div className="">
                            <BookCallButton />
                        </div>
                    </div>
                    <div className="bg-black rounded-lg flex items-center justify-center min-h-80 md:min-h-96">
                        <motion.div
                            animate={{ rotate: 90 }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                            className="size-14 bg-paper rounded-xl flex items-center justify-center">
                            <motion.div
                                animate={{ scaleY: [1, 0, 1] }}
                                transition={{
                                    duration: 2.4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="bg-black size-8 origin-top"
                            />
                        </motion.div>
                    </div>
                </div>
            </Wrapper>
        </section>
    )
}

export default Services
