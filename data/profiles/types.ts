export type ProfileSlug = "bestie" | "sister" | "chaos";

export type ProfileSummary = {
  slug: ProfileSlug;
  name: string;
  symbol: string;
  avatar: string;
};

export type MediaKind = "image" | "video";

export type MediaAsset = {
  src: string;
  alt: string;
  kind?: MediaKind;
  poster?: string;
};

export type HeroContent = {
  label: string;
  title: string;
  subtitle: string;
  image: string;
  kind?: MediaKind;
  poster?: string;
};

export type SlideshowItem = {
  episode: string;
  image: string;
  alt: string;
  caption: string;
  kind?: MediaKind;
  poster?: string;
};

export type VideoCardContent = {
  title: string;
  description: string;
  poster: string;
  alt: string;
  video?: string;
  variant?: "tall" | "wide";
};

export type StoryIntroContent = {
  eyebrow: string;
  title: string;
};

export type StoryItem = {
  chapter: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  kind?: MediaKind;
  poster?: string;
};

export type EndingContent = {
  title: string;
  subtitle: string;
  background: string;
  kind?: MediaKind;
  poster?: string;
};

export type StoryProfile = ProfileSummary & {
  hero: HeroContent;
  slideshow: SlideshowItem[];
  videoCards: VideoCardContent[];
  storyIntro: StoryIntroContent;
  stories: StoryItem[];
  ending: EndingContent;
};
