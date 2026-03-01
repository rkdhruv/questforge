"use client";

import { useThemeStore } from "@/stores/useThemeStore";
import { getVocab } from "@/lib/themeConfigs";
import { ThemeVocabulary } from "@/types/theme";

interface ThemedTextProps {
  term: keyof ThemeVocabulary;
  className?: string;
}

export default function ThemedText({ term, className }: ThemedTextProps) {
  const themeId = useThemeStore((s) => s.themeId);
  return <span className={className}>{getVocab(themeId, term)}</span>;
}
