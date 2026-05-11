"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EditableMedia } from "@/components/EditableMedia";
import { EditableText } from "@/components/EditableText";
import type { SlideshowItem } from "@/data/profiles/types";

type WatchNowModalProps = {
  slides: SlideshowItem[];
  profileSlug: string;
};

export function WatchNowModal({ slides, profileSlug }: WatchNowModalProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [canUsePortal, setCanUsePortal] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const shellRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setSlide = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  const openPlayer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    document.body.classList.remove("story-player-closing");
    setIsMounted(true);
    requestAnimationFrame(() => setIsOpen(true));
  };

  const closePlayer = () => {
    document.body.classList.add("story-player-closing");
    setIsOpen(false);
    closeTimerRef.current = setTimeout(() => {
      setIsMounted(false);
      triggerRef.current?.focus();
    }, 760);
  };

  useEffect(() => {
    setCanUsePortal(true);

    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMounted) {
      return;
    }

    const scrollY = window.scrollY;
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width
    };
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.classList.add("story-player-open");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePlayer();
        return;
      }

      if (event.key !== "Tab" || !shellRef.current) {
        return;
      }

      const focusableElements = Array.from(
        shellRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => {
        const styles = window.getComputedStyle(element);

        return (
          !element.hasAttribute("disabled") &&
          styles.visibility !== "hidden" &&
          styles.display !== "none" &&
          Number(styles.opacity) > 0.01
        );
      });
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => {
      shellRef.current?.querySelector<HTMLElement>(".watch-modal-close")?.focus();
    }, 120);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("story-player-open");
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyStyles.overflow;
      document.body.style.position = previousBodyStyles.position;
      document.body.style.top = previousBodyStyles.top;
      document.body.style.width = previousBodyStyles.width;
      window.scrollTo(0, scrollY);
      window.setTimeout(() => {
        document.body.classList.remove("story-player-closing");
      }, 240);
    };
  }, [isMounted]);

  const player = isMounted ? (
    <div
      className={`watch-modal-backdrop ${isOpen ? "is-open" : ""}`}
      aria-hidden={!isOpen}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closePlayer();
        }
      }}
    >
      <div className="watch-modal-shell" role="dialog" aria-modal="true" aria-label="Watch Now preview" ref={shellRef}>
        <button className="watch-modal-close" type="button" onClick={closePlayer} aria-label="Back to story">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <div className="watch-modal-player" aria-live="polite">
          {slides.map((slide, index) => (
            <article className={`modal-slide ${index === currentSlide ? "is-active" : ""}`} key={slide.caption}>
              <EditableMedia
                src={slide.image}
                alt={slide.alt}
                kind={slide.kind}
                poster={slide.poster}
                active={index === currentSlide}
                editKey={`${profileSlug}:watch:${index}:media`}
              />
              <div className="modal-slide-copy">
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
          <div className="modal-slide-controls" aria-label="Preview controls">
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
      </div>
    </div>
  ) : null;

  return (
    <>
      <button className="btn btn-primary" type="button" onClick={openPlayer} ref={triggerRef}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
        Watch Now
      </button>
      {canUsePortal ? createPortal(player, document.body) : player}
    </>
  );
}
