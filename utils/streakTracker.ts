export function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

export function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function calculateStreak(lastActiveDate: string | null, currentStreak: number): number {
  if (!lastActiveDate) return 1;

  const today = getToday();
  if (lastActiveDate === today) return currentStreak;

  const yesterday = getYesterday();
  if (lastActiveDate === yesterday) return currentStreak + 1;

  // Streak broken
  return 1;
}
