import { ThemeId } from "./theme";

export interface OnboardingData {
  situation: string;
  goal: string;
  schedule: ScheduleType;
  theme: ThemeId;
}

export type ScheduleType = "light" | "moderate" | "intense";

export type OnboardingStep = 0 | 1 | 2 | 3;
