import type {
  MythologicalFigure,
  MythologyId,
  NigerianTraditionId,
  TestCategoryId,
} from "@/lib/types";
import { NIGERIAN_FIGURES } from "./nigerian";
import { GREEK_FIGURES } from "./greek";
import { EGYPTIAN_FIGURES } from "./egyptian";
import { NORSE_FIGURES } from "./norse";
import { HINDU_FIGURES } from "./hindu";
import { CHINESE_FIGURES } from "./chinese";
import { KOREAN_FIGURES } from "./korean";
import { JAPANESE_FIGURES } from "./japanese";

export { NIGERIAN_FIGURES };

export const FIGURES_BY_MYTHOLOGY: Record<MythologyId, MythologicalFigure[]> = {
  nigerian: NIGERIAN_FIGURES,
  greek: GREEK_FIGURES,
  egyptian: EGYPTIAN_FIGURES,
  norse: NORSE_FIGURES,
  hindu: HINDU_FIGURES,
  chinese: CHINESE_FIGURES,
  korean: KOREAN_FIGURES,
  japanese: JAPANESE_FIGURES,
};

export const ALL_FIGURES: MythologicalFigure[] = [
  ...NIGERIAN_FIGURES,
  ...GREEK_FIGURES,
  ...EGYPTIAN_FIGURES,
  ...NORSE_FIGURES,
  ...HINDU_FIGURES,
  ...CHINESE_FIGURES,
  ...KOREAN_FIGURES,
  ...JAPANESE_FIGURES,
];

const FIGURE_BY_ID = new Map<string, MythologicalFigure>(
  ALL_FIGURES.map((f) => [f.id, f]),
);

const FIGURE_BY_SLUG = new Map<string, MythologicalFigure>(
  ALL_FIGURES.map((f) => [f.slug, f]),
);

export function getFigureById(id: string): MythologicalFigure | undefined {
  return FIGURE_BY_ID.get(id);
}

export function getFigureBySlug(slug: string): MythologicalFigure | undefined {
  return FIGURE_BY_SLUG.get(slug);
}

export function getFiguresByNigerianTradition(
  tradition: NigerianTraditionId,
): MythologicalFigure[] {
  return NIGERIAN_FIGURES.filter((f) => f.subTradition === tradition);
}

export function getEligibleFiguresForCategory(
  category: TestCategoryId,
): MythologicalFigure[] {
  if (category === "yoruba" || category === "igbo" || category === "hausa") {
    return getFiguresByNigerianTradition(category);
  }
  return FIGURES_BY_MYTHOLOGY[category] ?? NIGERIAN_FIGURES;
}

export const POPULAR_HOMEPAGE_FIGURE_IDS = [
  "orunmila",
  "ikenga",
  "sango",
  "ala",
  "ogun",
  "osun",
  "amadioha",
  "moremi",
  "amina",
  "idia",
  "gizo",
  "athena",
] as const;

export function getPopularHomepageFigures(): MythologicalFigure[] {
  return POPULAR_HOMEPAGE_FIGURE_IDS.map((id) => FIGURE_BY_ID.get(id)).filter(
    (f): f is MythologicalFigure => Boolean(f),
  );
}
