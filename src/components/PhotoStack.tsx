import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
} from "remotion";

interface PhotoStackProps {
  photos: string[];
  borderColor: string;
  scrollSpeed?: number;
}

export const PhotoStack: React.FC<PhotoStackProps> = ({
  photos,
  borderColor,
  scrollSpeed = 80,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const padding = 12;
  const gap = 8;

  // Calculate total stack height (each photo takes roughly half the screen height)
  const photoHeight = 800;
  const totalHeight = photos.length * (photoHeight + gap);
  const viewportHeight = 1920 - padding * 2;

  // Smooth scroll: start after 0.5s, end 0.5s before section ends
  const scrollDistance = Math.max(0, totalHeight - viewportHeight);
  const scrollY = interpolate(
    frame,
    [15, durationInFrames - 15],
    [0, scrollDistance],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Fade in
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: borderColor, padding }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius: 8,
          opacity,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap,
            transform: `translateY(-${scrollY}px)`,
          }}
        >
          {photos.map((photo) => (
            <div
              key={photo}
              style={{
                width: "100%",
                height: photoHeight,
                flexShrink: 0,
                borderRadius: 6,
                overflow: "hidden",
              }}
            >
              <Img
                src={staticFile(photo)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
