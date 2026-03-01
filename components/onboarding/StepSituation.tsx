"use client";

import { useOnboardingStore } from "@/stores/useOnboardingStore";

export default function StepSituation() {
  const { data, setSituation } = useOnboardingStore();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-text-primary">Tell us about yourself</h2>
      <p className="text-text-secondary">
        What&apos;s your current situation? This helps us craft the perfect quest for you.
      </p>
      <textarea
        value={data.situation}
        onChange={(e) => setSituation(e.target.value)}
        placeholder="e.g., I'm a college student struggling to stay consistent with my fitness routine and study habits..."
        className="w-full h-32 px-4 py-3 bg-surface border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
      />
    </div>
  );
}
