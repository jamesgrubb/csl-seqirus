// CSL brand tokens, from the CSL design system (CSL Brand Center and the
// CSL Visual Reference Guide). The website's src/styles.css was measured from
// the live site and differs in places; the video follows the brand guide.
import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily } = loadFont("normal", {
  weights: ["300", "400", "700"],
  subsets: ["latin"],
});

export const font = fontFamily;

export const colors = {
  red: "#fc1921", // CSL Red, PMS 185 C
  black: "#000000", // Process Black C: headlines and body text
  white: "#ffffff",
  gray1: "#f1efea", // 30% Warm Gray 1 C: background tint
  gray2: "#e2dfda", // 70% Warm Gray 1 C: dividers, secondary surfaces
  gray3: "#808284", // 60% Process Black C: muted text, captions
} as const;

// Headlines are Montserrat Bold; body copy is Light or Regular.
export const weights = { headline: 700, body: 300 } as const;

// The CSL angle: a 2.3° diagonal that climbs from left to right. Used at most
// twice per screen. Cuts the bottom edge of a box `width` pixels wide.
export const CSL_ANGLE_DEG = 2.3;

export const cutBand = (width: number) => {
  const depth = Math.tan((CSL_ANGLE_DEG * Math.PI) / 180) * width;
  return `polygon(0 0, 100% 0, 100% calc(100% - ${depth}px), 0 100%)`;
};
