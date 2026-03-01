"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ThemeId } from "@/types/theme";

interface ThemeStore {
  themeId: ThemeId;
  setTheme: (id: ThemeId) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      themeId: "isekai",
      setTheme: (id) => set({ themeId: id }),
    }),
    { name: "questforge-theme" }
  )
);
