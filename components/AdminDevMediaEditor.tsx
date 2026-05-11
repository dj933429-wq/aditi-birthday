"use client";

import { profiles } from "@/data/profiles";
import { EditableMedia } from "@/components/EditableMedia";

export function AdminDevMediaEditor() {
  return (
    <main className="admin-dev">
      <div className="container">
        <p className="eyebrow">Development tool</p>
        <h1>Media editor</h1>
        <p className="admin-note">
          Temporary previews update in the browser only. Move approved files into <code>/public/media/[profile]</code> and update profile data when ready.
        </p>
        <div className="admin-grid">
          {profiles.map((profile) => (
            <section className="admin-profile" key={profile.slug}>
              <h2>{profile.name}</h2>
              <EditableMedia src={profile.hero.image} alt={`${profile.name} hero`} />
              {profile.videoCards.map((card) => (
                <EditableMedia key={card.title} src={card.poster} alt={`${profile.name} ${card.title}`} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
