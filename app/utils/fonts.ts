import { Anybody, Covered_By_Your_Grace, Inter_Tight } from "next/font/google";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const anybody = Anybody({
  variable: "--font-anybody",
  weight: "900",
  subsets: ["latin"],
});

const covered = Covered_By_Your_Grace({
  variable: "--font-covered",
  weight: "400",
  subsets: ["latin"],
});

export const fontVariables = `${interTight.variable} ${anybody.variable} ${covered.variable}`;
