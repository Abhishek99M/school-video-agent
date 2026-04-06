import React from "react";
import { useVideoConfig } from "remotion";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { IntroSlide } from "../../components/IntroSlide";
import { PhotoSlide } from "../../components/PhotoSlide";
import { PhotoGrid } from "../../components/PhotoGrid";
import { PhotoCollage } from "../../components/PhotoCollage";
import { PhotoStack } from "../../components/PhotoStack";
import { SectionTitle } from "../../components/SectionTitle";
import { Music } from "../../components/Music";

import { createComposition } from "../../utils/createComposition";
import { secondsToFrames } from "../../config";
import { CONTENT, type Section } from "./content";
import { LAYOUT_DURATIONS, TRANSITION_DURATION, TOTAL_DURATION_SECONDS } from "./config";

// Alternate between fade and slide transitions for variety
const FADE = fade();
const SLIDE_UP = slide({ direction: "from-bottom" });

function getTransition(index: number) {
  return index % 2 === 0 ? FADE : SLIDE_UP;
}

function renderSection(section: Section, fps: number) {
  switch (section.layout) {
    case "single":
      return (
        <PhotoSlide
          src={section.photos[0]}
          borderColor={CONTENT.brandColor}
          zoomDirection={["in", "out", "left", "right"][Math.floor(Math.random() * 4)] as "in" | "out" | "left" | "right"}
        />
      );
    case "stack":
      return (
        <PhotoStack
          photos={section.photos}
          borderColor={CONTENT.brandColor}
        />
      );
    case "grid-2x2":
      return (
        <PhotoGrid
          photos={section.photos}
          columns={2}
          borderColor={CONTENT.brandColor}
        />
      );
    case "grid-3x3":
      return (
        <PhotoGrid
          photos={section.photos}
          columns={3}
          borderColor={CONTENT.brandColor}
        />
      );
    case "collage":
      return (
        <PhotoCollage
          photos={section.photos}
          borderColor={CONTENT.brandColor}
        />
      );
  }
}

const PhotoSlideshowComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  const transitionFrames = secondsToFrames(TRANSITION_DURATION, fps);
  const transitionTiming = linearTiming({ durationInFrames: transitionFrames });

  return (
    <>
      <TransitionSeries>
        {/* === INTRO === */}
        <TransitionSeries.Sequence
          durationInFrames={secondsToFrames(LAYOUT_DURATIONS.intro, fps)}
        >
          <IntroSlide
            logo={CONTENT.logo}
            brandColor={CONTENT.brandColor}
            title={CONTENT.title}
            subtitle={CONTENT.subtitle}
          />
        </TransitionSeries.Sequence>

        {/* === SECTIONS === */}
        {CONTENT.sections.map((section, index) => (
          <React.Fragment key={`section-${index}`}>
            {/* Transition before section title */}
            <TransitionSeries.Transition
              presentation={getTransition(index * 2)}
              timing={transitionTiming}
            />

            {/* Section title */}
            <TransitionSeries.Sequence
              durationInFrames={secondsToFrames(LAYOUT_DURATIONS["section-title"], fps)}
            >
              <SectionTitle
                title={section.title}
                brandColor={CONTENT.brandColor}
                backgroundSrc={section.photos[0]}
              />
            </TransitionSeries.Sequence>

            {/* Transition before content */}
            <TransitionSeries.Transition
              presentation={getTransition(index * 2 + 1)}
              timing={transitionTiming}
            />

            {/* Section content */}
            <TransitionSeries.Sequence
              durationInFrames={secondsToFrames(LAYOUT_DURATIONS[section.layout], fps)}
            >
              {renderSection(section, fps)}
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}

        {/* === OUTRO === */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          durationInFrames={secondsToFrames(LAYOUT_DURATIONS.outro, fps)}
        >
          <IntroSlide
            logo={CONTENT.logo}
            brandColor={CONTENT.brandColor}
            title={CONTENT.title}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* === BACKGROUND MUSIC (plays over everything) === */}
      {CONTENT.music && (
        <Music
          src={CONTENT.music}
          volume={0.35}
          fadeInSeconds={1.5}
          fadeOutSeconds={2}
        />
      )}
    </>
  );
};

// Export the composition — renders as Portrait (1080x1920) for Instagram Reels
export const PhotoSlideshow = createComposition({
  name: "PhotoSlideshow",
  component: PhotoSlideshowComposition,
  durationInSeconds: TOTAL_DURATION_SECONDS,
  preset: "Portrait-1080p",
});
