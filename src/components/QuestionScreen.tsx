import { ArrowLeft } from "lucide-react";
import type { AnswerOption, Question } from "@/types/test";
import { ProgressBar } from "@/components/ProgressBar";

type QuestionScreenProps = {
  question: Question;
  currentIndex: number;
  total: number;
  selectedAnswerId?: string;
  onSelect: (answer: AnswerOption) => void;
  onBack: () => void;
};

export function QuestionScreen({
  question,
  currentIndex,
  total,
  selectedAnswerId,
  onSelect,
  onBack,
}: QuestionScreenProps) {
  return (
    <section className="flex min-h-dvh justify-center px-5 py-6">
      <div className="screen-shell mx-auto flex flex-col gap-7">
          <ProgressBar current={currentIndex + 1} total={total} />

          <div className="space-y-4">
            <p className="text-xs font-black tracking-[0.12em] text-blue-700">취향 질문</p>
            <h2 className="break-keep text-[2rem] font-black leading-tight tracking-normal text-slate-950">{question.title}</h2>
          </div>

          <div className="grid gap-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswerId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelect(option)}
                  className={`min-h-16 w-full rounded-lg border p-4 text-left transition active:scale-[0.99] ${
                    isSelected
                      ? "border-blue-600 bg-blue-600 text-white shadow-lg"
                      : "border-blue-100 bg-white text-slate-900 shadow-sm hover:border-blue-200 hover:bg-blue-50"
                  }`}
                >
                  <div className="flex gap-3">
                    <span className={`mt-0.5 text-sm font-black ${isSelected ? "text-white/70" : "text-blue-600"}`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <p className="text-base font-black leading-6">{option.text}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBack}
            disabled={currentIndex === 0}
            className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm transition enabled:hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowLeft size={18} />
            이전 질문
          </button>
      </div>
    </section>
  );
}
