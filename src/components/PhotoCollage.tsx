import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  spring,
} from "remotion";

interface PhotoCollageProps {
  photos: string[];
  borderColor: string;
  columns?: 3 | 4;
}

export const PhotoCollage: React.FC<PhotoCollageProps> = ({
  photos,
  borderColor,
  columns = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rows = Math.ceil(photos.length / columns);
  const padding = 10;
  const gap = 4;

  return (
    <AbsoluteFill
      style={{ backgroundColor: borderColor, padding }}
      className="flex items-center justify-center"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gap,
          width: "100%",
          height: "100%",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        {photos.map((photo, index) => {
          // Faster stagger for collage (many items)
          const staggerDelay = index * 2;

          const scale = spring({
            frame: frame - staggerDelay,
            fps,
            from: 0.5,
            to: 1,
            config: { damping: 18, mass: 0.5, stiffness: 200 },
          });

          const opacity = spring({
            frame: frame - staggerDelay,
            fps,
            from: 0,
            to: 1,
            config: { damping: 25 },
          });

          return (
            <div
              key={photo}
              style={{
                overflow: "hidden",
                borderRadius: 3,
                transform: `scale(${scale})`,
                opacity,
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
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
