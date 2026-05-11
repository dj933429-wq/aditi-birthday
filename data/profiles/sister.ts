import type { StoryProfile } from "./types";

export const sister: StoryProfile = {
  slug: "sister",
  name: "Sister",
  symbol: "✿",
  avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=700&q=82",
  hero: {
    label: "StoryFlix Family Feature",
    title: "The Home We Carry",
    subtitle: "A warmer, quieter reel about shared history, inside jokes, and the rare kind of love that knows every version of you.",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=2200&q=84"
  },
  slideshow: [
    {
      episode: "Episode 01",
      image: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&w=1800&q=82",
      alt: "Two sisters walking through a sunny street",
      caption: "The person who knew the first draft."
    },
    {
      episode: "Episode 02",
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1800&q=82",
      alt: "Family gathered at a table in warm light",
      caption: "Every tiny ritual that became tradition."
    },
    {
      episode: "Episode 03",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1800&q=82",
      alt: "A woman smiling softly in golden light",
      caption: "Softness, but with excellent timing."
    }
  ],
  videoCards: [
    {
      title: "Home Episode",
      description: "The comfort-watch version of growing up together.",
      poster: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",
      alt: "Family enjoying time together"
    },
    {
      title: "Secret Keeper",
      description: "A thousand tiny truths, protected without asking.",
      poster: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&w=900&q=80",
      alt: "Sisters walking together",
      variant: "tall"
    },
    {
      title: "Soft Roast",
      description: "Love language: concern, snacks, and perfect sarcasm.",
      poster: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=80",
      alt: "Warm dinner table"
    },
    {
      title: "Forever Neighbor",
      description: "No distance can outrun that kind of knowing.",
      poster: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1200&q=80",
      alt: "Woman smiling near a window",
      variant: "wide"
    }
  ],
  storyIntro: {
    eyebrow: "Family reel",
    title: "The story feels gentler when someone has been there since the beginning."
  },
  stories: [
    {
      chapter: "Chapter One",
      title: "Before the world got loud.",
      description: "There was already a language between you, built from shared rooms, borrowed things, and laughter through walls.",
      image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=82",
      alt: "Family sitting together on a sofa"
    },
    {
      chapter: "Chapter Two",
      title: "The softest kind of loyalty.",
      description: "Not performative. Not dramatic. Just the steady presence of someone who shows up because that is what sisters do.",
      image: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&w=1200&q=82",
      alt: "Two sisters outdoors"
    },
    {
      chapter: "Chapter Three",
      title: "Still becoming, still known.",
      description: "Every birthday adds a new version, and somehow the old ones are still safely kept.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=82",
      alt: "Warm portrait in golden light"
    }
  ],
  ending: {
    title: "You are one of my safest places.",
    subtitle: "Today is yours, but the gratitude has been gathering quietly for years.",
    background: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=2200&q=84"
  }
};
