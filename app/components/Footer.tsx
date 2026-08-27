import Link from "next/link"
import { links, socials } from "../utils/data"
import Wrapper from "./Wrapper"

const Footer = () => {
  return (
    <footer className="w-full mt-12">
      <hr className="text-dark-grey/30" />
      <Wrapper className="mt-8">
        <span className="text-3xl sm:text-4xl xl:text-5xl leading-none font-space tracking-normal font-bold flex items-center justify-start w-full">
          Placeholder
        </span>
      </Wrapper>

      <Wrapper className="my-4 md:my-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto] justify-between w-full py-8 gap-8 lg:gap-20">
          <p className="max-w-xs lg:max-w-sm">Placeholder gives your unfinished work a home.</p>
          <ul>
            <span className="text-xs font-medium uppercase">Navigation</span>
            {links.map((link, idx) => {
              return (
                <li key={idx} className="list-none hover:underline underline-offset-2">
                  <Link href={link.path}>{link.name}</Link>
                </li>
              )
            })}
          </ul>
          <ul>
            <span className="text-xs font-medium uppercase">Socials</span>
            {socials.map((social, idx) => {
              return (
                <li key={idx} className="list-none  hover:underline underline-offset-2">
                  <Link href={social.path}>{social.name}</Link>
                </li>
              )
            })}
          </ul>
        </div>
      </Wrapper>

      {/* <div className="w-full min-h-[40vh] bg-stone flex items-center justify-center overflow-hidden">

      </div> */}
    </footer>
  )
}

export default Footer 
