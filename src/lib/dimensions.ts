import type { DimensionId, DimensionVector } from "./types";

export interface DimensionDefinition {
  id: DimensionId;
  name: string;
  shortName: string;
  description: string;
  highTraitPhrase: string;
  behavioralSignal: string;
}

export const DIMENSION_ORDER: DimensionId[] = [
  "intellect",
  "leadership",
  "craftsmanship",
  "strategy",
  "ambition",
  "adaptability",
  "empathy",
  "courage",
  "independence",
  "justice",
  "diplomacy",
  "vision",
];

export const DIMENSIONS: Record<DimensionId, DimensionDefinition> = {
  intellect: {
    id: "intellect",
    name: "Intelligence & Curiosity",
    shortName: "Intellect",
    description:
      "Drive to study root causes, preserve knowledge, question assumptions, and decode complex systems.",
    highTraitPhrase: "rigorous inquiry and deep pattern literacy",
    behavioralSignal: "investigating first principles before committing",
  },
  leadership: {
    id: "leadership",
    name: "Leadership & Authority",
    shortName: "Leadership",
    description:
      "Natural willingness to assume responsibility, unify people around shared direction, and command rooms under pressure.",
    highTraitPhrase: "decisive stewardship and visible command",
    behavioralSignal: "stepping forward when direction is fractured",
  },
  craftsmanship: {
    id: "craftsmanship",
    name: "Creativity & Craftsmanship",
    shortName: "Craft",
    description:
      "Dedication to making enduring things with precision, aesthetic integrity, technical mastery, and disciplined labor.",
    highTraitPhrase: "patient mastery and tangible creation",
    behavioralSignal: "turning abstract intent into durable form",
  },
  strategy: {
    id: "strategy",
    name: "Strategic Thinking",
    shortName: "Strategy",
    description:
      "Capacity to map incentives, anticipate second-order consequences, and position resources several moves ahead.",
    highTraitPhrase: "calculated positioning and foresight in complexity",
    behavioralSignal: "seeing leverage points others overlook",
  },
  ambition: {
    id: "ambition",
    name: "Ambition & Achievement",
    shortName: "Ambition",
    description:
      "Relentless personal drive to raise standards, earn distinction through effort, and turn agency into measurable impact.",
    highTraitPhrase: "self-authored momentum and relentless attainment",
    behavioralSignal: "measuring progress by what you build and finish",
  },
  adaptability: {
    id: "adaptability",
    name: "Adaptability & Resourcefulness",
    shortName: "Adaptability",
    description:
      "Agility under shifting rules, improvising workable pathways with scarce means, and thriving at thresholds of change.",
    highTraitPhrase: "agile improvisation and threshold fluency",
    behavioralSignal: "finding new leverage when familiar routes close",
  },
  empathy: {
    id: "empathy",
    name: "Empathy & Nurturing",
    shortName: "Empathy",
    description:
      "Attunement to human vulnerability, protective stewardship of communities, and sustaining others through difficult seasons.",
    highTraitPhrase: "protective warmth and relational grounding",
    behavioralSignal: "measuring decisions by who they shelter and sustain",
  },
  courage: {
    id: "courage",
    name: "Courage & Determination",
    shortName: "Courage",
    description:
      "Readiness to confront fear, absorb personal risk for vital causes, and hold the line when others retreat.",
    highTraitPhrase: "unflinching nerve and steadfast resolve",
    behavioralSignal: "moving toward decisive tests rather than around them",
  },
  independence: {
    id: "independence",
    name: "Independence & Originality",
    shortName: "Independence",
    description:
      "Refusal to inherit outdated conventions unexamined; willingness to break consensus and carve untrodden ground.",
    highTraitPhrase: "sovereign conviction and fearless reinvention",
    behavioralSignal: "challenging stagnant norms even at social cost",
  },
  justice: {
    id: "justice",
    name: "Justice & Moral Conviction",
    shortName: "Justice",
    description:
      "Uncompromising allegiance to fairness, keeping oaths, holding power accountable, and defending communal ethics.",
    highTraitPhrase: "principled accountability and moral clarity",
    behavioralSignal: "refusing quiet compromises that erode trust",
  },
  diplomacy: {
    id: "diplomacy",
    name: "Communication & Diplomacy",
    shortName: "Diplomacy",
    description:
      "Fluency in persuasion, listening across divides, mediating disputes, and translating tension into workable accord.",
    highTraitPhrase: "persuasive grace and nuanced negotiation",
    behavioralSignal: "bridging opposing camps without losing substance",
  },
  vision: {
    id: "vision",
    name: "Vision & Foresight",
    shortName: "Vision",
    description:
      "Ability to read long arcs of time, sense structural shifts before they crest, and orient action toward generational horizons.",
    highTraitPhrase: "long-horizon discernment and prophetic clarity",
    behavioralSignal: "choosing enduring alignment over immediate applause",
  },
};

export function createZeroVector(): DimensionVector {
  return {
    intellect: 0,
    leadership: 0,
    craftsmanship: 0,
    strategy: 0,
    ambition: 0,
    adaptability: 0,
    empathy: 0,
    courage: 0,
    independence: 0,
    justice: 0,
    diplomacy: 0,
    vision: 0,
  };
}
