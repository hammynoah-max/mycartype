"use client";

import { AlertTriangle, ChevronDown, Clipboard, Download, MessageCircle, RotateCcw, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { StoryCard } from "@/components/StoryCard";
import { copyCurrentLink, createSafeFileName, downloadStoryCard } from "@/lib/shareImage";
import type { CalculatedResult } from "@/types/test";

type ResultScreenProps = {
  calculated: CalculatedResult;
  showRestoreNotice: boolean;
  onRestart: () => void;
};

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="result-section space-y-2">
      <h3 className="text-sm font-semibold text-[#0066cc]">{title}</h3>
      <div className="text-[17px] font-normal leading-[1.47] text-[#333333]">{children}</div>
    </section>
  );
}

export function ResultScreen({ calculated, showRestoreNotice, onRestart }: ResultScreenProps) {
  const { main, sub } = calculated;
  const storyRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState("");

  const siteUrl = typeof window === "undefined" ? "mycartype" : window.location.origin;

  async function handleDownload() {
    if (!storyRef.current) return;
    setIsSaving(true);
    setToast("");

    try {
      await downloadStoryCard(storyRef.current, createSafeFileName(main.name));
      setToast("스토리 카드가 저장됐어요. 다운로드 폴더에서 확인해 보세요.");
    } catch {
      try {
        await copyCurrentLink();
        setToast("카드 저장이 막혀 테스트 링크를 대신 복사했어요. 다른 브라우저에서 다시 저장할 수도 있어요.");
      } catch {
        setToast("카드 저장이 막혔어요. 주소창 링크를 직접 복사하거나 다른 브라우저에서 다시 시도해 주세요.");
      }
    } finally {
      setIsSaving(false);
    }
  }

  async function handleCopy() {
    try {
      await copyCurrentLink();
      setToast("테스트 링크를 복사했어요. 친구에게 보내서 결과를 비교해 보세요.");
    } catch {
      setToast("복사에 실패했어요. 주소창 링크를 직접 복사해 주세요.");
    }
  }

  return (
    <section className="flex min-h-dvh justify-center px-5 py-6">
      <div className="screen-shell mx-auto space-y-5 pb-[calc(7.5rem+env(safe-area-inset-bottom))]">
        <div className="space-y-5">
          {showRestoreNotice ? (
            <p className="rounded-full bg-white px-4 py-2 text-center text-sm font-normal text-[#0066cc]" role="status">
              저장된 결과를 이어서 보여드려요.
            </p>
          ) : null}

          <div className="mb-5 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0066cc]">
              <Sparkles size={16} />
              취향 판정 완료
            </div>
            <span className="text-5xl">{main.emoji}</span>
          </div>
          <p className="text-sm font-normal text-[#7a7a7a]">당신의 자동차 타입은</p>
          <h1 className="mt-3 break-keep text-[40px] font-semibold leading-[1.1] tracking-normal text-[#1d1d1f]">{main.name}</h1>
          <p className="mt-4 text-[21px] font-semibold leading-[1.24]" style={{ color: main.accent }}>
            {main.tagline}
          </p>
        </div>

        <div className="sticky bottom-4 z-20 rounded-[26px] border border-[#e0e0e0] bg-white/95 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownload}
              disabled={isSaving}
              aria-busy={isSaving}
              aria-label={`${main.name} 결과 스토리 카드 저장하기`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0066cc] px-4 py-3 text-sm font-normal text-white transition active:scale-95 disabled:opacity-60"
            >
              <Download size={17} />
              {isSaving ? "저장 중" : "카드 저장"}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="My Car Type 테스트 링크 복사하기"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#f5f5f7] px-4 py-3 text-sm font-normal text-[#0066cc] transition active:scale-95"
            >
              <Clipboard size={17} />
              링크 복사
            </button>
          </div>
          <p className="mt-2 text-center text-xs font-normal text-[#7a7a7a]">1080x1920 스토리 카드</p>
        </div>

        {toast ? (
          <p className="rounded-[18px] bg-white px-5 py-4 text-sm font-normal text-[#0066cc]" role="status" aria-live="polite">
            {toast}
          </p>
        ) : null}

        <div className="primary-card rounded-[18px] p-6">
          <p className="text-[17px] font-normal leading-[1.47] text-[#333333]">{main.description}</p>
        </div>

        <div className="primary-card space-y-3 rounded-[18px] p-6">
          <h2 className="inline-flex items-center gap-2 text-[21px] font-semibold text-[#1d1d1f]">
            <AlertTriangle size={19} className="text-[#0066cc]" />
            위험 신호
          </h2>
          {main.dangerSigns.map((sign) => (
            <div key={sign} className="rounded-[18px] bg-[#f5f5f7] p-4 text-[17px] font-normal leading-[1.47] text-[#1d1d1f]">
              {sign}
            </div>
          ))}
        </div>

        <div className="primary-card rounded-[18px] p-6">
          <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066cc]">
            <MessageCircle size={17} />
            친구가 보는 당신
          </h3>
          <p className="mt-3 text-[21px] font-semibold leading-[1.24] text-[#1d1d1f]">“{main.friendView}”</p>
        </div>

        <details className="details-card primary-card rounded-[18px] p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span>
              <span className="block text-[17px] font-semibold leading-[1.24] text-[#0066cc]">내 취향 자세히 보기</span>
              <span className="mt-1 block text-sm font-normal leading-5 text-[#7a7a7a]">추천 차종, 주의할 차, 숨은 부캐</span>
            </span>
            <span className="details-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition">
              <ChevronDown size={18} />
            </span>
          </summary>
          <div className="mt-5 grid gap-4">
            <InfoBlock title="어울리는 차">{main.matchingCars}</InfoBlock>
            <InfoBlock title="추천 금지 / 주의할 차">{main.cautionCar}</InfoBlock>
            <InfoBlock title="숨은 욕망">{main.hiddenDesire}</InfoBlock>
            <InfoBlock title="숨은 부캐">
              <span className="font-semibold text-[#1d1d1f]">{sub.name}</span>
              <span className="ml-1">{sub.emoji}</span>
            </InfoBlock>
          </div>
        </details>

        <button
          type="button"
          onClick={onRestart}
          aria-label="My Car Type 테스트 처음부터 다시 하기"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0066cc] bg-white px-5 py-3 text-[17px] font-normal text-[#0066cc] transition active:scale-95"
        >
          <RotateCcw size={18} />
          다시 들키기
        </button>
      </div>

      <div className="pointer-events-none fixed -left-[9999px] top-0">
        <div ref={storyRef}>
          <StoryCard result={main} siteUrl={siteUrl} />
        </div>
      </div>
    </section>
  );
}
