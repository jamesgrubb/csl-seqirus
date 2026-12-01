import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, cutBand, font, weights } from "./brand";

export type TitleCardProps = {
  title: string;
  subtitle: string;
};

export const TitleCard: React.FC<TitleCardProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.2, 0.7, 0.2, 1);
  const band = interpolate(frame, [0, 0.8 * fps], [0, 1], {
    easing: ease,
    extrapolateRight: "clamp",
  });
  const text = interpolate(frame, [0.4 * fps, 1.2 * fps], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.white, fontFamily: font }}>
      <AbsoluteFill
        style={{
          backgroundColor: colors.gray1,
          height: "62%",
          clipPath: cutBand(1920),
          transform: `translateY(${(band - 1) * 100}%)`,
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: "0 160px",
          opacity: text,
          transform: `translateY(${(1 - text) * 40}px)`,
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
            fontSize: 120,
            fontWeight: weights.headline,
            letterSpacing: -1.5,
            lineHeight: 1.1,
            color: colors.black,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: "32px 0 0",
            fontSize: 44,
            fontWeight: weights.body,
            letterSpacing: 0.5,
            color: colors.black,
          }}
        >
          {subtitle}
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
