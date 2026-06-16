export type ResultId =
  | "listing-hunter"
  | "manual-patient"
  | "depreciated-import"
  | "corner-lover"
  | "k-performance"
  | "quiet-calculator"
  | "tuning-dreamer"
  | "muscle-romantic"
  | "suv-believer"
  | "ev-early-adopter"
  | "old-car-storyteller"
  | "car-photo-lover";

export type ScoreMap = Partial<Record<ResultId, number>>;

export type AnswerOption = {
  id: string;
  text: string;
  scores: ScoreMap;
};

export type Question = {
  id: string;
  title: string;
  options: AnswerOption[];
};

export type ResultProfile = {
  id: ResultId;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  dangerSigns: string[];
  friendView: string;
  matchingCars: string;
  cautionCar: string;
  hiddenDesire: string;
  storyLine: string;
  visualTone: string;
  accent: string;
};

export type CalculatedResult = {
  main: ResultProfile;
  sub: ResultProfile;
  ranking: Array<{ id: ResultId; score: number }>;
};
