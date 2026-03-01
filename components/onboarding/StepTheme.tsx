"use client";

import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { themeList } from "@/lib/themeConfigs";
import { ThemeId } from "@/types/theme";

export default function StepTheme() {
  const { data, setTheme: setOnboardingTheme } = useOnboardingStore();
  const setAppTheme = useThemeStore((s) => s.setTheme);

  const handleSelect = (id: ThemeId) => {
    setOnboardingTheme(id);
    setAppTheme(id); // Live preview
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-text-primary">Pick your vibe</h2>
      <p className="text-text-secondary">
        Choose a theme that makes your journey feel right.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {themeList.map((theme) => (
          <button
            key={theme.id}
            onClick={() => handleSelect(theme.id)}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
              data.theme === theme.id
                ? "border-primary bg-primary/10"
                : "border-border bg-surface hover:bg-surface-hover"
            }`}
          >
            <div className="text-2xl mb-2">{theme.emoji}</div>
            <div className="font-semibold text-text-primary">{theme.name}</div>
            <div className="text-xs text-text-muted mt-1">{theme.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
