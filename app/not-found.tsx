import type { Metadata } from "next";
import Link from "next/link";
import Blank from "./components/Blank";
import Frame from "./components/Frame";
import Handwriting from "./components/Handwriting";
import RollText from "./components/RollText";
import Navbar from "./components/navbar/Navbar";
import Wordmark from "./components/Wordmark";

export const metadata: Metadata = {
  title: "Page not found | Placeholder",
};

export default function NotFound() {
  return (
    <div className="overflow-x-clip bg-blush">
      <Frame className="flex min-h-svh flex-col">
        <Navbar />

        <main className="flex grow flex-col">
          <div className="@container mt-2 md:mt-[3vw]">
            {/* Sized so the number and the blank share one line from tablets up. */}
            <div className="flex flex-col gap-4 md:flex-row md:justify-between md:gap-0">
              <Wordmark name="notFoundSmall" className="w-full overflow-visible md:hidden" />
              <Wordmark name="notFound" className="hidden w-[64.7%] shrink-0 overflow-visible md:block" />
              <Blank className="aspect-[358/270] bg-white md:aspect-auto md:w-[32.5%]">
                <Handwriting delay={0.5} className="left-[17%] top-[20%] -rotate-[8deg] text-[22cqw] text-crimson md:left-[11%] md:text-[8cqw]">
                  nothing<br />here yet
                </Handwriting>
              </Blank>
            </div>
          </div>

          <div className="mt-auto flex flex-col items-start gap-6 pb-8 pt-16 md:flex-row md:items-end md:justify-between md:pb-10">
            <h1 className="display max-[360px]:text-[2.25rem]"><span className="sr-only">404. </span>This page is<br />still a blank</h1>
            <Link href="/" className="group/roll bg-ink px-8 py-6 font-display text-[1.625rem] font-black leading-none tracking-[-0.02em] text-white transition-transform max-[360px]:text-[1.375rem] hover:-rotate-2 active:scale-95 md:text-[2rem]">
              <RollText>Back to the start</RollText>
            </Link>
          </div>
        </main>
      </Frame>
    </div>
  );
}
