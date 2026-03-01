"use client";

import { useQuestStore } from "@/stores/useQuestStore";
import { levelProgress } from "@/utils/xpCalculations";
import ProgressBar from "@/components/ui/ProgressBar";
import ThemedText from "@/components/layout/ThemedText";

export default function XPBar() {
  const { currentXP } = useQuestStore();
  const progress = levelProgress(currentXP);

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-text-secondary">
          <ThemedText term="xp" />: {progress.current} / {progress.needed}
        </span>
        <span className="text-text-muted">Total: {currentXP}</span>
      </div>
      <ProgressBar value={progress.percentage} />
    </div>
  );
}
