"use client";

import { useOnboardingStore } from "@/stores/useOnboardingStore";

export default function StepGoal() {
  const { data, setGoal } = useOnboardingStore();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-text-primary">What&apos;s your goal?</h2>
      <p className="text-text-secondary">
        What do you want to achieve? Be as specific as you can.
      </p>
      <textarea
        value={data.goal}
        onChange={(e) => setGoal(e.target.value)}
        placeholder="e.g., I want to build a consistent workout habit, improve my grades, and develop better sleep hygiene..."
        className="w-full h-32 px-4 py-3 bg-surface border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
      />
    </div>
  );
}
