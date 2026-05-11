import { notFound } from "next/navigation";
import { FinalSceneSection } from "@/components/FinalSceneSection";
import { HeroSection } from "@/components/HeroSection";
import { ScrollStorySection } from "@/components/ScrollStorySection";
import { TopNav } from "@/components/TopNav";
import { VideoCardsSection } from "@/components/VideoCardsSection";
import { WatchNowSection } from "@/components/WatchNowSection";
import { getProfile, profileSlugs } from "@/data/profiles";

type ExperiencePageProps = {
  params: Promise<{
    profile: string;
  }>;
};

export function generateStaticParams() {
  return profileSlugs.map((profile) => ({ profile }));
}

export const dynamicParams = false;

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { profile: profileSlug } = await params;
  const profile = getProfile(profileSlug);

  if (!profile) {
    notFound();
  }

  return (
    <>
      <TopNav profile={profile} />
      <main className="experience-entry">
        <HeroSection hero={profile.hero} slides={profile.slideshow} profileName={profile.name} profileSlug={profile.slug} />
        <WatchNowSection slides={profile.slideshow} profileSlug={profile.slug} />
        <VideoCardsSection cards={profile.videoCards} profileSlug={profile.slug} />
        <ScrollStorySection intro={profile.storyIntro} stories={profile.stories} profileSlug={profile.slug} />
        <FinalSceneSection ending={profile.ending} profileSlug={profile.slug} />
      </main>
    </>
  );
}
