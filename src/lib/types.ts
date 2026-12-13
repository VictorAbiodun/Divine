export type DimensionId =
  | "intellect"
  | "leadership"
  | "craftsmanship"
  | "strategy"
  | "ambition"
  | "adaptability"
  | "empathy"
  | "courage"
  | "independence"
  | "justice"
  | "diplomacy"
  | "vision";

export type DimensionVector = Record<DimensionId, number>;

export type MythologyId =
  | "nigerian"
  | "greek"
  | "egyptian"
  | "norse"
  | "hindu"
  | "chinese"
  | "korean"
  | "japanese";

export type NigerianTraditionId = "yoruba" | "igbo" | "hausa" | "edo";

export type TestCategoryId = MythologyId | "yoruba" | "igbo" | "hausa";

export type FigureClassification =
  | "Orisha (Yoruba Tradition)"
  | "Legendary Heroine & Queen"
  | "Alusi (Igbo Cosmology)"
  | "Personal Spirit-Force & Cultural Archetype"
  | "Legendary Founder & Hero"
  | "Legendary Queen & Stateswoman"
  | "Historical Warrior Queen"
  | "Folklore Trickster Figure"
  | "Historical Queen Mother & Royal Archetype"
  | "Olympian Deity"
  | "Chthonic Deity"
  | "Egyptian Deity (Netjer)"
  | "Norse Deity (Æsir)"
  | "Norse Deity (Vanir)"
  | "Norse Trickster Figure"
  | "Hindu Deity (Deva / Devi)"
  | "Chinese Deity & Cultural Archetype"
  | "Chinese Culture Hero & Sovereign"
  | "Chinese Literary & Mythic Hero"
  | "Korean Foundational Sovereign"
  | "Korean Celestial & Shamanic Deity"
  | "Korean Mythic Heroine"
  | "Shinto Kami (Japanese Tradition)";

export interface AcademicSource {
  title: string;
  author: string;
  year?: string;
  note?: string;
}

export interface MythologicalFigure {
  id: string;
  slug: string;
  code: string; // Uppercase URL code e.g. "ORUNMILA"
  name: string;
  nativeName?: string;
  alternativeNames: string[];
  mythologyId: MythologyId;
  subTradition?: NigerianTraditionId;
  culturalOrigin: string;
  traditionLabel: string;
  classification: FigureClassification;
  title: string; // e.g. "The Keeper of Foresight"
  shortSummary: string;
  domains: string[];
  symbols: string[];
  accentColor: string;
  imagePath?: string; // Path to handcrafted editorial plate in /public/illustrations/...
  emblemGlyph: string; // Heritage monogram / sacred motif id for plate fallback
  traitWeights: DimensionVector; // 0 to 100 ideal signature across all 12 dimensions
  distinctiveEssence: string;
  strengths: string[];
  blindSpots: string[];
  leadershipStyle: string;
  decisionStyle: string;
  mythologicalStory: string;
  regionalVariations: string;
  modernDistinction: string; // Clearly separates documented tradition from personality interpretation
  sources: AcademicSource[];
}

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
  weights: Partial<DimensionVector>;
  insightTag: string; // Used to explain how specific answers aligned with their matched figure
}

export interface QuizQuestion {
  id: string;
  category: TestCategoryId;
  scenarioContext: string; // Brief evocative framing phrase (not a label cliché)
  prompt: string;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption];
}

export interface MythologyCategoryMeta {
  id: MythologyId;
  name: string;
  shortName: string;
  subtitle: string;
  region: string;
  description: string;
  accentHex: string;
  secondaryHex: string;
  motifKey:
    | "nigerian"
    | "greek"
    | "egyptian"
    | "norse"
    | "hindu"
    | "chinese"
    | "korean"
    | "japanese";
  heroImage?: string;
  featured: boolean;
  questionCount: number;
  culturalNote: string;
}

export interface NigerianTraditionMeta {
  id: NigerianTraditionId;
  name: string;
  region: string;
  tagline: string;
  description: string;
  artisticHeritage: string;
  accentHex: string;
  secondaryHex: string;
  motifKey: NigerianTraditionId;
  hasDedicatedTest: boolean;
}

export interface FigureMatchScore {
  figureId: string;
  figureSlug: string;
  figureName: string;
  title: string;
  culturalOrigin: string;
  classification: FigureClassification;
  compatibility: number; // 0 - 100 percentage
  distanceScore: number;
  sharedTopDimensions: DimensionId[];
  matchReason: string;
}

export interface AnswerInsight {
  questionId: string;
  questionPrompt: string;
  chosenText: string;
  insightTag: string;
  topDimension: DimensionId;
}

export interface CrossMythologyResonance {
  mythologyId: MythologyId;
  mythologyName: string;
  figureId: string;
  figureSlug: string;
  figureName: string;
  figureTitle: string;
  compatibility: number;
}

export interface ComputedTestResult {
  category: TestCategoryId;
  primaryFigureId: string;
  primaryMatch: FigureMatchScore;
  secondaryMatches: [FigureMatchScore, FigureMatchScore];
  dimensionScores: DimensionVector; // Normalized 0-100 user scores
  topDimensions: DimensionId[]; // Top 3 user dimensions
  answerInsights: AnswerInsight[]; // Specific explanations referencing user answers
  crossMythology: CrossMythologyResonance[];
  whyYouMatched: string;
  archetypeDistinction: string;
}

export interface StoredTestResult extends ComputedTestResult {
  slug: string; // e.g., ORUNMILA-8X29K
  createdAt: string;
  referredBy?: string; // Referral slug of friend who invited them
  referralCount?: number;
}
