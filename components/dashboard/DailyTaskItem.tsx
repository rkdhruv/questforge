"use client";

import { DailyTask } from "@/types/quest";
import { useQuestStore } from "@/stores/useQuestStore";
import { motion, AnimatePresence } from "framer-motion";
import ThemedText from "@/components/layout/ThemedText";
import { useState } from "react";

interface DailyTaskItemProps {
  task: DailyTask;
}

export default function DailyTaskItem({ task }: DailyTaskItemProps) {
  const { completedTaskIds, completeTask } = useQuestStore();
  const isCompleted = completedTaskIds.includes(task.id);
  const [showXPPop, setShowXPPop] = useState(false);

  const handleComplete = () => {
    if (isCompleted) return;
    completeTask(task.id, task.xpReward);
    setShowXPPop(true);
    setTimeout(() => setShowXPPop(false), 1000);
  };

  return (
    <motion.div
      layout
      className={`flex items-start gap-3 p-3 rounded-lg transition-colors relative ${
        isCompleted ? "opacity-60" : "hover:bg-surface-hover"
      }`}
    >
      <button
        onClick={handleComplete}
        disabled={isCompleted}
        className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
          isCompleted
            ? "bg-success border-success"
            : "border-border hover:border-primary"
        }`}
      >
        {isCompleted && (
          <motion.svg
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-3 h-3 text-bg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </motion.svg>
        )}
      </button>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${isCompleted ? "line-through text-text-muted" : "text-text-primary"}`}>
          {task.title}
        </p>
        <p className="text-xs text-text-muted mt-0.5">{task.description}</p>
      </div>
      <div className="text-xs text-accent font-semibold shrink-0">
        +{task.xpReward} <ThemedText term="xp" />
      </div>

      {/* XP Pop Animation */}
      <AnimatePresence>
        {showXPPop && (
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -30 }}
            exit={{ opacity: 0 }}
            className="absolute right-3 -top-2 text-accent font-bold text-sm pointer-events-none"
          >
            +{task.xpReward} <ThemedText term="xp" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
