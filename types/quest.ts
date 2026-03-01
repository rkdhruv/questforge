export interface DailyTask {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  completed: boolean;
  day: number; // 1-7
}

export interface WeeklyQuest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  dailyTasks: DailyTask[];
  completed: boolean;
  weekNumber: number;
}

export interface QuestData {
  mainQuest: {
    title: string;
    description: string;
    xpReward: number;
  };
  weeklyQuests: WeeklyQuest[];
  totalXP: number;
  createdAt: string;
}

export interface QuestState {
  questData: QuestData | null;
  currentXP: number;
  currentLevel: number;
  streak: number;
  lastActiveDate: string | null;
  completedTaskIds: string[];
}
