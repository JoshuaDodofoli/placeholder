'use client'
import Blank from "@/app/components/Blank";
import Handwriting from "@/app/components/Handwriting";
import classNames from "classnames";
import { motion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { useShown } from "@/app/components/useShown";

// Positions are percentages of the wall: first for phones, then for large screens.
const drafts = [
  {
    rotate: -3,
    className: "left-0 top-0 w-[61%] aspect-[300/360] lg:left-[38.5%] lg:w-[21.5%]",
    image: "/images/Illustration/img6.webp",
  },
  {
    rotate: 3,
    className: "left-[37%] top-[42%] w-[61%] aspect-[440/280] lg:left-[65%] lg:top-[10%] lg:w-[31.6%]",
    note: "soon",
    noteClassName: "left-[29%] top-[28%] text-[27cqw] text-cobalt -rotate-[6deg]",
  },
  {
    rotate: 2,
    className: "left-[2%] top-[68%] w-[67%] aspect-[240/190] lg:left-0 lg:top-[46%] lg:w-[30%] lg:aspect-square",
    note: <>forgot what<br />this was</>,
    noteClassName: "left-[13%] top-[28%] text-[20cqw] text-crimson -rotate-[7deg]",
  },
  {
    rotate: -1,
    className: "hidden lg:block lg:left-[34%] lg:top-[55%] lg:w-[33%] aspect-[460/320]",
  },
  {
    rotate: -4,
    className: "hidden lg:block lg:left-[71%] lg:top-[55%] lg:w-[23%] aspect-[320/380]",
    image: "/images/Logo-design/img1.webp",
  },
];

const DraftWall = () => {
  const wallRef = useRef<HTMLDivElement>(null);

  const shown = useShown(wallRef, 0.2);

  return (
    <div ref={wallRef} className="relative mt-10 aspect-[358/560] max-w-[560px] lg:-mt-[13%] lg:aspect-[1392/800] lg:max-w-none">
      {drafts.map(({ rotate, className, image, note, noteClassName }, idx) => (
        <motion.div
          key={idx}
          drag
          dragMomentum={false}
          dragConstraints={wallRef}
          dragElastic={0.15}
          whileDrag={{ scale: 1.06, zIndex: 20, transition: { duration: 0.2 } }}
          initial={{ scale: 0.3, opacity: 0, rotate: rotate * 8 }}
          animate={shown ? { scale: 1, opacity: 1, rotate } : { scale: 0.3, opacity: 0, rotate: rotate * 8 }}
          transition={{ type: "spring", duration: 1.1, bounce: 0.4, delay: shown ? idx * 0.09 : 0 }}
          className={classNames("absolute cursor-grab touch-pan-y active:cursor-grabbing", className)}
        >
          <Blank className="@container size-full overflow-hidden bg-white">
            {image && (
              <span className="absolute inset-[5%] block">
                <Image src={image} alt="" fill draggable={false} sizes="(max-width: 1024px) 60vw, 22vw" className="object-cover" />
              </span>
            )}
            {note && <Handwriting className={noteClassName}>{note}</Handwriting>}
          </Blank>
        </motion.div>
      ))}
    </div>
  );
};

export default DraftWall;
