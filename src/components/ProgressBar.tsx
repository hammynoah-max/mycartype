type ProgressBarProps = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = Math.max(0, Math.min(100, (current / total) * 100));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-[#7a7a7a]">
        <span className="font-semibold text-[#0066cc]">질문 {current}</span>
        <span className="font-normal" aria-label={`전체 ${total}개 질문 중 ${current}번째 질문`}>
          {current} / {total}
        </span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-[#d2d2d7]"
        role="progressbar"
        aria-label="테스트 진행률"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <div
          className="h-full rounded-full bg-[#0066cc] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
