import type { StoryKey } from "./home-story";

/** Only approved, newly generated photography belongs here.
 * No fallback to the old ODD photographs, no synthetic product interface.
 * The editorial photographs are fictional illustrative scenes, not customer evidence.
 */
export const editorialAssets: {
  portrait: string | null;
  situations: Record<StoryKey,string|null>;
  sdgs: Partial<Record<string,string>>;
} = {
  portrait: "/img/editorial/portrait.webp",
  situations: {
    finance: "/img/editorial/problem-finance.webp",
    scolarite: "/img/editorial/problem-jury.webp",
    gouvernance: "/img/editorial/problem-gouvernance.webp",
    enseignement: "/img/editorial/problem-enseignement.webp",
  },
  sdgs: {
    "04": "/img/editorial/odd-04.webp",
    "05": "/img/editorial/odd-05.webp",
    "08": "/img/editorial/odd-08.webp",
    "09": "/img/editorial/odd-09.webp",
    "10": "/img/editorial/odd-10.webp",
    "12": "/img/editorial/odd-12.webp",
    "13": "/img/editorial/odd-13.webp",
    "16": "/img/editorial/odd-16.webp",
    "17": "/img/editorial/odd-17.webp",
  },
};
