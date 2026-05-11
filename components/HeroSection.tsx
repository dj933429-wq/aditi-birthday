import { EditableMedia } from "@/components/EditableMedia";
import { EditableText } from "@/components/EditableText";
import { WatchNowModal } from "@/components/WatchNowModal";
import type { HeroContent, SlideshowItem } from "@/data/profiles/types";

type HeroSectionProps = {
  hero: HeroContent;
  slides: SlideshowItem[];
  profileName: string;
  profileSlug: string;
};

export function HeroSection({ hero, slides, profileName, profileSlug }: HeroSectionProps) {
  return (
    <section className="hero cinematic-hero-entry" id="hero" aria-labelledby="hero-title" data-profile={profileSlug}>
      <div className="hero-media-wrapper">
        <EditableMedia
          className="hero-media"
          src={hero.image}
          alt={`${profileName} hero media`}
          kind={hero.kind}
          poster={hero.poster}
          background
          editKey={`${profileSlug}:hero:media`}
        />
      </div>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <EditableText 
          as="p" 
          className="series-label hero-reveal-1" 
          value={hero.label} 
          label="hero label" 
          editKey={`${profileSlug}:hero:label`}
        />
        <EditableText 
          as="h1" 
          className="hero-reveal-2" 
          id="hero-title" 
          value={hero.title} 
          label="hero title" 
          editKey={`${profileSlug}:hero:title`}
        />
        <EditableText 
          as="p" 
          className="hero-copy hero-reveal-3" 
          value={hero.subtitle} 
          label="hero subtitle" 
          multiline 
          editKey={`${profileSlug}:hero:subtitle`}
        />
        <div className="hero-actions">
          <WatchNowModal slides={slides} profileSlug={profileSlug} />
          <a className="btn btn-ghost" href="#story">
            More Memories
          </a>
        </div>
      </div>
    </section>
  );
}
