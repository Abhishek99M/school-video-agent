---
description: "Create a video from a photo folder. Analyzes photos, generates config, and prepares for preview."
argument-hint: "FOLDER_PATH \"Title\" \"#brandColor\" [--logo path/to/logo.png]"
---

# Create Video from Photos: $ARGUMENTS

You are the video creation agent. Given a folder of photos, you will analyze them, group them into sections, and generate a Remotion video composition.

---

## Step 1: Parse arguments

Extract from $ARGUMENTS:
- **FOLDER_PATH** (required): Path to the folder containing photos
- **Title** (required): Video title (e.g., "Sankranti Celebrations")
- **Brand Color** (optional, default "#1B5E20"): Hex color for borders and backgrounds
- **--logo** (optional): Path to logo image file

---

## Step 2: Scan the photo folder

1. List all image files (.jpg, .jpeg, .png, .webp) in the folder
2. Sort by filename (alphabetical/numerical order)
3. Count total photos
4. Report: "Found {N} photos in {FOLDER_PATH}"

---

## Step 3: Copy photos to project

1. Copy all photos to `public/photos/` in the project
2. If a logo is provided, copy to `public/images/logo.png`
3. Verify all files copied successfully

---

## Step 4: Analyze photos with AI

For each photo (or batch of photos):
1. Read/view the photo using the Read tool
2. Generate a short description (5-10 words)
3. Determine a category/section (e.g., "Decorations", "Performances", "Activities", "Group Photos")
4. Note dominant colors visible in the photo

Group photos by their detected category.

---

## Step 5: Decide layouts

Based on photo count per section:
- **1 photo** → `single` (PhotoSlide — full screen with border)
- **2-3 photos** → `stack` (PhotoStack — vertical scroll)
- **4 photos** → `grid-2x2` (PhotoGrid — 2 columns)
- **6-9 photos** → `grid-3x3` (PhotoGrid — 3 columns)
- **10-12 photos** → `collage` (PhotoCollage — 3x4 wall)
- **13+ photos** → Split into multiple sections

---

## Step 6: Generate content.ts

Write the file `src/compositions/photo-slideshow/content.ts` with the analyzed data:

```typescript
export const CONTENT = {
  brandColor: "{color}",
  logo: "images/logo.png",  // or null if no logo
  title: "{title}",
  subtitle: "",
  sections: [
    {
      title: "{section name}",
      layout: "{single|stack|grid-2x2|grid-3x3|collage}",
      photos: ["photos/{filename1}", "photos/{filename2}", ...],
      description: "{AI-generated description}",
    },
    // ... more sections
  ],
  music: null,  // or "audio/background.mp3" if music file exists
};
```

---

## Step 7: Generate config.ts

Calculate timing based on sections:
- Intro: 2.5 seconds
- Single photo: 3.5 seconds
- Stack: 4 seconds
- Grid: 4.5 seconds
- Collage: 5.5 seconds
- Section title: 2.5 seconds
- Outro: 2.5 seconds
- Transition: 0.5 seconds each

Write `src/compositions/photo-slideshow/config.ts` with calculated durations.

---

## Step 8: Output summary

```
=== Video Created ===
Title: {title}
Brand Color: {color}
Sections: {N}
Total Photos: {N}
Estimated Duration: {N} seconds
Layout: Intro → {section layouts} → Outro

Next steps:
  /preview    — Preview in browser
  /render     — Export final MP4
===
```
