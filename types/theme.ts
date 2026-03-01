export type ThemeId = "wild-west" | "isekai" | "cyberpunk" | "minimal";

export interface ThemeVocabulary {
  xp: string;
  level: string;
  quest: string;
  dailyTask: string;
  weeklyQuest: string;
  bossQuest: string;
  streak: string;
  hero: string;
  complete: string;
  dashboard: string;
}

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceHover: string;
  primary: string;
  primaryHover: string;
  secondary: string;
  accent: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  success: string;
  warning: string;
  danger: string;
  xpBar: string;
  xpBarTrack: string;
}

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  description: string;
  emoji: string;
  vocabulary: ThemeVocabulary;
  colors: ThemeColors;
}
