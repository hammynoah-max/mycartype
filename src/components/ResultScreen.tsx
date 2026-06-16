"use client";

import { AlertTriangle, Clipboard, Download, MessageCircle, RotateCcw, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { StoryCard } from "@/components/StoryCard";
import { copyCurrentLink, downloadStoryCard } from "@/lib/shareImage";
import type { CalculatedResult } from "@/types/test";

type ResultScreenProps = {
  calculated: CalculatedResult;
  onRestart: () => void;
};

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="result-section space-y-2">
      <h3 className="text-sm font-black text-blue-700">{title}</h3>
      <div className="text-base font-semibold leading-7 text-slate-700">{children}</div>
    </section>
  );
}

export function ResultScreen({ calculated, onRestart }: ResultScreenProps) {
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
      await downloadStoryCard(storyRef.current, `MyCarType-${main.name}.png`);
      setToast("스토리 카드가 저장됐어요. 인스타에 바로 올려도 좋아요.");
    } catch {
      setToast("카드 저장이 막혔어요. 브라우저 다운로드 권한을 확인한 뒤 다시 눌러주세요.");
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
      <div className="screen-shell mx-auto space-y-5">
          <div className="space-y-5">
            <div className="mb-5 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-black text-blue-700 shadow-sm">
                <Sparkles size={16} />
                취향 판정 완료
              </div>
              <span className="text-5xl">{main.emoji}</span>
            </div>
            <p className="text-xs font-black tracking-[0.12em] text-slate-400">당신의 자동차 타입은</p>
            <h1 className="mt-3 break-keep text-[2.35rem] font-black leading-[1.08] tracking-normal text-slate-950">{main.name}</h1>
            <p className="mt-4 text-xl font-black leading-8" style={{ color: main.accent }}>
              {main.tagline}
            </p>
            </div>

        <div className="sticky top-3 z-20 grid grid-cols-2 gap-3 rounded-lg border border-blue-100 bg-white/90 p-3 shadow-xl backdrop-blur">
          <button
            type="button"
            onClick={handleDownload}
            disabled={isSaving}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-3 text-sm font-black text-white transition active:scale-[0.98] disabled:opacity-60"
          >
            <Download size={17} />
            {isSaving ? "저장 중" : "카드 저장"}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-3 text-sm font-black text-blue-700 transition active:scale-[0.98]"
          >
            <Clipboard size={17} />
            링크 복사
          </button>
        </div>

        <p className="-mt-2 text-center text-xs font-bold text-slate-500">
          카드는 1080x1920 스토리 비율로 저장됩니다.
        </p>

        {toast ? <p className="rounded-lg bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700">{toast}</p> : null}

        <div className="primary-card rounded-lg p-5">
          <p className="text-base font-bold leading-8 text-slate-700">{main.description}</p>
        </div>

        <div className="primary-card space-y-3 rounded-lg p-4">
          <h2 className="inline-flex items-center gap-2 text-lg font-black text-slate-950">
            <AlertTriangle size={19} className="text-rose-500" />
            위험 신호
          </h2>
          {main.dangerSigns.map((sign) => (
            <div key={sign} className="rounded-lg bg-rose-50 p-4 text-base font-black leading-7 text-slate-800">
              {sign}
            </div>
          ))}
        </div>

        <div className="primary-card rounded-lg p-5">
          <h3 className="inline-flex items-center gap-2 text-sm font-black text-blue-700">
            <MessageCircle size={17} />
            친구가 보는 당신
          </h3>
          <p className="mt-3 text-xl font-black leading-8 text-slate-950">“{main.friendView}”</p>
        </div>

        <div className="primary-card grid gap-4 rounded-lg p-5">
          <InfoBlock title="어울리는 차">{main.matchingCars}</InfoBlock>
          <InfoBlock title="추천 금지 / 주의할 차">{main.cautionCar}</InfoBlock>
          <InfoBlock title="숨은 욕망">{main.hiddenDesire}</InfoBlock>
          <InfoBlock title="숨은 부캐">
            <span className="font-black text-slate-950">{sub.name}</span>
            <span className="ml-1">{sub.emoji}</span>
          </InfoBlock>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-4 text-base font-black text-blue-700 shadow-sm transition hover:bg-blue-50 active:scale-[0.98]"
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
