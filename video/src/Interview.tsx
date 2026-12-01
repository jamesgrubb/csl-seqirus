import {
  AbsoluteFill,
  Easing,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, cutBand, font, weights } from "./brand";

// Where the speaker sits in a 1920×1080 source recording, measured from the
// footage. `x`/`width` pick out their panel (trim any light fringe off the
// edges); `cropTop` is where the square starts, just above their head.
export type Footage = {
  src: string;
  x: number;
  width: number;
  cropTop: number;
};

export type InterviewProps = {
  name: string;
  caption: string;
  footage: Footage;
};

const SOURCE = { width: 1920, height: 1080 };

// The speaker sits in a square CSL angle symbol: margins on every edge, never
// bleeding. The margin follows the CSL Angle Layouts tool (1.4 × 7% of the
// frame's short side). The square takes the panel's full width.
const MARGIN = 106;
const SYMBOL = 760;

export const Interview: React.FC<InterviewProps> = ({
  name,
  caption,
  footage,
}) => {
  const frame = useCurrentFrame();
  const scale = SYMBOL / footage.width;
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.2, 0.7, 0.2, 1);
  const textIn = interpolate(frame, [0.3 * fps, 1.1 * fps], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.gray1,
        fontFamily: font,
        justifyContent: "center",
        paddingLeft: MARGIN,
        paddingRight: MARGIN + SYMBOL + 100,
      }}
    >
      <div
        style={{
          opacity: textIn,
          transform: `translateY(${(1 - textIn) * 40}px)`,
        }}
      >
        <div
          style={{
            width: 120,
            height: 10,
            backgroundColor: colors.red,
            marginBottom: 48,
          }}
        />
        <h1
          style={{
            margin: 0,
            fontSize: 110,
            fontWeight: weights.headline,
            letterSpacing: -1.5,
            lineHeight: 1.1,
            color: colors.black,
          }}
        >
          {name}
        </h1>
        <p
          style={{
            margin: "32px 0 0",
            fontSize: 44,
            fontWeight: weights.body,
            letterSpacing: 0.5,
            lineHeight: 1.4,
            color: colors.black,
          }}
        >
          {caption}
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: MARGIN,
          width: SYMBOL,
          height: SYMBOL,
          marginTop: -SYMBOL / 2,
          overflow: "hidden",
          clipPath: cutBand(SYMBOL),
        }}
      >
        <OffthreadVideo
          src={staticFile(footage.src)}
          style={{
            position: "absolute",
            left: -footage.x * scale,
            top: -footage.cropTop * scale,
            width: SOURCE.width * scale,
            height: SOURCE.height * scale,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
