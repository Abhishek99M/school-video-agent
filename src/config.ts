export const FPS = 30;

export function secondsToFrames(seconds: number, fps: number = FPS): number {
  return Math.round(seconds * fps);
}

export function framesToSeconds(frames: number, fps: number = FPS): number {
  return frames / fps;
}

export function getDurationInFrames(seconds: number, fps: number = FPS): number {
  return secondsToFrames(seconds, fps);
}
