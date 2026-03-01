export function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(level, 1.5));
}

export function getCurrentLevel(totalXP: number): number {
  let level = 1;
  let xpNeeded = xpForLevel(1);
  let accumulatedXP = 0;

  while (accumulatedXP + xpNeeded <= totalXP) {
    accumulatedXP += xpNeeded;
    level++;
    xpNeeded = xpForLevel(level);
  }

  return level;
}

export function levelProgress(totalXP: number): { current: number; needed: number; percentage: number } {
  let level = 1;
  let xpNeeded = xpForLevel(1);
  let accumulatedXP = 0;

  while (accumulatedXP + xpNeeded <= totalXP) {
    accumulatedXP += xpNeeded;
    level++;
    xpNeeded = xpForLevel(level);
  }

  const currentLevelXP = totalXP - accumulatedXP;
  return {
    current: currentLevelXP,
    needed: xpNeeded,
    percentage: (currentLevelXP / xpNeeded) * 100,
  };
}
