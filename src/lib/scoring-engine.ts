import {
  DIMENSION_ORDER,
  DIMENSIONS,
  createZeroVector,
} from "./dimensions";
import type {
  AnswerInsight,
  ComputedTestResult,
  CrossMythologyResonance,
  DimensionId,
  DimensionVector,
  FigureMatchScore,
  MythologicalFigure,
  MythologyId,
  QuizQuestion,
  TestCategoryId,
} from "./types";
import {
  FIGURES_BY_MYTHOLOGY,
  getEligibleFiguresForCategory,
} from "@/data/figures";
import { MYTHOLOGY_MAP } from "@/data/mythologies";
import { getQuestionsForCategory } from "@/data/questions";

export type AnswerMap = Record<string, string>; // questionId -> optionId

/**
 * Computes raw accumulated points and theoretical min/max bounds for a question set,
 * then maps the user's responses onto a calibrated 18..96 12-dimension profile.
 */
export function computeNormalizedDimensions(
  questions: QuizQuestion[],
  answers: AnswerMap,
): {
  raw: DimensionVector;
  normalized: DimensionVector;
  selectedOptions: Array<{
    question: QuizQuestion;
    option: QuizQuestion["options"][number];
  }>;
} {
  const raw = createZeroVector();
  const minPossible = createZeroVector();
  const maxPossible = createZeroVector();
  const selectedOptions: Array<{
    question: QuizQuestion;
    option: QuizQuestion["options"][number];
  }> = [];

  for (const question of questions) {
    const chosenId = answers[question.id];
    const chosenOption =
      question.options.find((opt) => opt.id === chosenId) ?? null;

    if (!chosenOption) {
      throw new Error(`Missing or invalid answer for question "${question.id}".`);
    }

    selectedOptions.push({ question, option: chosenOption });

    for (const dim of DIMENSION_ORDER) {
      let qMin = Infinity;
      let qMax = -Infinity;
      for (const opt of question.options) {
        const w = opt.weights[dim] ?? 0;
        if (w < qMin) qMin = w;
        if (w > qMax) qMax = w;
      }
      minPossible[dim] += qMin === Infinity ? 0 : qMin;
      maxPossible[dim] += qMax === -Infinity ? 0 : qMax;
      raw[dim] += chosenOption.weights[dim] ?? 0;
    }
  }

  const normalized = createZeroVector();
  for (const dim of DIMENSION_ORDER) {
    const span = maxPossible[dim] - minPossible[dim];
    if (span <= 0) {
      normalized[dim] = 55;
    } else {
      const ratio = (raw[dim] - minPossible[dim]) / span;
      // Smooth slight S-curve sharpening so strong signals read clearly without extremes flattening
      const shaped = Math.pow(Math.max(0, Math.min(1, ratio)), 0.88);
      normalized[dim] = Math.round(18 + shaped * 78);
    }
  }

  return { raw, normalized, selectedOptions };
}

function vectorMean(v: DimensionVector): number {
  let sum = 0;
  for (const dim of DIMENSION_ORDER) sum += v[dim];
  return sum / DIMENSION_ORDER.length;
}

/**
 * Centered cosine similarity (Pearson correlation across the 12 dimensions).
 * Compares the *shape* of a person's personality signature against a figure's
 * ideal profile so high-average figures do not unfairly dominate low-average ones.
 */
function centeredCosineSimilarity(
  a: DimensionVector,
  b: DimensionVector,
): number {
  const meanA = vectorMean(a);
  const meanB = vectorMean(b);

  let dot = 0;
  let magA = 0;
  let magB = 0;

  for (const dim of DIMENSION_ORDER) {
    const da = a[dim] - meanA;
    const db = b[dim] - meanB;
    dot += da * db;
    magA += da * da;
    magB += db * db;
  }

  if (magA === 0 || magB === 0) return 0;
  // Returns -1..1 -> map smoothly to 0..1
  const corr = dot / (Math.sqrt(magA) * Math.sqrt(magB));
  return (corr + 1) / 2;
}

/**
 * Normalized Euclidean proximity in 0..1 space.
 */
