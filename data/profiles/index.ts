import { bestie } from "./bestie";
import { chaos } from "./chaos";
import { sister } from "./sister";
import type { ProfileSlug, StoryProfile } from "./types";
import edits from "./edits.json";

function applyEditsToProfiles(baseProfiles: StoryProfile[], editsData: any): StoryProfile[] {
  const profiles = JSON.parse(JSON.stringify(baseProfiles)) as StoryProfile[];
  
  if (!editsData) return profiles;
  
  // Merge text edits
  if (editsData.texts) {
    for (const [key, value] of Object.entries(editsData.texts)) {
      if (typeof value !== "string") continue;
      const parts = key.split(":");
      const slug = parts[0];
      const profile = profiles.find((p) => p.slug === slug);
      if (!profile) continue;
      
      const [, section, ...rest] = parts;
      
      if (section === "profile") {
        const field = rest[0];
        if (field === "name") profile.name = value;
      } else if (section === "hero") {
        const field = rest[0];
        if (field === "label") profile.hero.label = value;
        if (field === "title") profile.hero.title = value;
        if (field === "subtitle") profile.hero.subtitle = value;
      } else if (section === "story") {
        if (rest[0] === "intro") {
          const field = rest[1];
          if (field === "eyebrow") profile.storyIntro.eyebrow = value;
          if (field === "title") profile.storyIntro.title = value;
        } else {
          const index = parseInt(rest[0], 10);
          const field = rest[1];
          if (profile.stories[index]) {
            if (field === "chapter") profile.stories[index].chapter = value;
            if (field === "title") profile.stories[index].title = value;
            if (field === "description") profile.stories[index].description = value;
          }
        }
      } else if (section === "ending") {
        const field = rest[0];
        if (field === "title") profile.ending.title = value;
        if (field === "subtitle") profile.ending.subtitle = value;
      } else if (section === "watch") {
        const index = parseInt(rest[0], 10);
        const field = rest[1];
        if (profile.slideshow[index]) {
          if (field === "episode") profile.slideshow[index].episode = value;
          if (field === "caption") profile.slideshow[index].caption = value;
        }
      } else if (section === "card") {
        const index = parseInt(rest[0], 10);
        const field = rest[1];
        if (profile.videoCards[index]) {
          if (field === "title") profile.videoCards[index].title = value;
          if (field === "description") profile.videoCards[index].description = value;
        }
      }
    }
  }
  
  // Merge media edits
  if (editsData.media) {
    for (const [key, value] of Object.entries(editsData.media)) {
      const mediaVal = value as { src: string; kind?: string; poster?: string };
      if (!mediaVal || !mediaVal.src) continue;
      
      const parts = key.split(":");
      const slug = parts[0];
      const profile = profiles.find((p) => p.slug === slug);
      if (!profile) continue;
      
      const [, section, ...rest] = parts;
      
      if (section === "profile") {
        const field = rest[0];
        if (field === "avatar") profile.avatar = mediaVal.src;
      } else if (section === "hero") {
        const field = rest[0];
        if (field === "media") {
          profile.hero.image = mediaVal.src;
          if (mediaVal.kind) profile.hero.kind = mediaVal.kind as any;
          if (mediaVal.poster) profile.hero.poster = mediaVal.poster;
        }
      } else if (section === "story") {
        const index = parseInt(rest[0], 10);
        const field = rest[1];
        if (field === "media" && profile.stories[index]) {
          profile.stories[index].image = mediaVal.src;
          if (mediaVal.kind) profile.stories[index].kind = mediaVal.kind as any;
          if (mediaVal.poster) profile.stories[index].poster = mediaVal.poster;
        }
      } else if (section === "ending") {
        const field = rest[0];
        if (field === "media") {
          profile.ending.background = mediaVal.src;
          if (mediaVal.kind) profile.ending.kind = mediaVal.kind as any;
          if (mediaVal.poster) profile.ending.poster = mediaVal.poster;
        }
      } else if (section === "watch") {
        const index = parseInt(rest[0], 10);
        const field = rest[1];
        if (field === "media" && profile.slideshow[index]) {
          profile.slideshow[index].image = mediaVal.src;
          if (mediaVal.kind) profile.slideshow[index].kind = mediaVal.kind as any;
          if (mediaVal.poster) profile.slideshow[index].poster = mediaVal.poster;
        }
      } else if (section === "card") {
        const index = parseInt(rest[0], 10);
        const field = rest[1];
        if (profile.videoCards[index]) {
          if (field === "poster") {
            profile.videoCards[index].poster = mediaVal.src;
          } else if (field === "preview-video") {
            profile.videoCards[index].video = mediaVal.src;
          }
        }
      }
    }
  }
  
  return profiles;
}

export const profiles = applyEditsToProfiles([bestie] satisfies StoryProfile[], edits);

export const profileSlugs = profiles.map((profile) => profile.slug) as ProfileSlug[];

export const profileSummaries = profiles.map(({ slug, name, symbol, avatar }) => ({
  slug,
  name,
  symbol,
  avatar
}));

export function isProfileSlug(slug: string): slug is ProfileSlug {
  return profileSlugs.includes(slug as ProfileSlug);
}

export function getProfile(slug: string): StoryProfile | undefined {
  if (!isProfileSlug(slug)) {
    return undefined;
  }

  return profiles.find((profile) => profile.slug === slug);
}
