export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
  isComplete: boolean;
}

export interface FeatureHighlight {
  id: string;
  code: string;
  title: string;
  description: string;
}
