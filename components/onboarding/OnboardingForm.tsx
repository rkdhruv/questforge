"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { useQuestStore } from "@/stores/useQuestStore";
import Button from "@/components/ui/Button";
import StepSituation from "./StepSituation";
import StepGoal from "./StepGoal";
import StepSchedule from "./StepSchedule";
import StepTheme from "./StepTheme";
import { OnboardingStep } from "@/types/onboarding";

const steps = [
  { component: StepSituation, validate: (d: { situation: string }) => d.situation.trim().length > 10 },
  { component: StepGoal, validate: (d: { goal: string }) => d.goal.trim().length > 10 },
  { component: StepSchedule, validate: () => true },
  { component: StepTheme, validate: () => true },
];

export default function OnboardingForm() {
  const router = useRouter();
  const { step, data, setStep } = useOnboardingStore();
  const setQuestData = useQuestStore((s) => s.setQuestData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const currentStep = steps[step];
  const StepComponent = currentStep.component;
  const canProceed = currentStep.validate(data);

  const handleNext = () => {
    if (step < 3) {
      setStep((step + 1) as OnboardingStep);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((step - 1) as OnboardingStep);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/generate-quest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to generate quest");

      const questData = await res.json();
      setQuestData(questData);
      router.push("/dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress indicator */}
      <div className="flex gap-2 mb-8">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-primary" : "bg-border"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <StepComponent />
        </motion.div>
      </AnimatePresence>

      {error && <p className="text-danger text-sm mt-4">{error}</p>}

      <div className="flex justify-between mt-8">
        <Button variant="ghost" onClick={handleBack} disabled={step === 0}>
          Back
        </Button>
        {step < 3 ? (
          <Button onClick={handleNext} disabled={!canProceed}>
            Next
          </Button>
        ) : (
          <Button onClick={handleSubmit} isLoading={isSubmitting} disabled={!canProceed}>
            Generate Quest
          </Button>
        )}
      </div>
    </div>
  );
}
