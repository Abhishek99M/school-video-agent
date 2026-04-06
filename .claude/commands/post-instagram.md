---
description: "Upload the rendered video to Instagram as a Reel using Playwright."
argument-hint: "[caption text] [--video path/to/video.mp4]"
---

# Post to Instagram: $ARGUMENTS

Upload the rendered video as an Instagram Reel using Playwright browser automation.

## Steps

1. Parse arguments:
   - **Caption** (optional): The caption/description for the post
   - **--video**: Path to video file (default: `C:\school-video-agent\out\video.mp4`)

2. Verify video file exists at the path

3. Use Playwright MCP tools to:

   a. Navigate to Instagram:
   ```
   mcp__playwright__browser_navigate → https://www.instagram.com/
   ```

   b. Take a screenshot to verify logged in:
   ```
   mcp__playwright__browser_screenshot → check-login
   ```

   c. If not logged in, tell user to log in manually first

   d. Click the "Create" / "+" button:
   ```
   mcp__playwright__browser_click_text → "Create"
   ```

   e. Select "Reel" option

   f. Upload the video file:
   - Click the file upload area
   - Use the file input to select the video

   g. Add caption if provided:
   ```
   mcp__playwright__browser_fill → caption textarea
   ```

   h. Take a screenshot for user to review before posting:
   ```
   mcp__playwright__browser_screenshot → review-before-post
   ```

   i. Ask user: "Here's how the post will look. Should I click Share?"

   j. If confirmed, click "Share" button

4. Report:
   ```
   === Posted to Instagram ===
   Type: Reel
   Video: {video path}
   Caption: {first 50 chars}...
   Status: Published!
   ===
   ```

## Important
- Instagram must be open and logged in already in the browser
- The video must be under 90 seconds and in 9:16 format
- Always show the user a screenshot before clicking "Share"
- NEVER post without user confirmation
