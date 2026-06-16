import { ArrowRight, Car, Clock3, Gauge, Sparkles, Users } from "lucide-react";

type StartScreenProps = {
  onStart: () => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <section className="flex min-h-dvh justify-center px-5 py-6">
      <div className="screen-shell mx-auto flex flex-col gap-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-black text-blue-700">
            <Gauge size={18} />
            My Car Type
          </div>
          <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">8문항</div>
        </header>

        <div className="flex flex-1 flex-col justify-center gap-8">
          <div className="space-y-5 text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-blue-700 shadow-sm">
              <Sparkles size={16} />
              My Car Type 테스트
            </div>
            <h1 className="text-[2.8rem] font-black leading-[1.05] tracking-normal text-slate-950 sm:text-5xl">
              사지도 않을 차를
              <br />
              왜 그렇게 오래 보세요?
            </h1>
            <p className="mx-auto max-w-sm text-lg font-bold leading-8 text-slate-600">
              8문항으로 나의 자동차 취향과 숨은 합리화 습관을 찾아보세요.
            </p>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="primary-card w-full rounded-lg p-5 text-left transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.99]"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Car size={25} />
            </div>
            <h2 className="text-xl font-black text-slate-950">My Car Type 시작하기</h2>
            <p className="mt-2 text-sm font-bold leading-6 text-slate-500">
              매물 구경 습관, 유지비 계산, 낭만 회로까지 가볍게 들켜봅니다.
            </p>
            <div className="mt-5 flex items-center justify-between text-sm font-black text-blue-700">
              <span>약 1분 소요</span>
              <ArrowRight size={20} />
            </div>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white/72 p-4">
              <Clock3 className="mb-3 text-blue-600" size={21} />
              <p className="text-sm font-black text-slate-900">빠른 테스트</p>
              <p className="mt-1 text-xs font-bold leading-5 text-slate-500">8개만 고르면 결과 완성</p>
            </div>
            <div className="rounded-lg bg-white/72 p-4">
              <Users className="mb-3 text-blue-600" size={21} />
              <p className="text-sm font-black text-slate-900">공유 카드</p>
              <p className="mt-1 text-xs font-bold leading-5 text-slate-500">스토리에 올리기 좋게 저장</p>
            </div>
          </div>

          <p className="text-center text-sm font-bold text-slate-500">현재 1,204명이 취향을 들켰어요</p>
        </div>
      </div>
    </section>
  );
}
