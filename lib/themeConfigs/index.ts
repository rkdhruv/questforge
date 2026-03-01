import { ThemeConfig, ThemeId } from "@/types/theme";
import { wildWestTheme } from "./wildWest";
import { isekaiTheme } from "./isekai";
import { cyberpunkTheme } from "./cyberpunk";
import { minimalTheme } from "./minimal";

export const themes: Record<ThemeId, ThemeConfig> = {
  "wild-west": wildWestTheme,
  isekai: isekaiTheme,
  cyberpunk: cyberpunkTheme,
  minimal: minimalTheme,
};

export const themeList: ThemeConfig[] = Object.values(themes);

export function getTheme(id: ThemeId): ThemeConfig {
  return themes[id];
}

export function getVocab(id: ThemeId, term: keyof ThemeConfig["vocabulary"]): string {
  return themes[id].vocabulary[term];
}
