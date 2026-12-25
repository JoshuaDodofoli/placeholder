import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import Transition from "./components/transition/Transition";
import LenisProvider from "./components/LenisProvider";


const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
});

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
        className={`${googleSans.variable} antialiased`}
      >
        <LenisProvider>
          <Transition>
            {children}
          </Transition>
        </LenisProvider>
      </body>
    </html>
  );
}
