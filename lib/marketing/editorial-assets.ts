import type { StoryKey } from "./home-story";

/** Only approved, newly generated photography belongs here.
 * No fallback to the old ODD photographs, no synthetic product interface.
 * The editorial layout remains readable while the image generator is unavailable.
 */
export const editorialAssets: {
  portrait: string | null;
  situations: Record<StoryKey,string|null>;
  sdgs: Partial<Record<string,string>>;
} = {
  portrait: null,
  situations: {finance:null,scolarite:null,gouvernance:null,enseignement:null},
  sdgs: {},
};
