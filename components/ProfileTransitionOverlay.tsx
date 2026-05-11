"use client";

type ProfileTransitionOverlayProps = {
  isVisible: boolean;
};

export function ProfileTransitionOverlay({ isVisible }: ProfileTransitionOverlayProps) {
  return (
    <div
      className={`profile-transition-overlay ${isVisible ? "is-visible" : ""}`}
      aria-hidden={!isVisible}
    >
      <div className="profile-transition-vignette" />
      <div className="profile-transition-copy">
        <p>Happy Birthday ThulThul🐼</p>
        <span>Tonight's story is yours.</span>
      </div>
    </div>
  );
}
