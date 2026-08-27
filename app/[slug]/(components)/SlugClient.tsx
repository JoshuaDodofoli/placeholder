'use client'
import SideBar from '@/app/(home)/(components)/SideBar'
import SlugNavbar from '@/app/(home)/(components)/SlugNavbar'
import Wrapper from '@/app/components/Wrapper'
import { Project } from '@/app/utils/interface'
import Image from 'next/image'
import { motion } from 'motion/react'
import { slugContainer, slugItem } from './Anime'

const SlugClient = ({ project }: { project: Project }) => {
    return (
        <motion.div id="slug-page" variants={slugContainer} initial="initial" animate="animate">
            <SlugNavbar cover={project?.images[0] ?? ""} name={project?.name ?? ""} caption={project?.caption ?? ""} />
            <div className="pt-24">
                <Wrapper className="grid grid-cols-1 lg:grid-cols-[minmax(260px,320px)_1fr] xl:grid-cols-[minmax(320px,450px)_1fr] gap-6 lg:gap-8 items-start">
                    <motion.div className="sticky top-24 w-full hidden lg:block" variants={slugItem}>
                        <SideBar {...project} />
                    </motion.div>
                    <motion.div variants={slugItem} className="w-full space-y-4 block lg:hidden">
                        <h3 className="text-3xl sm:text-4xl leading-none font-medium">{project?.name}</h3>
                        <p className="text-sm leading-relaxed max-w-prose">{project?.desc}</p>
                        <ul className="text-xs font-medium flex flex-wrap items-center gap-2 mt-4">
                            <li className="bg-dark-grey/15 px-2 py-1 rounded-full">{project?.tag}</li>
                            <li className="bg-dark-grey/15 px-2 py-1 rounded-full">{project?.service}</li>
                        </ul>
                    </motion.div>
                    <div className="w-full">
                        {
                            project?.images.map((image, idx) => {
                                return (
                                    <motion.div variants={slugItem} key={idx} className="w-full aspect-[4/5] sm:aspect-square relative mb-4">
                                        <Image src={image} alt={`${project.name} image ${idx + 1}`} fill sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover" />
                                    </motion.div>
                                )

                            }
                            )
                        }
                    </div>
                </Wrapper>
            </div>
        </motion.div>
    )
}

export default SlugClient
