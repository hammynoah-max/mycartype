import { ArrowRight, Car, Clock3, Gauge, Sparkles, Users } from "lucide-react";

type StartScreenProps = {
  onStart: () => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <section className="flex min-h-dvh justify-center px-5 py-6">
      <div className="screen-shell mx-auto flex flex-col gap-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1d1d1f]">
            <Gauge size={18} />
            My Car Type
          </div>
          <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0066cc]">8문항</div>
        </header>

        <div className="flex flex-1 flex-col justify-center gap-10">
          <div className="space-y-5 text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0066cc]">
              <Sparkles size={16} />
              My Car Type 테스트
            </div>
            <h1 className="text-[2.8rem] font-semibold leading-[1.07] tracking-normal text-[#1d1d1f] sm:text-5xl">
              사지도 않을 차를
              <br />
              왜 그렇게 오래 보세요?
            </h1>
            <p className="mx-auto max-w-sm text-[17px] font-normal leading-[1.47] text-[#333333]">
              8문항으로 나의 자동차 취향과 숨은 합리화 습관을 찾아보세요.
            </p>
          </div>

          <button
            type="button"
            onClick={onStart}
            aria-label="My Car Type 자동차 취향 테스트 시작하기"
            className="primary-card w-full rounded-[18px] p-6 text-left transition active:scale-95"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#f5f5f7] text-[#0066cc]">
              <Car size={25} />
            </div>
            <h2 className="text-[21px] font-semibold leading-[1.19] text-[#1d1d1f]">My Car Type 시작하기</h2>
            <p className="mt-3 text-[17px] font-normal leading-[1.47] text-[#333333]">
              매물 구경 습관, 유지비 계산, 낭만 회로까지 가볍게 들켜봅니다.
            </p>
            <div className="mt-6 flex min-h-12 items-center justify-between rounded-full bg-[#0066cc] px-5 py-3 text-[17px] font-normal text-white">
              <span>약 1분, 바로 시작</span>
              <ArrowRight size={20} />
            </div>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[18px] border border-[#e0e0e0] bg-white p-5">
              <Clock3 className="mb-3 text-[#0066cc]" size={21} />
              <p className="text-[17px] font-semibold text-[#1d1d1f]">빠른 테스트</p>
              <p className="mt-2 text-sm font-normal leading-5 text-[#7a7a7a]">8개만 고르면 결과 완성</p>
            </div>
            <div className="rounded-[18px] border border-[#e0e0e0] bg-white p-5">
              <Users className="mb-3 text-[#0066cc]" size={21} />
              <p className="text-[17px] font-semibold text-[#1d1d1f]">스토리 카드</p>
              <p className="mt-2 text-sm font-normal leading-5 text-[#7a7a7a]">스토리에 올리기 좋게 저장</p>
            </div>
          </div>

          <p className="text-center text-xs font-normal text-[#7a7a7a]">로그인 없이, 가볍게 1분이면 끝나요.</p>
        </div>
      </div>
    </section>
  );
}
