import { describe, it, expect } from "vitest";
import { evaluatePersonalityTest } from "../scoring-engine";
import { getQuestionsForCategory } from "@/data/questions";
import { getEligibleFiguresForCategory } from "@/data/figures";
import type { TestCategoryId } from "../types";

const ALL_CATEGORIES: TestCategoryId[] = [
  "nigerian",
  "yoruba",
  "igbo",
  "hausa",
  "greek",
  "egyptian",
  "norse",
  "hindu",
  "chinese",
  "korean",
  "japanese",
];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("Divine Archetype Personality Scoring Engine", () => {
  it("produces 100% deterministic results for identical answer sets", () => {
    const questions = getQuestionsForCategory("nigerian");
    const answers: Record<string, string> = {};
    questions.forEach((q, idx) => {
      answers[q.id] = q.options[idx % 4].id;
    });

    const first = evaluatePersonalityTest("nigerian", answers);
    const second = evaluatePersonalityTest("nigerian", answers);

    expect(first).toEqual(second);
    expect(first.primaryMatch.figureId).toBe(second.primaryMatch.figureId);
    expect(first.secondaryMatches).toHaveLength(2);
    expect(first.answerInsights).toHaveLength(4);
    expect(first.crossMythology).toHaveLength(7);
  });

  it("evaluates every mythology and Nigerian sub-tradition cleanly", () => {
    for (const category of ALL_CATEGORIES) {
      const questions = getQuestionsForCategory(category);
      expect(questions.length).toBeGreaterThanOrEqual(12);

      const answers: Record<string, string> = {};
      questions.forEach((q, i) => {
        answers[q.id] = q.options[(i * 3 + 1) % 4].id;
      });

      const result = evaluatePersonalityTest(category, answers);
      const eligibleIds = new Set(
        getEligibleFiguresForCategory(category).map((f) => f.id),
      );

      expect(eligibleIds.has(result.primaryFigureId)).toBe(true);
      expect(eligibleIds.has(result.secondaryMatches[0].figureId)).toBe(true);
      expect(eligibleIds.has(result.secondaryMatches[1].figureId)).toBe(true);

      // Primary and two secondaries must all be distinct
      const uniqueMatches = new Set([
        result.primaryFigureId,
        result.secondaryMatches[0].figureId,
        result.secondaryMatches[1].figureId,
      ]);
      expect(uniqueMatches.size).toBe(3);

      // Compatibility ordering should be monotone non-increasing
      expect(result.primaryMatch.compatibility).toBeGreaterThanOrEqual(
        result.secondaryMatches[0].compatibility,
      );
      expect(result.secondaryMatches[0].compatibility).toBeGreaterThanOrEqual(
        result.secondaryMatches[1].compatibility,
      );
    }
  });

  it("reaches diverse archetypes across Yoruba, Igbo, Hausa, and Edo traditions on Nigerian test", () => {
    const questions = getQuestionsForCategory("nigerian");
    const rng = mulberry32(20261212);
    const counts = new Map<string, number>();

    // Simulate 1,500 distinct personality patterns (mixture of trait-biased + random users)
    for (let run = 0; run < 1500; run++) {
      const answers: Record<string, string> = {};
      // Give each simulated person a preferred subset of dimensions to mirror real humans
      const preferredDims = new Set<string>();
      const dims = [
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
      preferredDims.add(dims[Math.floor(rng() * dims.length)]);
      preferredDims.add(dims[Math.floor(rng() * dims.length)]);
      preferredDims.add(dims[Math.floor(rng() * dims.length)]);

      for (const q of questions) {
        let bestOpt = q.options[0];
        let bestScore = -1;
        for (const opt of q.options) {
          let s = rng() * 1.4;
          for (const [k, v] of Object.entries(opt.weights)) {
            if (preferredDims.has(k)) s += (v ?? 0) * 1.6;
          }
          if (s > bestScore) {
            bestScore = s;
            bestOpt = opt;
          }
        }
        answers[q.id] = bestOpt.id;
      }

      const res = evaluatePersonalityTest("nigerian", answers);
      counts.set(res.primaryFigureId, (counts.get(res.primaryFigureId) ?? 0) + 1);
    }

    // Verify broad reachability across Nigerian archetypes (at least 14 of 18 distinct figures reachable)
    expect(counts.size).toBeGreaterThanOrEqual(14);
    // Verify no single archetype monopolizes > 22% of varied human patterns
    for (const [, c] of counts.entries()) {
      expect(c / 1500).toBeLessThan(0.22);
    }
  });

  it("throws clearly when answers are incomplete", () => {
    expect(() => evaluatePersonalityTest("nigerian", {})).toThrow(
      /Missing or invalid answer/,
    );
  });
});
