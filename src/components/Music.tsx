import React, { useCallback, useEffect } from "react";
import { Audio, interpolate, useVideoConfig, staticFile } from "remotion";
import { preloadAudio } from "@remotion/preload";

interface MusicProps {
  src: string;
  volume?: number;
  loop?: boolean;
  fadeInSeconds?: number;
  fadeOutSeconds?: number;
}

export const Music: React.FC<MusicProps> = ({
  src,
  volume = 0.4,
  loop = true,
  fadeInSeconds = 1.5,
  fadeOutSeconds = 2,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const audioSrc = staticFile(src);

  useEffect(() => {
    const unpreload = preloadAudio(audioSrc);
    return () => unpreload();
  }, [audioSrc]);

  const fadeInFrames = fadeInSeconds * fps;
  const fadeOutStartFrame = durationInFrames - fadeOutSeconds * fps;

  const getVolume = useCallback(
    (frame: number) => {
      if (fadeInFrames === 0 && fadeOutSeconds === 0) {
        return volume;
      }

      const inputRange: number[] = [];
      const outputRange: number[] = [];

      if (fadeInFrames > 0) {
        inputRange.push(0, fadeInFrames);
        outputRange.push(0, 1);
      } else {
        inputRange.push(0);
        outputRange.push(1);
      }

      if (fadeOutSeconds > 0 && fadeOutStartFrame > inputRange[inputRange.length - 1]) {
        inputRange.push(fadeOutStartFrame, durationInFrames);
        outputRange.push(1, 0);
      }

      const multiplier = interpolate(frame, inputRange, outputRange, {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return volume * multiplier;
    },
    [fadeInFrames, fadeOutSeconds, fadeOutStartFrame, durationInFrames, volume],
  );

  return <Audio src={audioSrc} volume={getVolume} loop={loop} />;
};
