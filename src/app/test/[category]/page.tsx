import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getQuestionsForCategory,
  isValidTestCategory,
} from "@/data/questions";
import { getTestCategoryMeta } from "@/data/mythologies";
import { QuizEngineClient } from "@/components/quiz/QuizEngineClient";
import type { MotifVariant } from "@/components/ui/CulturalMotif";
import { isValidResultSlug } from "@/lib/utils";

interface TestPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ ref?: string }>;
}

export async function generateMetadata({
  params,
}: TestPageProps): Promise<Metadata> {
  const { category } = await params;
  if (!isValidTestCategory(category)) {
    return { title: "Personality Reading Not Found" };
  }
  const meta = getTestCategoryMeta(category);
  return {
    title: `${meta.name} Personality Test`,
    description: `Take the interactive ${meta.name} personality reading on Divine Archetype. ${meta.description}`,
  };
}

export default async function TestCategoryPage({
  params,
  searchParams,
}: TestPageProps) {
  const { category } = await params;
  if (!isValidTestCategory(category)) {
    notFound();
  }

  const { ref } = await searchParams;
  const normalizedRef =
    ref && isValidResultSlug(ref.toUpperCase().trim())
      ? ref.toUpperCase().trim()
      : undefined;

  const meta = getTestCategoryMeta(category);
  const questions = getQuestionsForCategory(category);

  return (
    <QuizEngineClient
      category={category}
      categoryName={meta.name}
      categorySubtitle={meta.subtitle}
      culturalNote={meta.culturalNote}
      accentHex={meta.accentHex}
      motifKey={category as MotifVariant}
      questions={questions}
      referredBy={normalizedRef}
    />
  );
}
