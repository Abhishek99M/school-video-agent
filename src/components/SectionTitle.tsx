import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
  spring,
} from "remotion";

interface SectionTitleProps {
  title: string;
  brandColor: string;
  backgroundSrc?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  brandColor,
  backgroundSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title scale entrance
  const titleScale = spring({
    frame,
    fps,
    from: 0.6,
    to: 1,
    config: { damping: 10, mass: 0.8, stiffness: 100 },
  });

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Background image dim overlay
  const bgOpacity = interpolate(frame, [0, 10], [0, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: brandColor }}>
      {/* Background photo (dimmed) */}
      {backgroundSrc && (
        <AbsoluteFill>
          <Img
            src={staticFile(backgroundSrc)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: bgOpacity,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Dark overlay for text readability */}
      <AbsoluteFill
        style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
      />

      {/* Title text */}
      <AbsoluteFill className="flex items-center justify-center px-16">
        <h1
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: "white",
            textAlign: "center",
            textShadow: "0 6px 20px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)",
            letterSpacing: 3,
            textTransform: "uppercase",
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h1>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
