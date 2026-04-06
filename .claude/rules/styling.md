# Styling Rules

## Brand Color System
- Brand color is passed as prop (default: #1B5E20 dark green)
- Use brand color for: photo borders, background fills, wipe transitions, text accents
- Derive lighter/darker shades programmatically when needed

## Photo Borders
- All photos have a colored border (brand color)
- Border width: 12px for single photos, 6px for grid items, 4px for collage items
- Border radius: 8px for single, 4px for grid/collage

## Backgrounds
- Intro/Outro: solid brand color
- Between sections: brand color (visible during transitions)
- Behind grids/collages: brand color fill

## Typography
- Section titles: bold, large, white text with subtle shadow
- Use system fonts (no external font loading needed)
- Title size: 64px for section titles, 48px for subtitles
- Always add text-shadow for readability over photos

## Animations
- Ken Burns: scale from 1.0 to 1.15 over the slide duration (slow zoom)
- Fade in: 0 to 1 opacity over 15 frames (0.5 sec)
- Spring entrance: use Remotion's spring() with damping 12-15
- Grid items: staggered appearance (each item 5 frames apart)
- Scroll: smooth linear scroll for stacked photos

## Tailwind Usage
- Use Tailwind classes for layout (flex, grid, items-center, etc.)
- Use inline styles for dynamic values (brand color, calculated positions)
- Common patterns: `AbsoluteFill` + `flex items-center justify-center`
