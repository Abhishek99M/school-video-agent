import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  spring,
} from "remotion";

interface PhotoGridProps {
  photos: string[];
  columns?: 2 | 3;
  borderColor: string;
  gap?: number;
}

export const PhotoGrid: React.FC<PhotoGridProps> = ({
  photos,
  columns = 2,
  borderColor,
  gap = 6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rows = Math.ceil(photos.length / columns);
  const padding = 12;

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
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {photos.map((photo, index) => {
          // Staggered entrance: each item appears 4 frames after the previous
          const staggerDelay = index * 4;

          const scale = spring({
            frame: frame - staggerDelay,
            fps,
            from: 0.7,
            to: 1,
            config: { damping: 15, mass: 0.6, stiffness: 150 },
          });

          const opacity = spring({
            frame: frame - staggerDelay,
            fps,
            from: 0,
            to: 1,
            config: { damping: 20 },
          });

          return (
            <div
              key={photo}
              style={{
                overflow: "hidden",
                borderRadius: 4,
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
