"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuestStore } from "@/stores/useQuestStore";
import Navbar from "@/components/layout/Navbar";
import MainQuestBanner from "@/components/dashboard/MainQuestBanner";
import XPBar from "@/components/dashboard/XPBar";
import LevelBadge from "@/components/dashboard/LevelBadge";
import StreakCounter from "@/components/dashboard/StreakCounter";
import WeeklyQuestCard from "@/components/dashboard/WeeklyQuestCard";
import RegenerateButton from "@/components/dashboard/RegenerateButton";
import ThemedText from "@/components/layout/ThemedText";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const router = useRouter();
  const { questData } = useQuestStore();

  useEffect(() => {
    if (!questData) {
      router.push("/onboarding");
    }
  }, [questData, router]);

  if (!questData) return null;

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between"
        >
          <h1 className="text-2xl font-bold text-text-primary">
            <ThemedText term="dashboard" />
          </h1>
          <RegenerateButton />
        </motion.div>

        {/* Stats row */}
        <div className="flex gap-3 flex-wrap">
          <LevelBadge />
          <StreakCounter />
        </div>

        {/* XP Progress */}
        <XPBar />

        {/* Main Quest */}
        <MainQuestBanner />

        {/* Weekly Quests */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-text-secondary">
            <ThemedText term="weeklyQuest" />s
          </h2>
          {questData.weeklyQuests.map((wq) => (
            <WeeklyQuestCard key={wq.id} quest={wq} />
          ))}
        </div>
      </main>
    </>
  );
}
