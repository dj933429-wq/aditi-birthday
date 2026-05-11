import Link from "next/link";
import { EditableMedia } from "@/components/EditableMedia";
import { EditableText } from "@/components/EditableText";
import type { EndingContent } from "@/data/profiles/types";

type FinalSceneSectionProps = {
  ending: EndingContent;
  profileSlug: string;
};

export function FinalSceneSection({ ending, profileSlug }: FinalSceneSectionProps) {
  return (
    <section className="ending" id="ending" aria-labelledby="ending-title" data-reveal>
      <EditableMedia
        className="ending-media"
        src={ending.background}
        alt="Final scene background"
        kind={ending.kind}
        poster={ending.poster}
        background
        editKey={`${profileSlug}:ending:media`}
      />
      <div className="ending-content" data-reveal>
        <p className="eyebrow">Final scene</p>
        <EditableText 
          as="h2" 
          id="ending-title" 
          value={ending.title} 
          label="final scene title" 
          multiline 
          editKey={`${profileSlug}:ending:title`}
        />
        <div className="ending-subtitle-container">
          <EditableText 
            as="p" 
            value={ending.subtitle} 
            label="final scene subtitle" 
            multiline 
            editKey={`${profileSlug}:ending:subtitle`}
          />
        </div>
        <Link className="btn btn-primary" href="/">
          Replay From Profiles
        </Link>
      </div>
    </section>
  );
}
