"use client";

import { useEffect, useMemo, useState } from "react";
import { QuestionScreen } from "@/components/QuestionScreen";
import { ResultScreen } from "@/components/ResultScreen";
import { StartScreen } from "@/components/StartScreen";
import { questions } from "@/data/questions";
import { calculateResult } from "@/lib/calculateResult";
import type { AnswerOption } from "@/types/test";

type Step = "start" | "question" | "result";

const STORAGE_KEY = "my-car-type-progress";
const STORAGE_VERSION = 1;

type SavedProgress = {
  version: number;
  step: Step;
  currentIndex: number;
  answerIds: string[];
};

function findAnswerById(answerId: string) {
  return questions.flatMap((question) => question.options).find((option) => option.id === answerId);
}

export default function Home() {
  const [step, setStep] = useState<Step>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<AnswerOption | undefined>>([]);
  const [hasRestored, setHasRestored] = useState(false);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [showRestoreNotice, setShowRestoreNotice] = useState(false);

  const calculated = useMemo(() => {
    const completedAnswers = answers.filter(Boolean) as AnswerOption[];
    return completedAnswers.length === questions.length ? calculateResult(completedAnswers) : null;
  }, [answers]);

  useEffect(() => {
    const rawProgress = window.localStorage.getItem(STORAGE_KEY);

    if (!rawProgress) {
      setHasRestored(true);
      return;
    }

    try {
      const saved = JSON.parse(rawProgress) as SavedProgress;

      if (saved.version !== STORAGE_VERSION) {
        window.localStorage.removeItem(STORAGE_KEY);
        setHasRestored(true);
        return;
      }

      const restoredAnswers = saved.answerIds.map((answerId) => findAnswerById(answerId)).filter(Boolean) as AnswerOption[];

      if (saved.step === "result" && restoredAnswers.length === questions.length) {
        setAnswers(restoredAnswers);
        setCurrentIndex(questions.length - 1);
        setStep("result");
        setShowRestoreNotice(true);
      } else if (saved.step === "question" && restoredAnswers.length > 0) {
        setAnswers(restoredAnswers);
        setCurrentIndex(Math.min(Math.max(saved.currentIndex, 0), questions.length - 1));
        setStep("question");
        setShowRestoreNotice(true);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHasRestored(true);
    }
  }, []);

  useEffect(() => {
    if (!hasRestored) return;

    if (step === "start") {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }

    const progress: SavedProgress = {
      version: STORAGE_VERSION,
      step,
      currentIndex,
      answerIds: answers.map((answer) => answer?.id ?? "").filter(Boolean),
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [answers, currentIndex, hasRestored, step]);

  function startTest() {
    window.localStorage.removeItem(STORAGE_KEY);
    setIsAdvancing(false);
    setShowRestoreNotice(false);
    setStep("question");
    setCurrentIndex(0);
    setAnswers([]);
  }

  function selectAnswer(answer: AnswerOption) {
    if (isAdvancing) return;

    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = answer;
    setAnswers(nextAnswers);
    setIsAdvancing(true);
    setShowRestoreNotice(false);

    window.setTimeout(() => {
      setIsAdvancing(false);

      if (currentIndex >= questions.length - 1) {
        setStep("result");
        return;
      }

      setCurrentIndex((index) => Math.min(index + 1, questions.length - 1));
    }, 220);
  }

  function goBack() {
    if (isAdvancing) return;

    setShowRestoreNotice(false);
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <div className="road-grid" />
      <div className="relative z-10">
        {step === "start" ? <StartScreen onStart={startTest} /> : null}

        {step === "question" ? (
          <QuestionScreen
            question={questions[currentIndex]}
            currentIndex={currentIndex}
            total={questions.length}
            selectedAnswerId={answers[currentIndex]?.id}
            isAdvancing={isAdvancing}
            showRestoreNotice={showRestoreNotice}
            onSelect={selectAnswer}
            onBack={goBack}
          />
        ) : null}

        {step === "result" && calculated ? (
          <ResultScreen calculated={calculated} showRestoreNotice={showRestoreNotice} onRestart={startTest} />
        ) : null}
      </div>
    </main>
  );
}
