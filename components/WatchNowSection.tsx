"use client";

import { useState } from "react";
import { EditableMedia } from "@/components/EditableMedia";
import { EditableText } from "@/components/EditableText";
import type { SlideshowItem } from "@/data/profiles/types";

type WatchNowSectionProps = {
  slides: SlideshowItem[];
  profileSlug: string;
};

export function WatchNowSection({ slides, profileSlug }: WatchNowSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const setSlide = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  return (
    <section className="watch section-pad" id="watch" aria-labelledby="watch-title" data-reveal>
      <div className="container" data-reveal>
        <div className="section-head">
          <p className="eyebrow">Now playing</p>
          <h2 id="watch-title">Watch Now</h2>
        </div>
      </div>
      <div className="slideshow" aria-live="polite" data-reveal>
        {slides.map((slide, index) => (
          <article className={`slide ${index === currentSlide ? "is-active" : ""}`} key={slide.caption}>
            <EditableMedia
              src={slide.image}
              alt={slide.alt}
              kind={slide.kind}
              poster={slide.poster}
              active={index === currentSlide}
              editKey={`${profileSlug}:watch:${index}:media`}
            />
            <div className="slide-copy">
              <EditableText 
                as="span" 
                value={slide.episode} 
                label="Watch Now episode" 
                editKey={`${profileSlug}:watch:${index}:episode`}
              />
              <EditableText 
                as="h3" 
                value={slide.caption} 
                label="Watch Now caption" 
                multiline 
                editKey={`${profileSlug}:watch:${index}:caption`}
              />
            </div>
          </article>
        ))}
        <div className="slide-controls" aria-label="Slideshow controls">
          <button className="icon-button bright" type="button" onClick={() => setSlide(currentSlide - 1)} aria-label="Previous memory">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button className="icon-button bright" type="button" onClick={() => setSlide(currentSlide + 1)} aria-label="Next memory">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
