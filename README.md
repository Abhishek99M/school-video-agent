# School Video Agent

AI-powered tool that turns a folder of event photos into polished Instagram Reels — automatically.

Give it photos from any school event (Sankranti, Sports Day, Annual Day, etc.), and it generates a professional video with animated transitions, photo grids, section titles, and background music — ready to post on Instagram.

Built with [Remotion](https://remotion.dev) (React-based programmatic video) + [Claude Code](https://claude.ai/code) as the AI agent.

---

## How It Works

```
You: "Create a video from these 30 Sankranti photos"

Agent:
  1. Scans your photo folder
  2. AI analyzes each photo (describes it, detects category)
  3. Groups photos into sections (Decorations, Performances, Activities...)
  4. Picks the right layout for each section (single, grid, collage)
  5. Generates a Remotion video with transitions and animations
  6. You preview in browser → approve → render MP4 → post to Instagram
```

### The Video Structure

Every generated video follows this flow:

```
┌─────────────────────────┐
│     INTRO (2.5 sec)     │  Logo on brand-color background
├─── fade transition ─────┤
│   SECTION TITLE         │  "Sankranti Decorations"
├─── slide transition ────┤
│   PHOTO CONTENT         │  Single photo / Grid / Collage / Stack
├─── fade transition ─────┤
│   SECTION TITLE         │  "Cultural Performances"
├─── slide transition ────┤
│   PHOTO CONTENT         │  ... more sections ...
├─── fade transition ─────┤
│     OUTRO (2.5 sec)     │  Logo on brand-color background
└─────────────────────────┘
         + Background Music throughout
```

---

## Quick Start

### Prerequisites

- **Node.js** 18+ ([download](https://nodejs.org))
- **pnpm** (`npm install -g pnpm`)
- **Claude Code** (for AI photo analysis and slash commands)

### Setup

```bash
git clone https://github.com/Abhishek99M/school-video-agent.git
cd school-video-agent
pnpm install
```

### Create Your First Video

1. **Put your photos** in `public/photos/`

2. **Open Claude Code** in this project directory

3. **Run the slash command:**
   ```
   /create-video ./public/photos "Sankranti Celebrations" "#1B5E20"
   ```

4. **Preview** in browser:
   ```
   /preview
   ```
   This opens Remotion Studio at `http://localhost:3000` where you can scrub through the video timeline.

5. **Render** the final MP4:
   ```
   /render
   ```
   Output: `out/video.mp4` (1080x1920, ready for Instagram Reels)

6. **Post to Instagram:**
   ```
   /post-instagram "Our students celebrated Sankranti with joy! #SchoolEvent"
   ```

---

## Available Slash Commands

| Command | What It Does |
|---------|-------------|
| `/analyze-photos <folder>` | AI describes each photo, suggests sections and layouts |
| `/create-video <folder> "Title" "#color"` | Full pipeline: analyze → group → generate video config |
| `/preview` | Opens Remotion Studio in browser to preview the video |
| `/render` | Exports final 1080x1920 MP4 video |
| `/post-instagram [caption]` | Uploads rendered video to Instagram via Playwright |

---

## Photo Layouts

The agent automatically picks the best layout based on how many photos are in each section:

| Photo Count | Layout | What It Looks Like |
|:-----------:|--------|-------------------|
| 1 | **Single** | Full-screen photo with colored border + Ken Burns zoom |
| 2-3 | **Stack** | Photos stacked vertically with smooth scroll animation |
| 4 | **Grid 2x2** | 2-column grid, each photo pops in with staggered animation |
| 6-9 | **Grid 3x3** | 3-column grid for larger groups |
| 9-12 | **Collage** | Dense photo wall (3x4), all photos appear with stagger |
| 13+ | Auto-split | Divided into multiple sections |

---

## Project Structure

```
school-video-agent/
├── CLAUDE.md                          # AI agent instructions & project docs
├── .claude/
│   ├── commands/                      # Slash commands for Claude Code
│   │   ├── create-video.md            # /create-video
│   │   ├── preview.md                 # /preview
│   │   ├── render.md                  # /render
│   │   ├── post-instagram.md          # /post-instagram
│   │   └── analyze-photos.md          # /analyze-photos
│   └── rules/                         # Code conventions & patterns
│       ├── remotion-patterns.md
│       ├── naming.md
│       ├── video-structure.md
│       ├── styling.md
│       └── git-workflow.md
│
├── src/
│   ├── components/                    # Video building blocks
│   │   ├── IntroSlide.tsx             # Logo intro/outro with bounce animation
│   │   ├── PhotoSlide.tsx             # Single photo + border + Ken Burns effect
│   │   ├── PhotoGrid.tsx              # 2x2 or 3x3 grid with staggered entrance
│   │   ├── PhotoCollage.tsx           # 3x4 dense photo wall
│   │   ├── PhotoStack.tsx             # Vertical scroll of 2-3 photos
│   │   ├── SectionTitle.tsx           # Animated section header text
│   │   └── Music.tsx                  # Background audio with fade in/out
│   │
│   ├── compositions/
│   │   └── photo-slideshow/
│   │       ├── Composition.tsx        # Main video — sequences all sections
│   │       ├── config.ts              # Timing per section type
│   │       └── content.ts             # Photo data & descriptions (AI-generated)
│   │
│   ├── utils/
│   │   └── createComposition.tsx      # Helper to register Remotion compositions
│   ├── config.ts                      # FPS, timing utilities
│   ├── presets.ts                     # Video presets (Portrait/Landscape/Square)
│   ├── Root.tsx                       # Composition registry
│   ├── index.ts                       # Remotion entry point
│   └── index.css                      # Tailwind CSS
│
├── public/
│   ├── photos/                        # Your event photos go here
│   ├── audio/                         # Background music (MP3)
│   └── images/                        # Logo and other assets
│
├── out/                               # Rendered videos (gitignored)
├── .github/workflows/ci.yml           # CI: TypeScript + build check on every push
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

---

## Components

### IntroSlide
Logo centered on a branded background with bounce-in animation. Used for both video intro and outro.

**Props:** `logo`, `brandColor`, `title`, `subtitle`

### PhotoSlide
Single photo displayed full-screen with a colored border. Includes Ken Burns effect (slow zoom/pan) for cinematic feel.

**Props:** `src`, `borderColor`, `zoomDirection` (in/out/left/right)

### PhotoGrid
Displays 4-9 photos in a 2x2 or 3x3 grid. Each photo pops in with a staggered spring animation.

**Props:** `photos[]`, `columns` (2 or 3), `borderColor`

### PhotoCollage
Dense wall of 9-12 photos in a 3x4 layout. Fast staggered entrance for a montage effect.

**Props:** `photos[]`, `borderColor`, `columns` (3 or 4)

### PhotoStack
2-3 photos stacked vertically that smoothly scroll upward over the section duration.

**Props:** `photos[]`, `borderColor`, `scrollSpeed`

### SectionTitle
Large uppercase text with text-shadow, displayed over a dimmed background photo. Marks the start of each section.

**Props:** `title`, `brandColor`, `backgroundSrc`

### Music
Background audio track that plays throughout the video with configurable fade in/out.

**Props:** `src`, `volume`, `fadeInSeconds`, `fadeOutSeconds`, `loop`

---

## Video Presets

| Preset | Resolution | FPS | Use Case |
|--------|-----------|-----|----------|
| **Portrait-1080p** | 1080 x 1920 | 30 | Instagram Reels (default) |
| Landscape-1080p | 1920 x 1080 | 30 | YouTube |
| Square-1080p | 1080 x 1080 | 30 | Instagram Post |

---

## CLI Commands

```bash
# Install dependencies
pnpm install

# Start Remotion Studio (preview in browser)
pnpm run dev

# Render final video (1080x1920 MP4)
pnpm run render

# Render quick preview (half resolution)
pnpm run render:preview

# TypeScript check
npx tsc --noEmit

# Build (bundle for production)
pnpm run build
```

---

## CI/CD

This project uses **GitHub Actions** for Continuous Integration.

**On every push to `main`:**
1. Installs dependencies
2. Runs TypeScript type checking
3. Verifies Remotion build succeeds

The workflow file is at [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

> Videos are rendered locally (not in CI) since they require your photos and are posted via your browser session.

---

## Tech Stack

| Technology | Role |
|-----------|------|
| [Remotion](https://remotion.dev) | React-based programmatic video engine |
| [React 19](https://react.dev) | UI component framework |
| [TypeScript](https://typescriptlang.org) | Type-safe code |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first styling |
| [Claude Code](https://claude.ai/code) | AI agent for photo analysis and video generation |
| [Playwright](https://playwright.dev) | Browser automation for Instagram posting |
| [GitHub Actions](https://github.com/features/actions) | CI pipeline |

---

## Inspiration

This project was inspired by school event recap reels like [this Sankranti celebration video](https://www.instagram.com/reels/DT0R4yhErQZ/) by HillRock National Public School — featuring photo slideshows with branded borders, section titles, grid collages, and smooth transitions.

---

## License

MIT
