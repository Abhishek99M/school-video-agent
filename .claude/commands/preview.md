---
description: "Open Remotion Studio in browser to preview the video before rendering."
---

# Preview Video

Start the Remotion Studio development server to preview the video in browser.

## Steps

1. Check that `src/compositions/photo-slideshow/content.ts` exists (video must be created first)
   - If not found, tell user: "No video configured yet. Run /create-video first."

2. Start the dev server:
   ```bash
   cd C:/school-video-agent && pnpm run dev
   ```

3. This opens http://localhost:3000 in browser with Remotion Studio where you can:
   - Play/pause the video timeline
   - Scrub through frames
   - See all transitions and animations
   - Check each section

4. Tell user: "Preview is running at http://localhost:3000. Check the video and tell me if you want any changes, or say /render to export the final MP4."
