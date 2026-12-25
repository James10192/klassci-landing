import type { StoryKey } from "./home-story";

// Populate only after a real, publication-approved Tella tutorial is available.
// No player, remote request, or placeholder CTA is rendered before publication.
// Each language/situation may be published independently.
export const storyTutorials: Record<"fr"|"en",Partial<Record<StoryKey,string>>> = {
  fr: {},
  en: {},
};
