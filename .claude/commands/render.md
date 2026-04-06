---
description: "Render the final video as MP4. Optionally specify quality or output path."
argument-hint: "[--quality high|preview] [--output path/to/output.mp4]"
---

# Render Video: $ARGUMENTS

Render the photo slideshow composition to a final MP4 file.

## Steps

1. Parse arguments:
   - `--quality high` (default): Full 1080x1920 resolution
   - `--quality preview`: Half resolution (540x960) for quick check
   - `--output`: Custom output path (default: `out/video.mp4`)

2. Check that content.ts exists:
   - If not: "No video configured. Run /create-video first."

3. Render the video:
   ```bash
   # High quality (default)
   cd C:/school-video-agent && pnpm exec remotion render PhotoSlideshow out/video.mp4

   # Preview quality
   cd C:/school-video-agent && pnpm exec remotion render PhotoSlideshow out/preview.mp4 --scale=0.5
   ```

4. Report:
   ```
   === Render Complete ===
   Output: C:\school-video-agent\out\video.mp4
   Resolution: 1080x1920
   Format: MP4 (H.264)
   Ready for Instagram Reels!

   Next: /post-instagram to upload
   ===
   ```