function euclideanProximity(a: DimensionVector, b: DimensionVector): number {
  let sqSum = 0;
  for (const dim of DIMENSION_ORDER) {
    const diff = (a[dim] - b[dim]) / 100;
    sqSum += diff * diff;
  }
  const rms = Math.sqrt(sqSum / DIMENSION_ORDER.length);
  return Math.max(0, 1 - rms);
}

/**
 * Measures alignment on the user's top 3 strongest dimensions and the figure's top 3.
 */
function topSignatureOverlap(
  userVector: DimensionVector,
  figureVector: DimensionVector,
  userTopDims: DimensionId[],
): { score: number; shared: DimensionId[] } {
  const figureTopDims = getTopDimensions(figureVector, 4);
  const shared = userTopDims.filter((d) => figureTopDims.includes(d));

  let peakAlignment = 0;
  for (let i = 0; i < userTopDims.length; i++) {
    const dim = userTopDims[i];
    const importance = i === 0 ? 0.45 : i === 1 ? 0.33 : 0.22;
    peakAlignment += (figureVector[dim] / 100) * importance;
  }

  const overlapBonus = (shared.length / 3) * 0.15;
  return {
    score: Math.min(1, peakAlignment * 0.85 + overlapBonus),
    shared,
  };
}

export function getTopDimensions(
  vector: DimensionVector,
  count = 3,
): DimensionId[] {
  return [...DIMENSION_ORDER]
    .sort((a, b) => {
      if (vector[b] !== vector[a]) return vector[b] - vector[a];
      return DIMENSION_ORDER.indexOf(a) - DIMENSION_ORDER.indexOf(b);
    })
    .slice(0, count);
}

interface RankedCandidate {
  figure: MythologicalFigure;
  compositeScore: number;
  distanceScore: number;
  sharedTopDimensions: DimensionId[];
}

export function rankFiguresAgainstProfile(
  userVector: DimensionVector,
  candidates: MythologicalFigure[],
): RankedCandidate[] {
  const userTop3 = getTopDimensions(userVector, 3);
  const userTop4 = getTopDimensions(userVector, 4);

  const scored: RankedCandidate[] = candidates.map((figure) => {
    const shapeSim = centeredCosineSimilarity(userVector, figure.traitWeights);
    const distProx = euclideanProximity(userVector, figure.traitWeights);
    const { score: peakScore, shared } = topSignatureOverlap(
      userVector,
      figure.traitWeights,
      userTop3,
    );

    const compositeScore = shapeSim * 0.62 + distProx * 0.24 + peakScore * 0.14;
    const distanceScore = 1 - distProx;

    return {
      figure,
      compositeScore,
      distanceScore,
      sharedTopDimensions:
        shared.length > 0
          ? shared
          : [...DIMENSION_ORDER]
              .sort(
                (a, b) =>
                  userVector[b] * figure.traitWeights[b] -
                  userVector[a] * figure.traitWeights[a],
              )
              .slice(0, 2),
    };
  });

  // Deterministic 4-tier tie-breaking guarantees identical results for identical answers
  scored.sort((a, b) => {
    if (Math.abs(b.compositeScore - a.compositeScore) > 0.0001) {
      return b.compositeScore - a.compositeScore;
    }
    const primaryDim = userTop3[0];
    if (b.figure.traitWeights[primaryDim] !== a.figure.traitWeights[primaryDim]) {
      return (
        b.figure.traitWeights[primaryDim] - a.figure.traitWeights[primaryDim]
      );
    }
    const secondaryDim = userTop3[1];
    if (
      b.figure.traitWeights[secondaryDim] !== a.figure.traitWeights[secondaryDim]
    ) {
      return (
        b.figure.traitWeights[secondaryDim] - a.figure.traitWeights[secondaryDim]
      );
    }
    const l1A = userTop4.reduce(
      (acc, d) => acc + Math.abs(userVector[d] - a.figure.traitWeights[d]),
      0,
    );
    const l1B = userTop4.reduce(
      (acc, d) => acc + Math.abs(userVector[d] - b.figure.traitWeights[d]),
      0,
    );
    if (l1A !== l1B) return l1A - l1B;
    return a.figure.id.localeCompare(b.figure.id);
  });

  return scored;
}

