// CSL Seqirus brand tokens, mirrored from the site's src/styles.css (see DESIGN.md).
import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily } = loadFont("normal", {
  weights: ["300", "400", "500", "700"],
  subsets: ["latin"],
});

export const font = fontFamily;

export const colors = {
  red: "#e7040b",
  redBright: "#fc1921",
  ink: "#29261e",
  inkBody: "#343027",
  nearBlack: "#231f20",
  paper: "#ffffff",
  paperWarm: "#fcfcfa",
  stone100: "#f1efea",
  stone300: "#e2dfdd",
  grey: "#6d6e6f",
  slate: "#27455c",
} as const;

// The CSL angle: a shallow diagonal cut on the bottom edge, lower on the left.
export const cutBand = (depth: number) =>
  `polygon(0 0, 100% 0, 100% calc(100% - ${depth}px), 0 100%)`;
