# Remotion Patterns

## Component Structure
- Every component uses `AbsoluteFill` as root container
- All animations use `useCurrentFrame()` + `interpolate()` or `spring()`
- Never hardcode frame numbers — use `secondsToFrames()` from config
- All components accept optional `className` prop for Tailwind overrides

## Timing
- Use `<Series>` for back-to-back segments (no overlap)
- Use `<TransitionSeries>` when transitions are needed between segments
- Use `<Sequence from={frame}>` for absolute positioning within a segment
- Calculate durations in seconds, convert to frames via `secondsToFrames()`

## Assets
- All assets in `public/` folder, referenced via `staticFile("path")`
- Preload images/audio with `@remotion/preload` for smooth Studio playback
- Use `<Img>` from remotion (not HTML `<img>`) for proper rendering

## Transitions
- Import from `@remotion/transitions`
- Available: `fade()`, `slide()`, `wipe()`, `flip()`
- Always use `linearTiming({ durationInFrames: N })` for transition timing
- Transition duration: 15 frames (0.5 sec at 30fps) is standard

## Rendering
- Always use `pnpm exec remotion render <CompositionId> <output>`
- Default codec: H.264 (mp4)
- For Instagram: Portrait-1080p preset (1080x1920 @ 30fps)
