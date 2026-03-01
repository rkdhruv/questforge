"use client";

import { useQuestStore } from "@/stores/useQuestStore";
import Card from "@/components/ui/Card";
import ThemedText from "@/components/layout/ThemedText";
import { motion } from "framer-motion";

export default function MainQuestBanner() {
  const { questData } = useQuestStore();
  if (!questData) return null;

  const { mainQuest } = questData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="border-primary/30 bg-gradient-to-br from-surface to-primary/5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">
              <ThemedText term="bossQuest" />
            </p>
            <h2 className="text-xl font-bold text-text-primary">{mainQuest.title}</h2>
            <p className="text-text-secondary mt-1">{mainQuest.description}</p>
          </div>
          <div className="text-right shrink-0 ml-4">
            <span className="text-sm text-accent font-bold">+{mainQuest.xpReward}</span>
            <span className="text-xs text-text-muted block">
              <ThemedText term="xp" />
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
