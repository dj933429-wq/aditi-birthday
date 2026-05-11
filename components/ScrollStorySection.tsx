import { EditableMedia } from "@/components/EditableMedia";
import { EditableText } from "@/components/EditableText";
import type { StoryIntroContent, StoryItem } from "@/data/profiles/types";

type ScrollStorySectionProps = {
  intro: StoryIntroContent;
  stories: StoryItem[];
  profileSlug: string;
};

export function ScrollStorySection({ intro, stories, profileSlug }: ScrollStorySectionProps) {
  return (
    <section className="story section-pad" id="story" aria-labelledby="story-title">
      <div className="container story-grid">
        <div className="story-intro" data-reveal>
          <EditableText 
            as="p" 
            className="eyebrow" 
            value={intro.eyebrow} 
            label="story eyebrow" 
            editKey={`${profileSlug}:story:intro:eyebrow`}
          />
          <EditableText 
            as="h2" 
            id="story-title" 
            value={intro.title} 
            label="story heading" 
            multiline 
            editKey={`${profileSlug}:story:intro:title`}
          />
        </div>
        {stories.map((story, index) => {
          const imageFirst = index % 2 === 0;
          return (
            <article className={`story-block ${imageFirst ? "image-first" : "text-first"}`} key={story.title} data-reveal>
              {imageFirst ? <StoryImage story={story} editKey={`${profileSlug}:story:${index}:media`} /> : <StoryText story={story} profileSlug={profileSlug} index={index} />}
              {imageFirst ? <StoryText story={story} profileSlug={profileSlug} index={index} /> : <StoryImage story={story} editKey={`${profileSlug}:story:${index}:media`} />}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function StoryImage({ story, editKey }: { story: StoryItem; editKey: string }) {
  return <EditableMedia src={story.image} alt={story.alt} kind={story.kind} poster={story.poster} editKey={editKey} />;
}

function StoryText({ story, profileSlug, index }: { story: StoryItem; profileSlug: string; index: number }) {
  return (
    <div>
      <EditableText 
        as="span" 
        value={story.chapter} 
        label="story chapter" 
        editKey={`${profileSlug}:story:${index}:chapter`}
      />
      <EditableText 
        as="h3" 
        value={story.title} 
        label="story title" 
        multiline 
        editKey={`${profileSlug}:story:${index}:title`}
      />
      <EditableText 
        as="p" 
        value={story.description} 
        label="story paragraph" 
        multiline 
        editKey={`${profileSlug}:story:${index}:description`}
      />
    </div>
  );
}
