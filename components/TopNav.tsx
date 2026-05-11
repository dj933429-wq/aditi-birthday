"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { StoryProfile } from "@/data/profiles/types";

type TopNavProps = {
  profile: StoryProfile;
};

export function TopNav({ profile }: TopNavProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`topbar ${isScrolled ? "is-scrolled" : ""}`} data-topbar>
      <Link className="brand" href="/" aria-label="STORYFLIX home">
        <span className="brand-glyph">S</span>
        <span className="brand-text">StoryFlix</span>
      </Link>
      <nav className="nav-actions" aria-label="Quick actions">
        <Link className="icon-button" href="/" aria-label="Back to profiles">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <span className="profile-dot" aria-label={`Current profile: ${profile.name}`}>
          <span>{profile.name.slice(0, 1)}</span>
        </span>
      </nav>
    </header>
  );
}
