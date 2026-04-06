export const VIDEO_PRESETS = {
  "Landscape-1080p": {
    width: 1920,
    height: 1080,
    fps: 30,
  },
  "Portrait-1080p": {
    width: 1080,
    height: 1920,
    fps: 30,
  },
  "Square-1080p": {
    width: 1080,
    height: 1080,
    fps: 30,
  },
} as const;

export type PresetName = keyof typeof VIDEO_PRESETS;
