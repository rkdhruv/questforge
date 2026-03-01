"use client";

import OnboardingForm from "@/components/onboarding/OnboardingForm";
import Navbar from "@/components/layout/Navbar";

export default function OnboardingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12">
        <OnboardingForm />
      </main>
    </>
  );
}
