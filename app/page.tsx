"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useQuestStore } from "@/stores/useQuestStore";
import Button from "@/components/ui/Button";
import Navbar from "@/components/layout/Navbar";

export default function LandingPage() {
  const router = useRouter();
  const questData = useQuestStore((s) => s.questData);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-redirect if quest exists
  useEffect(() => {
    if (mounted && questData) {
      router.push("/dashboard");
    }
  }, [mounted, questData, router]);

  if (!mounted) return null;

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4">
        <div className="text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-4 tracking-tight">
              Quest<span className="text-primary">Forge</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary mb-2">
              Turn your goals into epic quests.
            </p>
            <p className="text-text-muted mb-10 max-w-md mx-auto">
              AI-powered quest lines with XP, levels, and streaks to keep you on track.
              Your self-improvement journey, gamified.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button size="lg" onClick={() => router.push("/onboarding")}>
              Begin Your Quest
            </Button>
          </motion.div>

          {/* Feature highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
          >
            {[
              {
                icon: "🎯",
                title: "AI Quest Lines",
                desc: "Personalized quests generated from your goals",
              },
              {
                icon: "⚡",
                title: "XP & Levels",
                desc: "Earn experience and level up as you complete tasks",
              },
              {
                icon: "🔥",
                title: "Streaks",
                desc: "Build consistency with daily streak tracking",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="bg-surface border border-border rounded-xl p-5 text-left"
              >
                <span className="text-2xl">{feature.icon}</span>
                <h3 className="font-semibold text-text-primary mt-2">{feature.title}</h3>
                <p className="text-sm text-text-muted mt-1">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </>
  );
}
