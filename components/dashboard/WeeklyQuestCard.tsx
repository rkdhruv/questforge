"use client";

import { WeeklyQuest } from "@/types/quest";
import { useQuestStore } from "@/stores/useQuestStore";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import DailyTaskItem from "./DailyTaskItem";
import ThemedText from "@/components/layout/ThemedText";
import { motion } from "framer-motion";
import { useState } from "react";

interface WeeklyQuestCardProps {
  quest: WeeklyQuest;
}

export default function WeeklyQuestCard({ quest }: WeeklyQuestCardProps) {
  const { completedTaskIds } = useQuestStore();
  const [expanded, setExpanded] = useState(quest.weekNumber === 1);

  const completedCount = quest.dailyTasks.filter((t) =>
    completedTaskIds.includes(t.id)
  ).length;
  const totalCount = quest.dailyTasks.length;
  const progress = (completedCount / totalCount) * 100;
  const isComplete = completedCount === totalCount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: quest.weekNumber * 0.1 }}
    >
      <Card className={isComplete ? "border-success/30" : ""}>
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="font-semibold text-text-primary">{quest.title}</h3>
              {isComplete && <Badge variant="success">Complete</Badge>}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-accent font-semibold">
                +{quest.xpReward} <ThemedText term="xp" />
              </span>
              <svg
                className={`w-4 h-4 text-text-muted transition-transform ${expanded ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-text-muted mt-1">{quest.description}</p>
          <div className="mt-3">
            <ProgressBar value={progress} showLabel label={`${completedCount}/${totalCount} tasks`} />
          </div>
        </button>

        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="mt-4 space-y-1 border-t border-border pt-4"
          >
            {quest.dailyTasks.map((task) => (
              <DailyTaskItem key={task.id} task={task} />
            ))}
          </motion.div>
        )}
      </Card>
    </motion.div>
  );
}
