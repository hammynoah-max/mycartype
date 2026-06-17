import { ArrowLeft, Check } from "lucide-react";
import type { AnswerOption, Question } from "@/types/test";
import { ProgressBar } from "@/components/ProgressBar";

type QuestionScreenProps = {
  question: Question;
  currentIndex: number;
  total: number;
  selectedAnswerId?: string;
  isAdvancing: boolean;
  showRestoreNotice: boolean;
  onSelect: (answer: AnswerOption) => void;
  onBack: () => void;
};

export function QuestionScreen({
  question,
  currentIndex,
  total,
  selectedAnswerId,
  isAdvancing,
  showRestoreNotice,
  onSelect,
  onBack,
}: QuestionScreenProps) {
  return (
    <section className="flex min-h-dvh justify-center px-5 py-6">
      <div className="screen-shell mx-auto flex flex-col gap-7">
        <ProgressBar current={currentIndex + 1} total={total} />

        {showRestoreNotice ? (
          <p className="rounded-full bg-white px-4 py-2 text-center text-sm font-normal text-[#0066cc]" role="status">
            이전에 고르던 질문부터 이어서 보여드려요.
          </p>
        ) : null}

        <div className="space-y-4">
          <p className="text-sm font-semibold text-[#0066cc]">취향 질문</p>
          <h2 className="break-keep text-[34px] font-semibold leading-[1.18] tracking-normal text-[#1d1d1f]">{question.title}</h2>
        </div>

        <div className="grid gap-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswerId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelect(option)}
                disabled={isAdvancing}
                aria-pressed={isSelected}
                className={`min-h-16 w-full rounded-[18px] border-2 p-5 text-left transition active:scale-95 ${
                  isSelected ? "border-[#0071e3] bg-white text-[#1d1d1f]" : "border-[#e0e0e0] bg-white text-[#1d1d1f]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-sm font-semibold text-[#0066cc]">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <p className="flex-1 text-[17px] font-normal leading-[1.47]">{option.text}</p>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                      isSelected ? "bg-[#0066cc] text-white" : "bg-[#f5f5f7] text-transparent"
                    }`}
                    aria-hidden="true"
                  >
                    <Check size={16} strokeWidth={2.6} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onBack}
          disabled={currentIndex === 0 || isAdvancing}
          className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#e0e0e0] bg-white px-5 py-2 text-sm font-normal text-[#333333] transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowLeft size={18} />
          이전 질문
        </button>
      </div>
    </section>
  );
}
