import { z } from "zod";

const dailyTaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  xpReward: z.number().min(10).max(30),
  completed: z.boolean().default(false),
  day: z.number().min(1).max(7),
});

const weeklyQuestSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  xpReward: z.number().default(100),
  dailyTasks: z.array(dailyTaskSchema).min(3).max(7),
  completed: z.boolean().default(false),
  weekNumber: z.number().min(1),
});

export const questDataSchema = z.object({
  mainQuest: z.object({
    title: z.string(),
    description: z.string(),
    xpReward: z.number().default(300),
  }),
  weeklyQuests: z.array(weeklyQuestSchema).min(1).max(4),
  totalXP: z.number(),
  createdAt: z.string(),
});

export type QuestDataSchema = z.infer<typeof questDataSchema>;
