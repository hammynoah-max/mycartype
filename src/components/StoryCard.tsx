import type { ResultProfile } from "@/types/test";
import type { CSSProperties } from "react";

type StoryCardProps = {
  result: ResultProfile;
  siteUrl: string;
};

export function StoryCard({ result, siteUrl }: StoryCardProps) {
  return (
    <div
      className="relative flex h-[1920px] w-[1080px] overflow-hidden bg-[#f4f8ff] px-[88px] py-[104px] text-slate-950"
      style={
        {
          "--story-accent-soft": `${result.accent}45`,
        } as CSSProperties
      }
    >
      <div className="absolute -right-[180px] top-[80px] h-[560px] w-[560px] rounded-full blur-[80px]" style={{ backgroundColor: `${result.accent}28` }} />
      <div className="absolute -left-[220px] bottom-[120px] h-[560px] w-[560px] rounded-full bg-blue-200/40 blur-[90px]" />
      <div className="absolute inset-x-[88px] bottom-[292px] h-px bg-blue-200" />

      <div className="relative z-10 flex w-full flex-col">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[28px] font-black tracking-[0.26em] text-blue-600/60">MY CAR TYPE</p>
            <p className="mt-3 text-[42px] font-black">My Car Type</p>
          </div>
          <span className="flex h-[104px] w-[104px] items-center justify-center rounded-lg bg-white text-[48px] shadow-lg">
            {result.emoji}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center pb-[30px] pt-[60px]">
          <div className="mb-12 inline-flex w-fit rounded-lg bg-white px-8 py-4 shadow-md">
            <p className="text-[34px] font-black text-blue-700">나는</p>
          </div>
          <h2 className="max-w-[900px] break-keep text-[104px] font-black leading-[1.04] tracking-normal">
            {result.name}
          </h2>
          <p className="mt-12 max-w-[860px] text-[52px] font-black leading-[1.18]" style={{ color: result.accent }}>
            {result.storyLine}
          </p>
        </div>

        <div className="space-y-8">
          <p className="text-[34px] font-black text-rose-500">위험 신호</p>
          <div className="space-y-5">
            {result.dangerSigns.map((sign) => (
              <div key={sign} className="rounded-lg bg-white px-7 py-6 shadow-md">
                <p className="text-[36px] font-black leading-[1.28] text-slate-900">{sign}</p>
              </div>
            ))}
          </div>
          <div className="flex items-end justify-between pt-9">
            <div>
              <p className="text-[44px] font-black">너는 뭐 나오는지 해봐</p>
              <p className="mt-4 text-[28px] font-bold text-slate-500">{siteUrl}</p>
            </div>
            <div className="h-[112px] w-[112px] rounded-lg bg-white p-4 shadow-md">
              <div className="h-full w-full rounded-md bg-blue-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
