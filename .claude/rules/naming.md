# Naming Conventions

## Files & Directories
- Components: PascalCase.tsx (PhotoSlide.tsx, IntroSlide.tsx)
- Compositions: kebab-case directory (photo-slideshow/)
- Config files: camelCase.ts (config.ts, content.ts)
- Utils: camelCase.tsx (createComposition.tsx)

## Code
- Components: PascalCase (PhotoSlide, IntroSlide)
- Props interfaces: ComponentNameProps (PhotoSlideProps)
- Functions: camelCase (secondsToFrames, getDurationInFrames)
- Constants: UPPER_SNAKE_CASE (FPS, INTRO_DURATION_SECONDS)
- Composition IDs: PascalCase no hyphens (PhotoSlideshow)

## Assets
- Photos: descriptive kebab-case (sankranti-decor-01.jpg)
- Audio: kebab-case (background-music.mp3)
- Logos: logo.png, logo-white.png

## Git
- Branches: feature/{short-desc}, fix/{short-desc}
- Commits: {type}: {description} (feat: add photo grid component)
