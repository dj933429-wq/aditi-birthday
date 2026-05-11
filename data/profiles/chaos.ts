import type { StoryProfile } from "./types";

export const chaos: StoryProfile = {
  slug: "chaos",
  name: "Chaos Archive",
  symbol: "✦",
  avatar: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=82",
  hero: {
    label: "StoryFlix Special",
    title: "The Evidence Locker",
    subtitle: "A gloriously unfiltered archive of questionable decisions, legendary timing, and birthday-level main character energy.",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2200&q=84"
  },
  slideshow: [
    {
      episode: "Episode 01",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=82",
      alt: "Friends celebrating at a party",
      caption: "The group chat became a crime scene."
    },
    {
      episode: "Episode 02",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=82",
      alt: "Concert lights over a crowd",
      caption: "No plot, incredible pacing."
    },
    {
      episode: "Episode 03",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1800&q=82",
      alt: "Birthday candles glowing in low light",
      caption: "A birthday cut with bonus footage."
    }
  ],
  videoCards: [
    {
      title: "Receipts Folder",
      description: "Blurry, loud, and legally important to the lore.",
      poster: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
      alt: "Friends celebrating together"
    },
    {
      title: "Main Character Run",
      description: "The moment confidence outran the plan.",
      poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
      alt: "Stage lights and silhouettes",
      variant: "tall"
    },
    {
      title: "Unsent Takes",
      description: "Five-star nonsense with excellent emotional range.",
      poster: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=900&q=80",
      alt: "Scattered printed photographs"
    },
    {
      title: "Birthday Evidence",
      description: "A highly curated archive of absolutely no chill.",
      poster: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
      alt: "Birthday candles",
      variant: "wide"
    }
  ],
  storyIntro: {
    eyebrow: "Case file",
    title: "Some memories are not explained. They are simply submitted as evidence."
  },
  stories: [
    {
      chapter: "Exhibit A",
      title: "The plan was never the point.",
      description: "The best scenes happened somewhere between the original idea and whatever everyone committed to next.",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=82",
      alt: "Friends laughing during a celebration"
    },
    {
      chapter: "Exhibit B",
      title: "Unreasonable confidence, perfect results.",
      description: "Every archive needs a section for choices that made no sense until they became the highlight.",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=82",
      alt: "Concert crowd and lights"
    },
    {
      chapter: "Exhibit C",
      title: "The birthday verdict.",
      description: "Chaotic, beloved, impossible to replace. The court finds this person iconic.",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=82",
      alt: "Birthday candles in warm light"
    }
  ],
  ending: {
    title: "The archive is better because you are in it.",
    subtitle: "Happy birthday to the plot twist, the punchline, and the scene-stealer.",
    background: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2200&q=84"
  }
};
