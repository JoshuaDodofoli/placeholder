import type { Metadata } from "next";
import "./globals.css";
import ConceptNote from "./components/ConceptNote";
import Transition from "./components/transition/Transition";
import LenisProvider from "./components/LenisProvider";
import { fontVariables } from "./utils/fonts";

export const metadata: Metadata = {
  title: "Placeholder",
  description: "Filling the gaps for ideas still in progress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fontVariables} antialiased`}
      >
        <LenisProvider>
          <ConceptNote>
            <Transition>
              {children}
            </Transition>
          </ConceptNote>
        </LenisProvider>
      </body>
    </html>
  );
}
