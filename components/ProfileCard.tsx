"use client";

import { useRouter } from "next/navigation";
import type { KeyboardEvent, MouseEvent } from "react";
import { useState } from "react";
import { EditableMedia } from "@/components/EditableMedia";
import { EditableText } from "@/components/EditableText";
import { ProfileTransitionOverlay } from "@/components/ProfileTransitionOverlay";
import type { ProfileSummary } from "@/data/profiles/types";
import { playTudumIntro } from "@/lib/tudumSound";

type ProfileCardProps = {
  profile: ProfileSummary;
};

export function ProfileCard({ profile }: ProfileCardProps) {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToProfile = (event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("[data-editor-control]") || target.closest("[contenteditable='true']")) {
      return;
    }

    if (isTransitioning) {
      return;
    }

    setIsTransitioning(true);
    playTudumIntro();

    window.setTimeout(() => {
      router.push(`/experience/${profile.slug}`);
    }, 2300);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    goToProfile(event);
  };

  return (
    <>
      <article
        className={`profile-card ${isTransitioning ? "is-selected-for-transition" : ""}`}
        onClick={goToProfile}
        role="button"
        aria-disabled={isTransitioning}
        tabIndex={isTransitioning ? -1 : 0}
        onKeyDown={onKeyDown}
      >
        <span className="profile-photo-shell">
          <EditableMedia
            className="profile-photo"
            src={profile.avatar}
            alt={`${profile.name} profile image`}
            background
            editKey={`${profile.slug}:profile:avatar`}
          />
        </span>
        <span className="profile-name">
          <span data-inline-editor>
            <EditableText 
              as="span" 
              value={profile.name} 
              label={`${profile.slug} profile name`} 
              editKey={`${profile.slug}:profile:name`}
            />
          </span>{" "}
          <span aria-hidden="true">{profile.symbol}</span>
        </span>
      </article>
      <ProfileTransitionOverlay isVisible={isTransitioning} />
    </>
  );
}
