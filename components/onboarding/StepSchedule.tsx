"use client";

import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { ScheduleType } from "@/types/onboarding";

const scheduleOptions: { value: ScheduleType; label: string; description: string }[] = [
  { value: "light", label: "Light", description: "2-3 tasks per day, perfect for beginners" },
  { value: "moderate", label: "Moderate", description: "4-5 tasks per day, balanced challenge" },
  { value: "intense", label: "Intense", description: "6-7 tasks per day, for the committed" },
];

export default function StepSchedule() {
  const { data, setSchedule } = useOnboardingStore();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-text-primary">Choose your pace</h2>
      <p className="text-text-secondary">
        How much are you ready to commit each day?
      </p>
      <div className="space-y-3">
        {scheduleOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setSchedule(opt.value)}
            className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer ${
              data.schedule === opt.value
                ? "border-primary bg-primary/10 text-text-primary"
                : "border-border bg-surface text-text-secondary hover:bg-surface-hover"
            }`}
          >
            <div className="font-semibold">{opt.label}</div>
            <div className="text-sm text-text-muted mt-1">{opt.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
