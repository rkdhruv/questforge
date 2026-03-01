"use client";

import { useQuestStore } from "@/stores/useQuestStore";
import ThemedText from "@/components/layout/ThemedText";
import { motion } from "framer-motion";

export default function LevelBadge() {
  const { currentLevel } = useQuestStore();

  return (
    <motion.div
      key={currentLevel}
      initial={{ scale: 1.3 }}
      animate={{ scale: 1 }}
      className="flex items-center gap-2 bg-primary/15 border border-primary/30 rounded-xl px-4 py-2"
    >
      <span className="text-2xl font-bold text-primary">{currentLevel}</span>
      <span className="text-sm text-text-secondary">
        <ThemedText term="level" />
      </span>
    </motion.div>
  );
}
