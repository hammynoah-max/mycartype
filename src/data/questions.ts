import type { Question } from "@/types/test";

export const questions: Question[] = [
  {
    id: "q1",
    title: "새벽에 갑자기 중고차 앱을 켰다. 나는?",
    options: [
      {
        id: "q1-a",
        text: "그냥 구경만 한다고 했지만 필터까지 걸었다",
        scores: { "listing-hunter": 3, "depreciated-import": 1 },
      },
      {
        id: "q1-b",
        text: "수동/터보/후륜부터 검색한다",
        scores: { "manual-patient": 2, "corner-lover": 2, "k-performance": 1 },
      },
      {
        id: "q1-c",
        text: "보험료랑 유지비 검색하고 정신 차린다",
        scores: { "quiet-calculator": 3, "suv-believer": 1 },
      },
      {
        id: "q1-d",
        text: "“이건 매물이 아니라 운명인데?”라고 생각한다",
        scores: { "old-car-storyteller": 2, "muscle-romantic": 2, "tuning-dreamer": 1 },
      },
    ],
  },
  {
    id: "q2",
    title: "차를 고를 때 제일 먼저 마음이 흔들리는 순간은?",
    options: [
      {
        id: "q2-a",
        text: "실내 사진이 고급스럽게 나왔을 때",
        scores: { "depreciated-import": 3, "car-photo-lover": 1 },
      },
      {
        id: "q2-b",
        text: "배기음이나 주행 영상이 미쳤을 때",
        scores: { "muscle-romantic": 3, "k-performance": 1 },
      },
      {
        id: "q2-c",
        text: "가격, 연비, 보험료가 생각보다 괜찮을 때",
        scores: { "quiet-calculator": 3, "suv-believer": 1 },
      },
      {
        id: "q2-d",
        text: "남들이 잘 모르는 희귀한 차일 때",
        scores: { "old-car-storyteller": 2, "listing-hunter": 2 },
      },
    ],
  },
  {
    id: "q3",
    title: "친구가 “그 차 왜 사?”라고 물었다. 내 반응은?",
    options: [
      {
        id: "q3-a",
        text: "“감성이 있잖아”라고 말한다",
        scores: { "depreciated-import": 2, "old-car-storyteller": 2 },
      },
      {
        id: "q3-b",
        text: "“타보면 알아”라고 말한다",
        scores: { "manual-patient": 2, "corner-lover": 2 },
      },
      {
        id: "q3-c",
        text: "“계산해보면 나쁘지 않아”라고 말한다",
        scores: { "quiet-calculator": 3, "k-performance": 1 },
      },
      {
        id: "q3-d",
        text: "“그래서 더 좋은 건데?”라고 말한다",
        scores: { "tuning-dreamer": 2, "muscle-romantic": 2 },
      },
    ],
  },
  {
    id: "q4",
    title: "주말에 차가 생기면 가장 먼저 할 일은?",
    options: [
      {
        id: "q4-a",
        text: "분위기 좋은 곳까지 드라이브",
        scores: { "depreciated-import": 1, "suv-believer": 2 },
      },
      {
        id: "q4-b",
        text: "코너 많은 길 찾아보기",
        scores: { "corner-lover": 3, "manual-patient": 1 },
      },
      {
        id: "q4-c",
        text: "세차하고 실내 정리",
        scores: { "car-photo-lover": 3, "quiet-calculator": 1 },
      },
      {
        id: "q4-d",
        text: "사진 찍고 스토리에 올리기",
        scores: { "car-photo-lover": 3, "tuning-dreamer": 1 },
      },
    ],
  },
  {
    id: "q5",
    title: "가장 못 참는 차는?",
    options: [
      {
        id: "q5-a",
        text: "실내가 너무 싼 티 나는 차",
        scores: { "depreciated-import": 2, "car-photo-lover": 1 },
      },
      {
        id: "q5-b",
        text: "밟아도 아무 반응 없는 차",
        scores: { "k-performance": 2, "corner-lover": 2 },
      },
      {
        id: "q5-c",
        text: "유지비 폭탄이 예상되는 차",
        scores: { "quiet-calculator": 3, "ev-early-adopter": 1 },
      },
      {
        id: "q5-d",
        text: "너무 흔해서 아무 감흥 없는 차",
        scores: { "old-car-storyteller": 2, "tuning-dreamer": 2 },
      },
    ],
  },
  {
    id: "q6",
    title: "차에 돈을 쓴다면 제일 먼저 어디에 쓸까?",
    options: [
      {
        id: "q6-a",
        text: "실내, 오디오, 분위기",
        scores: { "depreciated-import": 2, "car-photo-lover": 1 },
      },
      {
        id: "q6-b",
        text: "타이어, 브레이크, 서스펜션",
        scores: { "corner-lover": 3, "k-performance": 1 },
      },
      {
        id: "q6-c",
        text: "정비, 소모품, 보험",
        scores: { "quiet-calculator": 3, "suv-believer": 1 },
      },
      {
        id: "q6-d",
        text: "휠, 자세, 외관 디테일",
        scores: { "tuning-dreamer": 3, "car-photo-lover": 1 },
      },
    ],
  },
  {
    id: "q7",
    title: "자동차 영상 중 제일 오래 보는 건?",
    options: [
      {
        id: "q7-a",
        text: "감성 리뷰, 실내 리뷰",
        scores: { "depreciated-import": 2, "car-photo-lover": 1 },
      },
      {
        id: "q7-b",
        text: "서킷, 와인딩, 배기음 영상",
        scores: { "corner-lover": 2, "muscle-romantic": 2 },
      },
      {
        id: "q7-c",
        text: "유지비, 고질병, 중고차 구매 가이드",
        scores: { "quiet-calculator": 2, "listing-hunter": 2 },
      },
      {
        id: "q7-d",
        text: "희귀 매물, 튜닝카, 올드카 영상",
        scores: { "old-car-storyteller": 2, "tuning-dreamer": 2 },
      },
    ],
  },
  {
    id: "q8",
    title: "내 차에 붙이고 싶은 별명은?",
    options: [
      {
        id: "q8-a",
        text: "조용한 분위기 담당",
        scores: { "depreciated-import": 1, "ev-early-adopter": 2 },
      },
      {
        id: "q8-b",
        text: "작지만 매운 녀석",
        scores: { "k-performance": 2, "manual-patient": 2 },
      },
      {
        id: "q8-c",
        text: "오래 타도 든든한 녀석",
        scores: { "suv-believer": 2, "quiet-calculator": 2 },
      },
      {
        id: "q8-d",
        text: "이해받지 못한 명차",
        scores: { "old-car-storyteller": 2, "listing-hunter": 1, "muscle-romantic": 1 },
      },
    ],
  },
];
