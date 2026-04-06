import {
  AbsoluteFill,
  Img,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
} from "remotion";

interface IntroSlideProps {
  logo?: string | null;
  brandColor: string;
  title?: string;
  subtitle?: string;
}

export const IntroSlide: React.FC<IntroSlideProps> = ({
  logo,
  brandColor,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo bounce-in animation
  const logoScale = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: { damping: 12, mass: 0.8, stiffness: 120 },
  });

  const logoOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Title fade in (delayed)
  const titleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [20, 40], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle fade in (more delayed)
  const subtitleOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: brandColor }}
      className="flex flex-col items-center justify-center"
    >
      {logo && (
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
          className="mb-8"
        >
          <div
            className="bg-white rounded-2xl p-8 flex items-center justify-center"
            style={{ width: 400, height: 400 }}
          >
            <Img
              src={staticFile(logo)}
              style={{ width: 320, height: 320, objectFit: "contain" }}
            />
          </div>
        </div>
      )}

      {title && (
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
          className="text-center px-12"
        >
          <h1
            className="text-white font-bold"
            style={{
              fontSize: 56,
              textShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            {title}
          </h1>
        </div>
      )}

      {subtitle && (
        <div
          style={{ opacity: subtitleOpacity }}
          className="text-center px-12 mt-4"
        >
          <p
            className="text-white/80 font-medium"
            style={{ fontSize: 32 }}
          >
            {subtitle}
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};
