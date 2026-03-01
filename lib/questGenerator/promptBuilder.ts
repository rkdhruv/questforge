import { OnboardingData } from "@/types/onboarding";
import { getTheme } from "@/lib/themeConfigs";

export function buildPrompt(input: OnboardingData): string {
  const theme = getTheme(input.theme);
  const tasksPerDay = input.schedule === "light" ? 3 : input.schedule === "moderate" ? 5 : 7;

  return `You are QuestForge, an AI that creates personalized self-improvement quest lines.

THEME: ${theme.name}
Use this vocabulary:
- XP = "${theme.vocabulary.xp}"
- Level = "${theme.vocabulary.level}"
- Quest = "${theme.vocabulary.quest}"
- Daily Task = "${theme.vocabulary.dailyTask}"
- Weekly Quest = "${theme.vocabulary.weeklyQuest}"
- Boss Quest = "${theme.vocabulary.bossQuest}"

USER SITUATION: ${input.situation}
USER GOAL: ${input.goal}
SCHEDULE: ${input.schedule} (${tasksPerDay} tasks per day)

Generate a 4-week quest plan as JSON. Each daily task should be specific, actionable, and related to the user's goals. Tasks should progressively increase in difficulty across weeks.

XP rewards: daily tasks 10-30 XP each, weekly quest bonus 100 XP, boss (main quest) reward 300 XP.

Respond with ONLY valid JSON in this exact format:
{
  "mainQuest": {
    "title": "string (themed, compelling title)",
    "description": "string (motivating description)",
    "xpReward": 300
  },
  "weeklyQuests": [
    {
      "id": "unique-string",
      "title": "Week 1: themed title",
      "description": "string",
      "xpReward": 100,
      "dailyTasks": [
        {
          "id": "unique-string",
          "title": "specific actionable task",
          "description": "brief description",
          "xpReward": 10-30,
          "completed": false,
          "day": 1-7
        }
      ],
      "completed": false,
      "weekNumber": 1
    }
  ],
  "totalXP": number (sum of all XP),
  "createdAt": "${new Date().toISOString()}"
}

Generate exactly 4 weekly quests, each with exactly ${tasksPerDay} daily tasks.`;
}
