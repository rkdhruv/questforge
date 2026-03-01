"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { QuestData } from "@/types/quest";
import { getCurrentLevel } from "@/utils/xpCalculations";
import { calculateStreak, getToday } from "@/utils/streakTracker";

interface QuestStore {
  questData: QuestData | null;
  currentXP: number;
  currentLevel: number;
  streak: number;
  lastActiveDate: string | null;
  completedTaskIds: string[];
  setQuestData: (data: QuestData) => void;
  completeTask: (taskId: string, xpReward: number) => void;
  resetQuest: () => void;
}

export const useQuestStore = create<QuestStore>()(
  persist(
    (set, get) => ({
      questData: null,
      currentXP: 0,
      currentLevel: 1,
      streak: 0,
      lastActiveDate: null,
      completedTaskIds: [],

      setQuestData: (data) =>
        set({
          questData: data,
          currentXP: 0,
          currentLevel: 1,
          streak: 0,
          lastActiveDate: null,
          completedTaskIds: [],
        }),

      completeTask: (taskId, xpReward) => {
        const state = get();
        if (state.completedTaskIds.includes(taskId)) return;

        const newXP = state.currentXP + xpReward;
        const newLevel = getCurrentLevel(newXP);
        const newStreak = calculateStreak(state.lastActiveDate, state.streak);

        // Check weekly quest completion
        let updatedQuest = state.questData;
        if (updatedQuest) {
          updatedQuest = {
            ...updatedQuest,
            weeklyQuests: updatedQuest.weeklyQuests.map((wq) => {
              const updatedTasks = wq.dailyTasks.map((t) =>
                t.id === taskId ? { ...t, completed: true } : t
              );
              const allDone = updatedTasks.every((t) => t.completed || state.completedTaskIds.includes(t.id) || t.id === taskId);
              return { ...wq, dailyTasks: updatedTasks, completed: allDone };
            }),
          };
        }

        set({
          currentXP: newXP,
          currentLevel: newLevel,
          streak: newStreak,
          lastActiveDate: getToday(),
          completedTaskIds: [...state.completedTaskIds, taskId],
          questData: updatedQuest,
        });
      },

      resetQuest: () =>
        set({
          questData: null,
          currentXP: 0,
          currentLevel: 1,
          streak: 0,
          lastActiveDate: null,
          completedTaskIds: [],
        }),
    }),
    { name: "questforge-quest" }
  )
);
