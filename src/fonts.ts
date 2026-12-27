import { Caveat, DM_Sans, Fraunces } from "next/font/google";

const display = Fraunces({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-display",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const handwriting = Caveat({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-hand",
});

export const fontVariables = [display, body, handwriting]
  .map((font) => font.variable)
  .join(" ");
