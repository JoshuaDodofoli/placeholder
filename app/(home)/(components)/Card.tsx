import { Project } from "@/app/utils/interface";
import Image from "next/image";
import Link from "next/link";

type CardProps = Partial<Project>;

const Card = ({ name, slug, caption, images }: CardProps) => {

  return (
    <Link href={`/${slug}`} scroll={false}>
      <div className="min-w-[82vw] sm:min-w-[48vw] md:min-w-0 snap-start bg-white">
        <div className="aspect-square w-full relative bg-stone">
          {
            images && images.length > 0 && (
              <Image
                src={images[0] ?? ""}
                alt={name ?? ""}
                fill
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            )
          }
        </div>
        <div className="w-full flex items-center justify-start gap-4 p-4">
          <div className="size-12 bg-stone relative">
            {
              images && images.length > 0 && (
                <Image
                  src={images[1] ?? ""}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              )
            }
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="text-sm font-semibold">{name}</span>
            <p className="text-sm text-dark-grey leading-snug">{caption}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default Card