function toCompatibilityPercent(
  compositeScore: number,
  rankIndex: number,
  topComposite: number,
): number {
  const calibrated = Math.round(54 + Math.max(0, Math.min(1, compositeScore)) * 43);
  const clamped = Math.max(62, Math.min(97, calibrated));
  if (rankIndex === 0) return Math.max(76, clamped);
  const gap = Math.max(2, Math.round((topComposite - compositeScore) * 110));
  const maxAllowed = Math.max(64, Math.min(94, Math.max(76, Math.round(54 + topComposite * 43)) - Math.max(2, gap)));
  return Math.min(clamped, maxAllowed);
}

function buildSecondaryReason(
  candidate: RankedCandidate,
  primary: RankedCandidate,
  userTop3: DimensionId[],
): string {
  const sharedLabels = candidate.sharedTopDimensions
    .slice(0, 2)
    .map((d) => DIMENSIONS[d].name.toLowerCase());

  const distinguishingDim =
    userTop3.find(
      (d) =>
        primary.figure.traitWeights[d] - candidate.figure.traitWeights[d] >= 8,
    ) ??
    DIMENSION_ORDER.reduce((best, dim) => {
      const diff =
        primary.figure.traitWeights[dim] - candidate.figure.traitWeights[dim];
      const bestDiff =
        primary.figure.traitWeights[best] - candidate.figure.traitWeights[best];
      return diff > bestDiff ? dim : best;
    }, userTop3[0]);

  const sharedPhrase =
    sharedLabels.length >= 2
      ? `${sharedLabels[0]} and ${sharedLabels[1]}`
      : sharedLabels[0] ?? DIMENSIONS[userTop3[0]].name.toLowerCase();

  return `${candidate.figure.name} resonated strongly with your ${sharedPhrase}. ${primary.figure.name} edged ahead because your overall answer pattern leaned more decisively toward ${DIMENSIONS[distinguishingDim].name.toLowerCase()} (${DIMENSIONS[distinguishingDim].highTraitPhrase}).`;
}

function buildWhyYouMatched(
  primary: MythologicalFigure,
  userVector: DimensionVector,
  userTop3: DimensionId[],
  insights: AnswerInsight[],
): string {
  const d1 = DIMENSIONS[userTop3[0]];
  const d2 = DIMENSIONS[userTop3[1]];
  const d3 = DIMENSIONS[userTop3[2]];
  const highlightCount = insights.length;

  return `Across your full response pattern, three personality dimensions stood tallest: ${d1.name} (${userVector[d1.id]}%), ${d2.name} (${userVector[d2.id]}%), and ${d3.name} (${userVector[d3.id]}%). That exact convergence—combining ${d1.highTraitPhrase} with ${d2.highTraitPhrase}—maps most closely to ${primary.name} (${primary.traditionLabel}). In ${highlightCount} pivotal scenarios, you consistently favored ${d1.behavioralSignal} while reinforcing ${d3.behavioralSignal}, setting your profile apart from louder or more conventional archetypes.`;
}

function buildArchetypeDistinction(
  primary: MythologicalFigure,
  second: MythologicalFigure,
  third: MythologicalFigure,
  userTop3: DimensionId[],
): string {
  const leadDim = DIMENSIONS[userTop3[0]].name.toLowerCase();
  return `Unlike ${second.name} (${second.title}) or ${third.name} (${third.title}), who also share elements of your temperament, ${primary.name} captures the exact balance in your answers between ${leadDim} and ${primary.domains.slice(0, 2).join(" & ").toLowerCase()}. ${primary.distinctiveEssence}`;
}

function extractAnswerInsights(
  selectedOptions: Array<{
    question: QuizQuestion;
    option: QuizQuestion["options"][number];
  }>,
  primaryFigure: MythologicalFigure,
  userTop3: DimensionId[],
): AnswerInsight[] {
  const scoredChoices = selectedOptions.map(({ question, option }) => {
    let alignment = 0;
    let bestDim: DimensionId = userTop3[0];
    let bestDimContribution = -1;

    for (const dim of DIMENSION_ORDER) {
      const w = option.weights[dim] ?? 0;
      if (w > 0) {
        const contribution = w * (primaryFigure.traitWeights[dim] / 100);
        alignment += contribution;
        if (contribution > bestDimContribution) {
          bestDimContribution = contribution;
          bestDim = dim;
        }
      }
    }

    return { question, option, alignment, bestDim };
  });

  scoredChoices.sort((a, b) => b.alignment - a.alignment);

  return scoredChoices.slice(0, 4).map((item) => ({
    questionId: item.question.id,
    questionPrompt: item.question.prompt,
    chosenText: item.option.text,
    insightTag: item.option.insightTag,
    topDimension: item.bestDim,
  }));
}

