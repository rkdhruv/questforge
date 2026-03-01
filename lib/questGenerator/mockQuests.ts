import { QuestData } from "@/types/quest";
import { OnboardingData } from "@/types/onboarding";

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

function getDailyTaskCount(schedule: string): number {
  return schedule === "light" ? 3 : schedule === "moderate" ? 5 : 7;
}

const fitnessTaskTemplates = [
  { title: "Morning stretch routine", description: "Complete a 10-minute stretching session", xp: 15 },
  { title: "Bodyweight workout", description: "Do 3 sets of push-ups, squats, and planks", xp: 25 },
  { title: "Go for a walk", description: "Walk for at least 20 minutes outdoors", xp: 15 },
  { title: "Drink 8 glasses of water", description: "Stay hydrated throughout the day", xp: 10 },
  { title: "Healthy meal prep", description: "Prepare a nutritious meal from scratch", xp: 20 },
  { title: "Evening yoga", description: "Wind down with a 15-minute yoga session", xp: 15 },
  { title: "Track your steps", description: "Hit at least 5,000 steps today", xp: 20 },
];

const studyTaskTemplates = [
  { title: "Focused study block", description: "Study for 45 minutes with no distractions", xp: 25 },
  { title: "Review notes", description: "Go over yesterday's notes and highlight key points", xp: 15 },
  { title: "Practice problems", description: "Complete at least 5 practice problems", xp: 20 },
  { title: "Read a chapter", description: "Read one chapter of your textbook or a non-fiction book", xp: 20 },
  { title: "Teach someone", description: "Explain a concept you learned to a friend or write it down", xp: 25 },
  { title: "Organize study space", description: "Clean and organize your workspace", xp: 10 },
  { title: "Watch an educational video", description: "Watch a lecture or tutorial related to your goals", xp: 15 },
];

const wellnessTaskTemplates = [
  { title: "Meditate", description: "Sit quietly and meditate for 10 minutes", xp: 15 },
  { title: "Journal entry", description: "Write about your thoughts and feelings today", xp: 15 },
  { title: "Digital detox hour", description: "Spend one hour without screens", xp: 20 },
  { title: "Sleep by 11 PM", description: "Get in bed and lights off by 11 PM", xp: 20 },
  { title: "Gratitude list", description: "Write down 3 things you're grateful for", xp: 10 },
  { title: "Connect with someone", description: "Have a meaningful conversation with a friend or family member", xp: 15 },
  { title: "Deep breathing exercises", description: "Practice 5 minutes of box breathing", xp: 10 },
];

function selectTasks(goal: string, situation: string) {
  const text = (goal + " " + situation).toLowerCase();
  const pools = [];

  if (text.match(/fit|workout|exercise|gym|run|health|weight|muscle|body/)) {
    pools.push(...fitnessTaskTemplates);
  }
  if (text.match(/study|learn|grade|school|college|read|exam|class|homework/)) {
    pools.push(...studyTaskTemplates);
  }
  if (text.match(/mental|sleep|stress|anxiety|meditat|mindful|wellness|habit/)) {
    pools.push(...wellnessTaskTemplates);
  }

  // Default to a mix if nothing matched
  if (pools.length === 0) {
    pools.push(...fitnessTaskTemplates.slice(0, 3), ...studyTaskTemplates.slice(0, 2), ...wellnessTaskTemplates.slice(0, 2));
  }

  return pools;
}

export function generateMockQuest(input: OnboardingData): QuestData {
  const taskPool = selectTasks(input.goal, input.situation);
  const tasksPerDay = getDailyTaskCount(input.schedule);
  const weekCount = 4;

  const weeklyQuests = Array.from({ length: weekCount }, (_, weekIdx) => {
    const dailyTasks = Array.from({ length: tasksPerDay }, (_, dayIdx) => {
      const template = taskPool[(weekIdx * tasksPerDay + dayIdx) % taskPool.length];
      return {
        id: generateId(),
        title: template.title,
        description: template.description,
        xpReward: template.xp,
        completed: false,
        day: dayIdx + 1,
      };
    });

    return {
      id: generateId(),
      title: `Week ${weekIdx + 1}: ${weekIdx === 0 ? "Foundation" : weekIdx === 1 ? "Building Momentum" : weekIdx === 2 ? "Pushing Limits" : "Final Push"}`,
      description: `Complete your daily tasks for week ${weekIdx + 1} to earn bonus XP.`,
      xpReward: 100,
      dailyTasks,
      completed: false,
      weekNumber: weekIdx + 1,
    };
  });

  const totalXP = weeklyQuests.reduce(
    (sum, wq) => sum + wq.xpReward + wq.dailyTasks.reduce((s, t) => s + t.xpReward, 0),
    300 // boss XP
  );

  return {
    mainQuest: {
      title: `The ${input.goal.split(" ").slice(0, 4).join(" ")} Challenge`,
      description: `Your personal quest based on your goals. Complete all weekly quests to achieve mastery.`,
      xpReward: 300,
    },
    weeklyQuests,
    totalXP,
    createdAt: new Date().toISOString(),
  };
}
