import type { QuizQuestion, TestCategoryId } from "@/lib/types";
import { NIGERIAN_QUESTIONS } from "./nigerian";
import { WORLD_QUESTIONS } from "./world";

const TRADITION_QUESTION_INDICES: Record<"yoruba" | "igbo" | "hausa", number[]> = {
  yoruba: [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 13, 14, 19],
  igbo: [0, 1, 3, 5, 6, 7, 8, 9, 10, 13, 14, 16, 17, 19],
  hausa: [0, 2, 3, 4, 6, 7, 9, 10, 11, 13, 15, 16, 18, 19],
};

export function getQuestionsForCategory(category: TestCategoryId): QuizQuestion[] {
  if (category === "nigerian") {
    return NIGERIAN_QUESTIONS;
  }
  if (category === "yoruba" || category === "igbo" || category === "hausa") {
    return TRADITION_QUESTION_INDICES[category].map((idx) => ({
      ...NIGERIAN_QUESTIONS[idx],
      category,
    }));
  }
  return WORLD_QUESTIONS[category] ?? NIGERIAN_QUESTIONS;
}

export function isValidTestCategory(value: string): value is TestCategoryId {
  return [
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
  ].includes(value);
}
