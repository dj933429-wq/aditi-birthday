"use client";

import { ChangeEvent, FormEvent, KeyboardEvent, memo, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import type { VideoCardContent } from "@/data/profiles/types";
import { loadStoredMedia, saveStoredMedia } from "@/lib/devMediaStore";
import { saveText } from "@/lib/devTextStore";

type VideoCardsSectionProps = {
  cards: VideoCardContent[];
  profileSlug: string;
};

type VideoPreviewCardProps = {
  card: VideoCardContent;
  index: number;
  profileSlug: string;
};

const cardMotion = {
  rest: {
    y: 0,
    scale: 1,
    zIndex: 1
  },
  preview: {
    y: -16,
    scale: 1.09,
    zIndex: 20
  }
};

const cardTransition = {
  duration: 0.34,
  ease: [0.22, 1, 0.36, 1] as const
};

const editorEnabled = process.env.NODE_ENV === "development";

const VideoPreviewCard = memo(function VideoPreviewCard({ card, index, profileSlug }: VideoPreviewCardProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const objectUrlsRef = useRef<string[]>([]);
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [committedTitle, setCommittedTitle] = useState(card.title);
  const [committedDescription, setCommittedDescription] = useState(card.description);
  const [draftTitle, setDraftTitle] = useState(card.title);
  const [draftDescription, setDraftDescription] = useState(card.description);
  const [committedPoster, setCommittedPoster] = useState(card.poster);
  const [draftPoster, setDraftPoster] = useState<string | null>(null);
  const [draftPosterFile, setDraftPosterFile] = useState<File | null>(null);
  const [committedVideo, setCommittedVideo] = useState(card.video ?? "");
  const [draftVideo, setDraftVideo] = useState<string | null>(null);
  const [draftVideoFile, setDraftVideoFile] = useState<File | null>(null);
  const [isSavingCard, setIsSavingCard] = useState(false);

  const activeVideo = draftVideo ?? committedVideo;
  const activePoster = draftPoster ?? committedPoster;
  // We render committedTitle and committedDescription directly to prevent contentEditable caret resets
  const posterEditKey = `${profileSlug}:card:${index}:poster`;
  const previewEditKey = `${profileSlug}:card:${index}:preview-video`;

  const beginCardEdit = () => {
    setDraftTitle(committedTitle);
    setDraftDescription(committedDescription);
    setDraftPoster(null);
    setDraftPosterFile(null);
    setDraftVideo(null);
    setDraftVideoFile(null);
    setIsEditingCard(true);
  };

  const playPreview = (element: HTMLElement) => {
    element.classList.add("is-previewing");
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }

    const video = videoRef.current;
    if (!video) {
      return;
    }

    video.currentTime = 0;
    void video.play().catch(() => {
      video.pause();
    });
  };

  const stopPreview = (element: HTMLElement) => {
    element.classList.remove("is-previewing");
    const video = videoRef.current;
    if (!video) {
      return;
    }

    pauseTimerRef.current = setTimeout(() => {
      video.pause();
      pauseTimerRef.current = null;
    }, 360);
  };

  const replacePoster = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const nextUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(nextUrl);
    setDraftPosterFile(file);
    setDraftPoster(nextUrl);
    event.target.value = "";
  };

  const replacePreviewVideo = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const nextUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(nextUrl);
    setDraftVideoFile(file);
    setDraftVideo(nextUrl);
    event.target.value = "";
  };

  const saveCard = async () => {
    setIsSavingCard(true);

    try {
      if (draftPoster && draftPosterFile) {
        await saveStoredMedia(posterEditKey, draftPosterFile, "image");
        setCommittedPoster(draftPoster);
      }

      if (draftVideo) {
        if (draftVideoFile) {
          await saveStoredMedia(previewEditKey, draftVideoFile, "video");
        }
        setCommittedVideo(draftVideo);
      }

      const nextTitle = draftTitle.trim() || committedTitle;
      const nextDescription = draftDescription.trim() || committedDescription;

      const titleEditKey = `${profileSlug}:card:${index}:title`;
      const descEditKey = `${profileSlug}:card:${index}:description`;
      await saveText(titleEditKey, nextTitle);
      await saveText(descEditKey, nextDescription);

      setCommittedTitle(nextTitle);
      setCommittedDescription(nextDescription);
      setDraftTitle(nextTitle);
      setDraftDescription(nextDescription);
    } finally {
      setDraftPoster(null);
      setDraftPosterFile(null);
      setDraftVideo(null);
      setDraftVideoFile(null);
      setIsEditingCard(false);
      setIsSavingCard(false);
    }
  };

  const cancelCard = () => {
    setDraftTitle(committedTitle);
    setDraftDescription(committedDescription);
    setDraftPoster(null);
    setDraftPosterFile(null);
    setDraftVideo(null);
    setDraftVideoFile(null);
    setIsEditingCard(false);
  };

  const onEditableTextKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      cancelCard();
    }
  };

  const onTitleInput = (event: FormEvent<HTMLHeadingElement>) => {
    setDraftTitle(event.currentTarget.textContent ?? "");
  };

  const onDescriptionInput = (event: FormEvent<HTMLParagraphElement>) => {
    setDraftDescription(event.currentTarget.textContent ?? "");
  };

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
      objectUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    setCommittedTitle(card.title);
    setCommittedDescription(card.description);
    setDraftTitle(card.title);
    setDraftDescription(card.description);
    setCommittedPoster(card.poster);
    setCommittedVideo(card.video ?? "");
    setDraftPoster(null);
    setDraftPosterFile(null);
    setDraftVideo(null);
    setDraftVideoFile(null);
    setIsEditingCard(false);
  }, [card.description, card.poster, card.title, card.video]);

  useEffect(() => {
    if (!editorEnabled) {
      return;
    }

    let isCancelled = false;

    const hydrateStoredPoster = async () => {
      const storedMedia = await loadStoredMedia(posterEditKey);

      if (!storedMedia || storedMedia.kind !== "image" || isCancelled) {
        return;
      }

      const objectUrl = URL.createObjectURL(storedMedia.blob);
      objectUrlsRef.current.push(objectUrl);
      setCommittedPoster(objectUrl);
      setDraftPoster(null);
      setDraftPosterFile(null);
    };

    const hydrateStoredPreview = async () => {
      const storedMedia = await loadStoredMedia(previewEditKey);

      if (!storedMedia || storedMedia.kind !== "video" || isCancelled) {
        return;
      }

      const objectUrl = URL.createObjectURL(storedMedia.blob);
      objectUrlsRef.current.push(objectUrl);
      setCommittedVideo(objectUrl);
      setDraftVideo(null);
      setDraftVideoFile(null);
    };

    void hydrateStoredPoster();
    void hydrateStoredPreview();

    const onSaved = (event: Event) => {
      const savedKey = (event as CustomEvent<{ key: string }>).detail?.key;

      if (savedKey === posterEditKey) {
        void hydrateStoredPoster();
      }

      if (savedKey === previewEditKey) {
        void hydrateStoredPreview();
      }
    };

    window.addEventListener("storyflix:media-saved", onSaved);

    return () => {
      isCancelled = true;
      window.removeEventListener("storyflix:media-saved", onSaved);
    };
  }, [posterEditKey, previewEditKey]);

  return (
    <motion.article
      className={`rail-card ${card.variant ?? ""} ${isEditingCard ? "is-card-editing" : ""}`}
      key={card.title}
      data-video-src={activeVideo}
      style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
      tabIndex={0}
      initial="rest"
      animate="rest"
      whileHover="preview"
      whileFocus="preview"
      variants={cardMotion}
      transition={cardTransition}
      onPointerEnter={(event) => playPreview(event.currentTarget)}
      onPointerLeave={(event) => stopPreview(event.currentTarget)}
      onFocus={(event) => playPreview(event.currentTarget)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          stopPreview(event.currentTarget);
        }
      }}
    >
      <img
        className="rail-card-poster"
        src={activePoster}
        alt={card.alt}
      />
      {activeVideo ? (
        <video
          ref={videoRef}
          className="rail-card-preview"
          src={activeVideo}
          poster={activePoster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      ) : null}
      <div className="rail-card-focus" aria-hidden="true" />
      {editorEnabled ? (
        <div className={`video-preview-editor ${isEditingCard ? "is-editing" : ""}`}>
          {isEditingCard ? (
            <>
              <button className="media-control-button" type="button" data-editor-control onClick={() => imageInputRef.current?.click()}>
                Image
              </button>
              <button className="media-control-button" type="button" data-editor-control onClick={() => videoInputRef.current?.click()}>
                Video
              </button>
              <button className="media-control-button primary" type="button" data-editor-control onClick={saveCard} disabled={isSavingCard}>
                {isSavingCard ? "Saving" : "Save"}
              </button>
              <button className="media-control-button" type="button" data-editor-control onClick={cancelCard}>
                Cancel
              </button>
            </>
          ) : (
            <button
              className="media-edit-button video-edit"
              type="button"
              data-editor-control
              onClick={beginCardEdit}
              aria-label={`Edit card for ${committedTitle}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
              </svg>
            </button>
          )}
          <input ref={imageInputRef} className="media-input" type="file" accept="image/*" onChange={replacePoster} data-editor-control />
          <input ref={videoInputRef} className="media-input" type="file" accept="video/*" onChange={replacePreviewVideo} data-editor-control />
        </div>
      ) : null}
      <h3
        key={isEditingCard ? "editing-title" : "static-title"}
        contentEditable={editorEnabled && isEditingCard}
        suppressContentEditableWarning
        spellCheck={false}
        onInput={onTitleInput}
        onKeyDown={onEditableTextKeyDown}
        aria-label={isEditingCard ? "Editing video card title" : undefined}
      >
        {committedTitle}
      </h3>
      <p
        key={isEditingCard ? "editing-desc" : "static-desc"}
        contentEditable={editorEnabled && isEditingCard}
        suppressContentEditableWarning
        spellCheck={false}
        onInput={onDescriptionInput}
        onKeyDown={onEditableTextKeyDown}
        aria-label={isEditingCard ? "Editing video card description" : undefined}
      >
        {committedDescription}
      </p>
    </motion.article>
  );
});

export function VideoCardsSection({ cards, profileSlug }: VideoCardsSectionProps) {
  return (
    <section className="memory-row" aria-label="Featured memory row" data-reveal>
      <div className="container">
        <div className="rail">
          {cards.map((card, index) => (
            <VideoPreviewCard card={card} index={index} profileSlug={profileSlug} key={card.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
