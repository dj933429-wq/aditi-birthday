import { bestie } from "./bestie";
import { chaos } from "./chaos";
import { sister } from "./sister";
import type { ProfileSlug, StoryProfile } from "./types";

export const profiles = [bestie, sister, chaos] satisfies StoryProfile[];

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
