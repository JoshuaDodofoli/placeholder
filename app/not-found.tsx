import type { Metadata } from "next";
import Link from "next/link";
import Wrapper from "./components/Wrapper";

export const metadata: Metadata = {
  title: "Page not found | Placeholder",
};

export default function NotFound() {
  return (
    <Wrapper className="min-h-svh flex flex-col items-start justify-center gap-4">
      <h1 className="text-3xl sm:text-4xl xl:text-5xl leading-none font-medium">Page not found</h1>
      <Link href="/" className="underline underline-offset-2">Return home</Link>
    </Wrapper>
  );
}
