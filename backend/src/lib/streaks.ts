import { prisma } from './prisma';


/**
 * Compute current streak for a habit (consecutive completed days ending today or yesterday).
 */
export async function getCurrentStreak(habitId: string): Promise<number> {
  const logs = await prisma.habitLog.findMany({
    where: { habitId, completed: true },
    orderBy: { date: 'desc' },
    select: { date: true },
  });

  if (logs.length === 0) return 0;

  const today = getTodayString();
  const yesterday = getDateString(1);

  // Streak must touch today or yesterday
  if (logs[0].date !== today && logs[0].date !== yesterday) return 0;

  let streak = 0;
  let expectedDate = logs[0].date === today ? today : yesterday;

  for (const log of logs) {
    if (log.date === expectedDate) {
      streak++;
      expectedDate = getDateString(getDaysAgo(expectedDate) + 1);
    } else {
      break;
    }
  }

  return streak;
}

/**
 * Compute longest ever streak for a habit.
 */
export async function getLongestStreak(habitId: string): Promise<number> {
  const logs = await prisma.habitLog.findMany({
    where: { habitId, completed: true },
    orderBy: { date: 'asc' },
    select: { date: true },
  });

  if (logs.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < logs.length; i++) {
    const prev = new Date(logs[i - 1].date);
    const curr = new Date(logs[i].date);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);

    if (diffDays === 1) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }

  return longest;
}

/**
 * Compute weekly completion % (last 7 days) for a habit.
 */
export async function getWeeklyCompletion(habitId: string): Promise<number> {
  const dates = Array.from({ length: 7 }, (_, i) => getDateString(i));

  const logs = await prisma.habitLog.findMany({
    where: { habitId, date: { in: dates } },
    select: { completed: true },
  });

  if (logs.length === 0) return 0;
  const completed = logs.filter((l) => l.completed).length;
  return Math.round((completed / 7) * 100) / 100;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function getDateString(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

function getDaysAgo(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(dateStr);
  return Math.round((today.getTime() - d.getTime()) / 86400000);
}
