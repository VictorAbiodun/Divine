"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import type { QuizQuestion, TestCategoryId } from "@/lib/types";
import type { MotifVariant } from "@/components/ui/CulturalMotif";

interface QuizEngineClientProps {
  category: TestCategoryId;
  categoryName: string;
  categorySubtitle: string;
  culturalNote: string;
  accentHex: string;
  motifKey: MotifVariant;
  questions: QuizQuestion[];
  referredBy?: string;
}

export function QuizEngineClient({
  category,
  categoryName,
  questions,
  referredBy,
}: QuizEngineClientProps) {
  const router = useRouter();
  const storageKey = `divine-archetype-quiz-v2:${category}`;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const referralLoggedRef = useRef(false);

  // Restore any in-progress session cleanly
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          answers?: Record<string, string>;
          currentIndex?: number;
        };
        if (parsed.answers && Object.keys(parsed.answers).length > 0) {
          setAnswers(parsed.answers);
          const safeIdx = Math.min(
            questions.length - 1,
            Math.max(0, parsed.currentIndex ?? 0),
          );
          setCurrentIndex(safeIdx);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey, questions.length]);

  useEffect(() => {
    if (Object.keys(answers).length === 0) return;
    try {
      window.sessionStorage.setItem(
        storageKey,
        JSON.stringify({ answers, currentIndex }),
      );
    } catch {
      // ignore quota errors
    }
  }, [answers, currentIndex, storageKey]);

  // Log anonymous referral start once if user arrived from a friend's result
  useEffect(() => {
    if (!referredBy || referralLoggedRef.current) return;
    referralLoggedRef.current = true;
    fetch("/api/referrals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        referrerSlug: referredBy,
        category,
        eventType: "started",
      }),
    }).catch(() => {});
  }, [referredBy, category]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;
  const progressPercent = Math.round(
    ((currentIndex + (answers[currentQuestion?.id] ? 1 : 0)) / questions.length) *
      100,
  );

  const handleSubmit = useCallback(
    async (finalAnswers: Record<string, string>) => {
      if (submitting) return;
      setSubmitting(true);
      setError(null);

      try {
        const res = await fetch("/api/results", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category,
            answers: finalAnswers,
            referredBy,
          }),
        });

        const data = (await res.json()) as {
          slug?: string;
          error?: string;
        };

        if (!res.ok || !data.slug) {
          throw new Error(
            data.error ?? "We could not score your answers right now. Please try again.",
          );
        }

        try {
          window.sessionStorage.removeItem(storageKey);
        } catch {
          // ignore
        }

        router.push(`/result/${data.slug}?fresh=1`);
      } catch (err) {
        setSubmitting(false);
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while computing your match.",
        );
      }
    },
    [category, referredBy, router, storageKey, submitting],
  );

  const handleSelectOption = useCallback(
    (optionId: string) => {
      if (submitting || !currentQuestion) return;
      setError(null);

      const updated = { ...answers, [currentQuestion.id]: optionId };
      setAnswers(updated);

      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }

      const isLast = currentIndex === questions.length - 1;
      if (!isLast) {
        advanceTimerRef.current = window.setTimeout(() => {
          setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
        }, 180);
      } else if (Object.keys(updated).length === questions.length) {
        advanceTimerRef.current = window.setTimeout(() => {
          void handleSubmit(updated);
        }, 220);
      }
    },
    [answers, currentIndex, currentQuestion, handleSubmit, questions.length, submitting],
  );

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setError(null);
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  // Keyboard shortcuts (1-4 or A-D, arrows)
  useEffect(() => {
    if (submitting || !currentQuestion) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      const map: Record<string, number> = {
        "1": 0,
        a: 0,
        "2": 1,
        b: 1,
        "3": 2,
        c: 2,
        "4": 3,
        d: 3,
      };
      if (key in map) {
        const option = currentQuestion.options[map[key]];
        if (option) handleSelectOption(option.id);
      } else if (key === "arrowleft" && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      } else if (
        key === "arrowright" &&
        currentIndex < questions.length - 1 &&
        answers[currentQuestion.id]
      ) {
        setCurrentIndex((prev) => prev + 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    submitting,
    currentQuestion,
    currentIndex,
    questions.length,
    answers,
    handleSelectOption,
  ]);

  if (submitting) {
    return (
      <div className="min-h-[calc(100svh-72px)] flex items-center justify-center bg-[#F3EFE8] px-6 py-16">
        <div className="max-w-md text-center space-y-5">
          <p className="font-mono text-xs text-[#9E3B24]">
            Scoring twelve personality dimensions
          </p>
          <h1 className="font-display text-3xl sm:text-4xl leading-tight text-[#1D1B18]">
            Preparing your {categoryName} result
          </h1>
          <div className="mx-auto h-[2px] w-40 overflow-hidden bg-[#1D1B18]/12">
            <div className="h-full w-2/3 bg-[#9E3B24] animate-pulse" />
          </div>
          <p className="text-sm text-[#66635F] leading-relaxed">
            Matching your full answer pattern, finding secondary matches, and
            creating your shareable result link.
          </p>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const selectedOptionId = answers[currentQuestion.id];
  const formattedCurrent = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(questions.length).padStart(2, "0");

  return (
    <div className="min-h-[calc(100svh-72px)] bg-[#F3EFE8] text-[#1D1B18] flex flex-col">
      {/* Quiet top progress strip */}
      <div className="border-b border-[#1D1B18]/10 bg-[#FAF8F3]">
        <div className="mx-auto max-w-[780px] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-xs text-[#66635F]">
            <span className="text-[#1D1B18] font-medium">{categoryName}</span>
            <span>·</span>
            <span>
              Scenario {formattedCurrent} of {formattedTotal}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-mono text-xs text-[#66635F]">
              {progressPercent}%
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-[#66635F] hover:text-[#9E3B24] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restart</span>
              </button>
            )}
          </div>
        </div>
        <div className="h-[2px] w-full bg-[#1D1B18]/10">
          <div
            className="h-full bg-[#9E3B24] transition-all duration-300"
            style={{ width: `${Math.max(6, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Main distraction-free scenario card */}
      <div className="flex-1 flex items-center">
        <div className="mx-auto w-full max-w-[780px] px-6 py-10 sm:py-14 space-y-8">
          {referredBy && currentIndex === 0 && (
            <div className="rounded-lg border border-[#1D1B18]/14 bg-[#E7E3DC] px-4 py-3 text-sm text-[#4E4B47]">
              Taking your own fresh test — your friend’s shared result stays
              untouched and you will receive your own unique link.
            </div>
          )}

          <div className="space-y-3">
            <p className="font-mono text-xs text-[#9E3B24]">
              {currentQuestion.scenarioContext} · Tap to continue
            </p>
            <h1 className="font-display text-[30px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-[#1D1B18]">
              {currentQuestion.prompt}
            </h1>
          </div>

          <div
            className="grid gap-3"
            role="radiogroup"
            aria-label={currentQuestion.prompt}
          >
            {currentQuestion.options.map((option) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(option.id)}
                  className={`group grid grid-cols-[32px_1fr] items-center gap-4 rounded-xl border px-5 py-4 sm:py-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#9E3B24] bg-[#F7ECE6] text-[#1D1B18]"
                      : "border-[#1D1B18]/14 bg-[#FAF8F3] text-[#1D1B18] hover:border-[#1D1B18]/35 hover:bg-white"
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-[5px] border font-mono text-xs transition-colors ${
                      isSelected
                        ? "border-[#9E3B24] bg-[#9E3B24] text-[#F3EFE8]"
                        : "border-[#1D1B18]/20 bg-white text-[#66635F] group-hover:border-[#1D1B18]/45"
                    }`}
                  >
                    {option.label}
                  </span>
                  <span className="text-[16px] sm:text-[17px] leading-snug">
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-[#9E3B24]/40 bg-[#F7ECE6] px-4 py-3 text-sm text-[#9E3B24]"
            >
              {error}
            </div>
          )}

          {/* Bottom navigation controls */}
          <div className="flex items-center justify-between pt-2 border-t border-[#1D1B18]/10">
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="btn-secondary h-11 px-4 text-sm disabled:opacity-40 disabled:pointer-events-none"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <span className="hidden sm:inline font-mono text-xs text-[#66635F]">
              Keys A–D or 1–4
            </span>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((prev) =>
                    Math.min(questions.length - 1, prev + 1),
                  )
                }
                disabled={!selectedOptionId}
                className="btn-primary h-11 px-5 text-sm disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleSubmit(answers)}
                disabled={!allAnswered}
                className="btn-primary h-11 px-5 text-sm disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>See my match</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="text-xs text-[#66635F] text-center">
            Cultural personality storytelling for entertainment — not a religious
            determination.{" "}
            <Link href="/mythologies" className="underline hover:text-[#1D1B18]">
              Switch mythology
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
