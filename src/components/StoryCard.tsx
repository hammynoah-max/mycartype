import type { ResultProfile } from "@/types/test";

type StoryCardProps = {
  result: ResultProfile;
  siteUrl: string;
};

export function StoryCard({ result, siteUrl }: StoryCardProps) {
  const titleClassName =
    result.name.length >= 18
      ? "text-[82px] leading-[1.1]"
      : result.name.length >= 14
        ? "text-[94px] leading-[1.06]"
        : "text-[104px] leading-[1.04]";
  const storyLineClassName = result.storyLine.length >= 24 ? "text-[44px] leading-[1.22]" : "text-[52px] leading-[1.18]";

  return (
    <div
      className="relative flex h-[1920px] w-[1080px] overflow-hidden bg-[#f5f5f7] px-[88px] py-[104px] text-[#1d1d1f]"
    >
      <div className="absolute inset-x-[88px] bottom-[292px] h-px bg-[#e0e0e0]" />

      <div className="relative z-10 flex w-full flex-col">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[28px] font-semibold text-[#0066cc]">MY CAR TYPE</p>
            <p className="mt-3 text-[42px] font-semibold">My Car Type</p>
          </div>
          <span className="flex h-[104px] w-[104px] items-center justify-center rounded-[18px] bg-white text-[48px]">
            {result.emoji}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center pb-[30px] pt-[60px]">
          <div className="mb-12 inline-flex w-fit rounded-full bg-[#0066cc] px-8 py-4">
            <p className="text-[34px] font-normal text-white">나는</p>
          </div>
          <h2 className={`max-w-[900px] break-keep font-semibold tracking-normal ${titleClassName}`}>
            {result.name}
          </h2>
          <p className={`mt-12 max-w-[860px] font-semibold ${storyLineClassName}`} style={{ color: result.accent }}>
            {result.storyLine}
          </p>
        </div>

        <div className="space-y-8">
          <p className="text-[34px] font-semibold text-[#0066cc]">위험 신호</p>
          <div className="space-y-5">
            {result.dangerSigns.map((sign) => (
              <div key={sign} className="rounded-[18px] bg-white px-7 py-6">
                <p className="text-[36px] font-semibold leading-[1.28] text-[#1d1d1f]">{sign}</p>
              </div>
            ))}
          </div>
          <div className="flex items-end justify-between gap-8 pt-9">
            <div>
              <p className="text-[44px] font-semibold">너는 뭐 나오는지 해봐</p>
              <p className="mt-4 max-w-[620px] truncate text-[28px] font-normal text-[#7a7a7a]">{siteUrl}</p>
            </div>
            <div className="rounded-full bg-[#0066cc] px-8 py-4">
              <p className="whitespace-nowrap text-[28px] font-normal text-white">My Car Type</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
