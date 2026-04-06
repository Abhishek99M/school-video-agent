import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
} from "remotion";

type ZoomDirection = "in" | "out" | "left" | "right";

interface PhotoSlideProps {
  src: string;
  borderColor: string;
  zoomDirection?: ZoomDirection;
  borderWidth?: number;
}

export const PhotoSlide: React.FC<PhotoSlideProps> = ({
  src,
  borderColor,
  zoomDirection = "in",
  borderWidth = 12,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Fade in
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ken Burns effect — slow zoom/pan over the duration
  const progress = frame / durationInFrames;

  let transform: string;
  switch (zoomDirection) {
    case "in":
      transform = `scale(${1 + progress * 0.15})`;
      break;
    case "out":
      transform = `scale(${1.15 - progress * 0.15})`;
      break;
    case "left":
      transform = `scale(1.1) translateX(${-progress * 3}%)`;
      break;
    case "right":
      transform = `scale(1.1) translateX(${progress * 3}%)`;
      break;
  }

  return (
    <AbsoluteFill
      style={{ backgroundColor: borderColor }}
      className="flex items-center justify-center"
    >
      <div
        style={{
          width: `calc(100% - ${borderWidth * 2}px)`,
          height: `calc(100% - ${borderWidth * 2}px)`,
          borderRadius: 8,
          overflow: "hidden",
          opacity,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