export function computeCrossMythologyResonance(
  userVector: DimensionVector,
  currentCategory: TestCategoryId,
): CrossMythologyResonance[] {
  const currentMythology: MythologyId =
    currentCategory === "yoruba" ||
    currentCategory === "igbo" ||
    currentCategory === "hausa"
      ? "nigerian"
      : currentCategory;

  const targetMythologies: MythologyId[] = (
    [
      "nigerian",
      "greek",
      "egyptian",
      "norse",
      "hindu",
      "chinese",
      "korean",
      "japanese",
    ] as MythologyId[]
  ).filter((m) => m !== currentMythology);

  return targetMythologies.map((mythologyId) => {
    const figures = FIGURES_BY_MYTHOLOGY[mythologyId];
    const ranked = rankFiguresAgainstProfile(userVector, figures);
    const best = ranked[0];
    const compatibility = toCompatibilityPercent(
      best.compositeScore,
      0,
      best.compositeScore,
    );
    return {
      mythologyId,
      mythologyName: MYTHOLOGY_MAP[mythologyId].name,
      figureId: best.figure.id,
      figureSlug: best.figure.slug,
      figureName: best.figure.name,
      figureTitle: best.figure.title,
      compatibility,
    };
  });
}

export function evaluatePersonalityTest(
  category: TestCategoryId,
  answers: AnswerMap,
): ComputedTestResult {
  const questions = getQuestionsForCategory(category);
  const eligibleFigures = getEligibleFiguresForCategory(category);

  if (eligibleFigures.length < 3) {
    throw new Error(`Not enough eligible figures for category "${category}".`);
  }

  const { normalized, selectedOptions } = computeNormalizedDimensions(
    questions,
    answers,
  );
  const topDimensions = getTopDimensions(normalized, 3);
  const ranked = rankFiguresAgainstProfile(normalized, eligibleFigures);

  const topCandidate = ranked[0];
  const secondCandidate = ranked[1];
  const thirdCandidate = ranked[2];
  const topScore = topCandidate.compositeScore;

  const toMatchScore = (
    candidate: RankedCandidate,
    idx: number,
  ): FigureMatchScore => ({
    figureId: candidate.figure.id,
    figureSlug: candidate.figure.slug,
    figureName: candidate.figure.name,
    title: candidate.figure.title,
    culturalOrigin: candidate.figure.culturalOrigin,
    classification: candidate.figure.classification,
    compatibility: toCompatibilityPercent(
      candidate.compositeScore,
      idx,
      topScore,
    ),
    distanceScore: Number(candidate.distanceScore.toFixed(4)),
    sharedTopDimensions: candidate.sharedTopDimensions,
    matchReason:
      idx === 0
        ? `Strongest overall resonance across your 12 personality dimensions.`
        : buildSecondaryReason(candidate, topCandidate, topDimensions),
  });

  const answerInsights = extractAnswerInsights(
    selectedOptions,
    topCandidate.figure,
    topDimensions,
  );

  const primaryMatch = toMatchScore(topCandidate, 0);
  const secondaryMatches: [FigureMatchScore, FigureMatchScore] = [
    toMatchScore(secondCandidate, 1),
    toMatchScore(thirdCandidate, 2),
  ];

  const crossMythology = computeCrossMythologyResonance(normalized, category);

  return {
    category,
    primaryFigureId: topCandidate.figure.id,
    primaryMatch,
    secondaryMatches,
    dimensionScores: normalized,
    topDimensions,
    answerInsights,
    crossMythology,
    whyYouMatched: buildWhyYouMatched(
      topCandidate.figure,
      normalized,
      topDimensions,
      answerInsights,
    ),
    archetypeDistinction: buildArchetypeDistinction(
      topCandidate.figure,
      secondCandidate.figure,
      thirdCandidate.figure,
      topDimensions,
    ),
  };
}
