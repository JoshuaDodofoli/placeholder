import Image from "next/image";
import type { Source } from "../utils/interface";
import Loop from "./loops/Loop";

interface PictureProps {
  src: Source;
  alt: string;
  sizes: string;
  preload?: boolean;
}

// Fills its parent with a photo or an animated loop.
const Picture = ({ src, alt, sizes, preload }: PictureProps) => {
  if (typeof src !== "string") return <Loop name={src.loop} alt={alt} />;
  return <Image src={src} alt={alt} fill preload={preload} sizes={sizes} className="object-cover" />;
};

export default Picture;
