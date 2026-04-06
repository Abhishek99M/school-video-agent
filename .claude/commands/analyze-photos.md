---
description: "Analyze photos in a folder — describe each one, detect categories, suggest groupings."
argument-hint: "FOLDER_PATH"
---

# Analyze Photos: $ARGUMENTS

Analyze all photos in the given folder and provide a detailed breakdown.

## Steps

1. List all image files (.jpg, .jpeg, .png, .webp) in $ARGUMENTS folder
2. Sort by filename

3. For each photo:
   - Read/view the image using the Read tool
   - Write a short description (5-10 words)
   - Detect the category (Decorations, Performances, Activities, Group Photos, Food, Ceremony, etc.)
   - Note dominant colors
   - Note if it's a close-up, wide shot, or group photo

4. Group photos by detected category

5. Suggest layout for each group:
   - 1 photo → Full screen slide
   - 2-3 photos → Vertical stack
   - 4 photos → 2x2 grid
   - 6-9 photos → 3x3 grid
   - 10-12 photos → 3x4 collage
   - 13+ → Split into sub-groups

6. Output a formatted report:

```
=== Photo Analysis: {folder} ===
Total: {N} photos

Section 1: "{category}" ({N} photos)
  Layout: {suggested layout}
  Photos:
    - {filename}: {description} [colors: #xxx, #yyy]
    - {filename}: {description} [colors: #xxx, #yyy]

Section 2: "{category}" ({N} photos)
  ...

Suggested video duration: ~{N} seconds
===
```

7. Ask user: "Want me to create a video from these photos? Run /create-video {folder} \"Title\" \"#color\""
