"use client";

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import type { MediaKind } from "@/data/profiles/types";
import { loadStoredMedia, saveStoredMedia } from "@/lib/devMediaStore";

type EditableMediaProps = {
  src: string;
  alt: string;
  className?: string;
  kind?: MediaKind;
  poster?: string;
  background?: boolean;
  active?: boolean;
  editKey?: string;
  onMediaChange?: (media: { src: string; kind: MediaKind }) => void;
  children?: React.ReactNode;
};

const editorEnabled = process.env.NODE_ENV === "development";

export function EditableMedia({
  src,
  alt,
  className,
  kind = "image",
  poster,
  background = false,
  active = true,
  editKey,
  onMediaChange,
  children
}: EditableMediaProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const objectUrlsRef = useRef<string[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [committedSrc, setCommittedSrc] = useState(src);
  const [committedKind, setCommittedKind] = useState<MediaKind>(kind);
  const [draftSrc, setDraftSrc] = useState<string | null>(null);
  const [draftKind, setDraftKind] = useState<MediaKind>(kind);
  const [draftFile, setDraftFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const activeSrc = draftSrc ?? committedSrc;
  const activeKind = draftSrc ? draftKind : committedKind;
  const accept = "image/*,video/*";
  const style = useMemo(
    () => (background && activeKind === "image" ? { backgroundImage: `url("${activeSrc}")` } : undefined),
    [activeKind, activeSrc, background]
  );

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(nextUrl);
    setDraftKind(file.type.startsWith("video/") ? "video" : "image");
    setDraftFile(file);
    setDraftSrc(nextUrl);
    event.target.value = "";
  };

  const enterEditMode = () => {
    setDraftSrc(null);
    setDraftKind(committedKind);
    setDraftFile(null);
    setIsEditing(true);
  };

  const saveDraft = async () => {
    setIsSaving(true);

    try {
      if (draftSrc) {
        if (editKey && draftFile) {
          await saveStoredMedia(editKey, draftFile, draftKind);
        }
        setCommittedSrc(draftSrc);
        setCommittedKind(draftKind);
      }
    } finally {
      setDraftSrc(null);
      setDraftFile(null);
      setIsEditing(false);
      setIsSaving(false);
    }
  };

  const cancelDraft = () => {
    setDraftSrc(null);
    setDraftFile(null);
    setDraftKind(committedKind);
    setIsEditing(false);
  };

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
      objectUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    setCommittedSrc(src);
    setCommittedKind(kind);
    setDraftSrc(null);
    setDraftFile(null);
    setDraftKind(kind);
    setIsEditing(false);
  }, [kind, src]);

  useEffect(() => {
    onMediaChange?.({ src: committedSrc, kind: committedKind });
  }, [committedKind, committedSrc, onMediaChange]);

  useEffect(() => {
    if (!editorEnabled || !editKey) {
      return;
    }

    let isCancelled = false;

    const hydrateStoredMedia = async () => {
      const storedMedia = await loadStoredMedia(editKey);

      if (!storedMedia || isCancelled) {
        return;
      }

      const objectUrl = URL.createObjectURL(storedMedia.blob);
      objectUrlsRef.current.push(objectUrl);
      setCommittedSrc(objectUrl);
      setCommittedKind(storedMedia.kind);
      setDraftSrc(null);
      setDraftFile(null);
      setDraftKind(storedMedia.kind);
    };

    void hydrateStoredMedia();

    const onSaved = (event: Event) => {
      const savedKey = (event as CustomEvent<{ key: string }>).detail?.key;

      if (savedKey === editKey) {
        void hydrateStoredMedia();
      }
    };

    window.addEventListener("storyflix:media-saved", onSaved);

    return () => {
      isCancelled = true;
      window.removeEventListener("storyflix:media-saved", onSaved);
    };
  }, [editKey]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (active && activeKind === "video") {
      void video.play().catch(() => {
        video.pause();
      });
      return;
    }

    video.pause();
  }, [active, activeKind, activeSrc]);

  const media = background && activeKind === "image" ? (
    <div className={className} style={style} aria-label={alt}>
      {children}
    </div>
  ) : activeKind === "video" ? (
    <video
      ref={videoRef}
      className={className}
      src={activeSrc}
      poster={poster}
      muted
      autoPlay={active}
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
    />
  ) : (
    <img className={className} src={activeSrc} alt={alt} loading="lazy" decoding="async" />
  );

  if (!editorEnabled) {
    return media;
  }

  return (
    <span className={`editable-media ${isEditing ? "is-editing" : ""}`}>
      {media}
      {isEditing ? (
        <div className="media-edit-controls" aria-label={`Editing ${alt}`}>
          <button className="media-control-button" type="button" data-editor-control onClick={() => inputRef.current?.click()}>
            Replace
          </button>
          <button className="media-control-button primary" type="button" data-editor-control onClick={saveDraft} disabled={isSaving}>
            {isSaving ? "Saving" : "Save"}
          </button>
          <button className="media-control-button" type="button" data-editor-control onClick={cancelDraft}>
            Cancel
          </button>
        </div>
      ) : (
        <button className="media-edit-button" type="button" data-editor-control onClick={enterEditMode} aria-label={`Edit ${alt}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
          </svg>
        </button>
      )}
      <input ref={inputRef} className="media-input" type="file" accept={accept} onChange={onChange} data-editor-control />
    </span>
  );
}
