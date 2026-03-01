"use client";

import { useQuestStore } from "@/stores/useQuestStore";
import ThemedText from "@/components/layout/ThemedText";

export default function StreakCounter() {
  const { streak } = useQuestStore();

  return (
    <div className="flex items-center gap-2 bg-warning/15 border border-warning/30 rounded-xl px-4 py-2">
      <span className="text-2xl font-bold text-warning">{streak}</span>
      <span className="text-sm text-text-secondary">
        <ThemedText term="streak" />
      </span>
    </div>
  );
}
