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

type SavedProgress = {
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
      const restoredAnswers = saved.answerIds.map((answerId) => findAnswerById(answerId)).filter(Boolean) as AnswerOption[];

      if (saved.step === "result" && restoredAnswers.length === questions.length) {
        setAnswers(restoredAnswers);
        setCurrentIndex(questions.length - 1);
        setStep("result");
      } else if (saved.step === "question" && restoredAnswers.length > 0) {
        setAnswers(restoredAnswers);
        setCurrentIndex(Math.min(Math.max(saved.currentIndex, 0), questions.length - 1));
        setStep("question");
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
      step,
      currentIndex,
      answerIds: answers.map((answer) => answer?.id ?? ""),
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [answers, currentIndex, hasRestored, step]);

  function startTest() {
    window.localStorage.removeItem(STORAGE_KEY);
    setStep("question");
    setCurrentIndex(0);
    setAnswers([]);
  }

  function selectAnswer(answer: AnswerOption) {
    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = answer;
    setAnswers(nextAnswers);

    if (currentIndex >= questions.length - 1) {
      setStep("result");
      return;
    }

    window.setTimeout(() => {
      setCurrentIndex((index) => Math.min(index + 1, questions.length - 1));
    }, 130);
  }

  function goBack() {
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
            onSelect={selectAnswer}
            onBack={goBack}
          />
        ) : null}

        {step === "result" && calculated ? <ResultScreen calculated={calculated} onRestart={startTest} /> : null}
      </div>
    </main>
  );
}
