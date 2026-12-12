"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import type { QuizQuestion, TestCategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CulturalMotif, type MotifVariant } from "@/components/ui/CulturalMotif";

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
  categorySubtitle,
  culturalNote,
  accentHex,
  motifKey,
  questions,
  referredBy,
}: QuizEngineClientProps) {
  const router = useRouter();
  const storageKey = `divine-archetype-quiz-v1:${category}`;

  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  // Restore unfinished session for this category cleanly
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
          setStarted(true);
        }
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [storageKey, questions.length]);

  useEffect(() => {
    if (!started) return;
    try {
      window.sessionStorage.setItem(
        storageKey,
        JSON.stringify({ answers, currentIndex }),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [answers, currentIndex, started, storageKey]);

  // Log anonymous referral start once if user arrived from a friend's result
  useEffect(() => {
    if (!started || !referredBy) return;
    fetch("/api/referrals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        referrerSlug: referredBy,
        category,
        eventType: "started",
      }),
    }).catch(() => {});
  }, [started, referredBy, category]);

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
            data.error ?? "We could not complete your reading. Please try again.",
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
            : "Something went wrong while computing your archetype.",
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
        }, 210);
      } else if (Object.keys(updated).length === questions.length) {
        advanceTimerRef.current = window.setTimeout(() => {
          void handleSubmit(updated);
        }, 260);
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

  // Keyboard shortcuts (1-4 or A-D) for snappy desktop navigation — no animation delay
  useEffect(() => {
    if (!started || submitting || !currentQuestion) return;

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
    started,
    submitting,
    currentQuestion,
    currentIndex,
    questions.length,
    answers,
    handleSelectOption,
  ]);

  // Submitting / Ceremonial Scoring Screen
  if (submitting) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] flex items-center justify-center bg-[#0A0908] px-5 py-16">
        <div className="max-w-lg text-center space-y-6 animate-reveal-plate">
          <div
            className="mx-auto flex h-14 w-14 items-center justify-center border"
            style={{ borderColor: accentHex, color: accentHex }}
          >
            <Sparkles className="h-6 w-6 animate-ceremony-line" />
          </div>
          <div className="space-y-2">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A89B87]">
              Evaluating 12 Personality Dimensions
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-[#F4EFE6]">
              Mapping your signature across {categoryName}
            </h1>
          </div>
          <div className="mx-auto max-w-xs" style={{ color: accentHex }}>
            <CulturalMotif variant={motifKey} className="w-full h-5" />
          </div>
          <p className="text-sm text-[#A59A89]">
            Comparing your full answer pattern, computing secondary matches, and
            preparing your unique shareable archive link.
          </p>
        </div>
      </div>
    );
  }

  // Brief Intro Screen before Q1
  if (!started) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] flex items-center bg-[#0A0908] surface-grain py-14 px-5 sm:px-8">
        <div className="relative z-10 mx-auto w-full max-w-3xl border border-[#2B251E] bg-[#12100E] p-7 sm:p-12 space-y-7">
          {referredBy && (
            <div className="border border-[#C69C4E]/40 bg-[#C69C4E]/10 px-4 py-3 text-xs leading-relaxed text-[#E7D4AE]">
              Invited from a friend’s archetype reading ({referredBy}). Your
              responses create your own independent result and unique link—your
              friend’s reading will never be altered.
            </div>
          )}

          <div className="space-y-3">
            <p
              className="text-xs font-medium tracking-[0.14em] uppercase"
              style={{ color: accentHex }}
            >
              {categorySubtitle}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F4EFE6] leading-tight">
              {categoryName} Personality Reading
            </h1>
          </div>

          <div style={{ color: accentHex }}>
            <CulturalMotif variant={motifKey} className="w-full h-5" />
          </div>

          <p className="text-base leading-relaxed text-[#C7BCAE]">
            You will face{" "}
            <strong className="font-medium text-[#F4EFE6]">
              {questions.length} scenario-based choices
            </strong>{" "}
            assessing twelve dimensions of temperament, leadership, foresight,
            craft, and conviction. Answer honestly according to what you
            actually do—not what sounds impressive.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-y border-[#26201A] py-5 text-sm">
            <div>
              <p className="font-display text-xl text-[#DDB66A]">
                {questions.length} Scenarios
              </p>
              <p className="text-xs text-[#9E9281] mt-0.5">
                Takes roughly 3–5 minutes
              </p>
            </div>
            <div>
              <p className="font-display text-xl text-[#DDB66A]">No Account</p>
              <p className="text-xs text-[#9E9281] mt-0.5">
                Zero personal identifiers collected
              </p>
            </div>
            <div>
              <p className="font-display text-xl text-[#DDB66A]">
                Shareable Card
              </p>
              <p className="text-xs text-[#9E9281] mt-0.5">
                Unique link + WhatsApp Status image
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#8E8374]">
            {culturalNote} This is a reflective personality and cultural
            storytelling experience, not a religious consultation.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center pt-1">
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="btn-tactile inline-flex items-center justify-center gap-2.5 bg-[#C69C4E] px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A0908] hover:bg-[#DDB66A] cursor-pointer"
            >
              Begin Reading
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/mythologies"
              className="btn-tactile inline-flex items-center justify-center border border-[#352E26] px-6 py-4 text-xs font-medium tracking-[0.12em] uppercase text-[#D8CEBE] hover:border-[#C69C4E]"
            >
              Switch Mythology
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const chosenOptionId = answers[currentQuestion.id];

  return (
    <div className="min-h-[calc(100dvh-4rem)] flex flex-col justify-between bg-[#0A0908] px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto w-full max-w-3xl space-y-8">
        {/* Top bar: Category + Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="font-medium text-[#C69C4E]">{categoryName}</span>
            <div className="flex items-center gap-4 text-[#A59A89]">
              <span>
                Scenario {currentIndex + 1} of {questions.length}
              </span>
              <button
                type="button"
                onClick={handleReset}
                title="Restart this reading"
                className="inline-flex items-center gap-1 text-[#8D8273] hover:text-[#F4EFE6] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Crisp progress hairline */}
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Assessment progress"
            className="h-1 w-full bg-[#221D18] overflow-hidden"
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: accentHex,
              }}
            />
          </div>
        </div>

        {/* Question Plate */}
        <div
          key={currentQuestion.id}
          className="space-y-7 animate-reveal-plate"
        >
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#A89B87]">
              {currentQuestion.scenarioContext}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-medium leading-[1.2] text-[#F4EFE6]">
              {currentQuestion.prompt}
            </h1>
          </div>

          {/* 4 Scenario Answer Cards */}
          <div className="grid grid-cols-1 gap-3.5">
            {currentQuestion.options.map((option) => {
              const selected = chosenOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectOption(option.id)}
                  aria-pressed={selected}
                  className={cn(
                    "btn-tactile group flex w-full items-start gap-4 border p-5 text-left cursor-pointer",
                    selected
                      ? "border-[#C69C4E] bg-[#1E1913] text-[#F4EFE6]"
                      : "border-[#2B251E] bg-[#13110F] text-[#D4CBB9] hover:border-[#5C4E3C] hover:bg-[#191612]",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center border text-xs font-semibold transition-colors mt-0.5",
                      selected
                        ? "border-[#C69C4E] bg-[#C69C4E] text-[#0A0908]"
                        : "border-[#3B3329] text-[#A89B87] group-hover:border-[#C69C4E]/60 group-hover:text-[#DDB66A]",
                    )}
                  >
                    {option.label}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed">
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="border border-[#8C2D2D] bg-[#8C2D2D]/15 px-4 py-3 text-sm text-[#F2C6C6]"
          >
            {error}
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="mx-auto mt-10 flex w-full max-w-3xl items-center justify-between border-t border-[#241F1A] pt-6 safe-bottom">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="btn-tactile inline-flex items-center gap-2 border border-[#302922] px-4 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#C9C0B1] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#C69C4E] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Previous
        </button>

        <p className="hidden sm:block text-xs text-[#7D7366]">
          Keys A–D or 1–4 select an option
        </p>

        {currentIndex < questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => prev + 1)}
            disabled={!chosenOptionId}
            className="btn-tactile inline-flex items-center gap-2 border border-[#C69C4E] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#DDB66A] disabled:opacity-35 disabled:cursor-not-allowed hover:bg-[#C69C4E] hover:text-[#0A0908] cursor-pointer"
          >
            Next
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void handleSubmit(answers)}
            disabled={!allAnswered}
            className="btn-tactile inline-flex items-center gap-2 bg-[#C69C4E] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#0A0908] disabled:opacity-35 disabled:cursor-not-allowed hover:bg-[#DDB66A] cursor-pointer"
          >
            Reveal Archetype
            <Sparkles className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
