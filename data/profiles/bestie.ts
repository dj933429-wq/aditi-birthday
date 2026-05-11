import type { StoryProfile } from "./types";

export const bestie: StoryProfile = {
  slug: "bestie",
  name: "Bestie",
  symbol: "♥",
  avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=82",
  hero: {
    label: "StoryFlix Original",
    title: "The Little Forever Things",
    subtitle: "A private film of ordinary days, voice notes, shared jokes, and the person who made all of it feel like home.",
    image: "https://images.unsplash.com/photo-1511406361295-0a1ff814c0ce?auto=format&fit=crop&w=2200&q=84"
  },
  slideshow: [
    {
      episode: "Episode 01",
      image: "https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=1800&q=82",
      alt: "Friends laughing together in warm evening light",
      caption: "The laugh that fixed the whole day."
    },
    {
      episode: "Episode 02",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=82",
      alt: "A quiet scenic road glowing at sunset",
      caption: "The long way home, taken on purpose."
    },
    {
      episode: "Episode 03",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=82",
      alt: "A group celebrating beneath soft lights",
      caption: "Proof that chaos can look like joy."
    }
  ],
  videoCards: [
    {
      title: "Comfort Rewatch",
      description: "The scenes that still feel soft around the edges.",
      poster: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80",
      alt: "Friends walking together outside"
    },
    {
      title: "Peak Drama",
      description: "Everything loud, bright, and impossible to explain.",
      poster: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
      alt: "Warm festival lights in a crowd",
      variant: "tall"
    },
    {
      title: "Birthday Cut",
      description: "The annual reminder that time is dramatic but kind.",
      poster: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
      alt: "Birthday candles glowing in a dim room"
    },
    {
      title: "Director's Chaos",
      description: "Unscripted. Slightly unhinged. Somehow perfect.",
      poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      alt: "Concert lights shining over silhouettes",
      variant: "wide"
    }
  ],
  storyIntro: {
    eyebrow: "Scroll story",
    title: "The parts that never needed a spotlight still became the movie."
  },
  stories: [
    {
      chapter: "Chapter One",
      title: "Small errands, major lore.",
      description: "Some days were just coffee, sidewalks, and voice notes. Somehow those became the scenes with the most replay value.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=82",
      alt: "Two friends on a sunlit walk"
    },
    {
      chapter: "Chapter Two",
      title: "An archive of ridiculous evidence.",
      description: "The blurry photos, the terrible angles, the jokes that expired instantly and still remain priceless.",
      image: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1200&q=82",
      alt: "A table with scattered printed photographs"
    },
    {
      chapter: "Chapter Three",
      title: "When ordinary became legendary.",
      description: "Not because everything was perfect. Because it was ours, and that made every imperfect second glow.",
      image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=82",
      alt: "People celebrating under cinematic lights"
    }
  ],
  ending: {
    title: "Thanks for being part of my story.",
    subtitle: "Some people do not just appear in memories. They become the reason those memories keep their light.",
    background: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=84"
  }
};
