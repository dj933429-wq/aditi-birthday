import { ProfileCard } from "@/components/ProfileCard";
import { profileSummaries } from "@/data/profiles";

export default function ProfileSelectionPage() {
  return (
    <main>
      <section className="profiles section-pad" id="profiles" aria-labelledby="profiles-title">
        <div className="container compact">
          <p className="eyebrow">Choose your reel</p>
          <h1 id="profiles-title">Who's watching?</h1>
          <div className="profile-grid" role="list">
            {profileSummaries.map((profile) => (
              <ProfileCard key={profile.slug} profile={profile} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
