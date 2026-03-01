"use client";

import { create } from "zustand";
import { OnboardingData, OnboardingStep, ScheduleType } from "@/types/onboarding";
import { ThemeId } from "@/types/theme";

interface OnboardingStore {
  step: OnboardingStep;
  data: OnboardingData;
  setStep: (step: OnboardingStep) => void;
  setSituation: (situation: string) => void;
  setGoal: (goal: string) => void;
  setSchedule: (schedule: ScheduleType) => void;
  setTheme: (theme: ThemeId) => void;
  reset: () => void;
}

const initialData: OnboardingData = {
  situation: "",
  goal: "",
  schedule: "moderate",
  theme: "isekai",
};

export const useOnboardingStore = create<OnboardingStore>()((set) => ({
  step: 0,
  data: { ...initialData },
  setStep: (step) => set({ step }),
  setSituation: (situation) => set((s) => ({ data: { ...s.data, situation } })),
  setGoal: (goal) => set((s) => ({ data: { ...s.data, goal } })),
  setSchedule: (schedule) => set((s) => ({ data: { ...s.data, schedule } })),
  setTheme: (theme) => set((s) => ({ data: { ...s.data, theme } })),
  reset: () => set({ step: 0, data: { ...initialData } }),
}));
