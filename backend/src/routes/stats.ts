import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import {
  getCurrentStreak,
  getLongestStreak,
  getWeeklyCompletion,
  getDateString,
} from '../lib/streaks';

const router = Router();
router.use(authMiddleware);

// GET /habits/:id/stats
router.get('/:id/stats', async (req: AuthRequest, res: Response): Promise<void> => {
  const habit = await prisma.habit.findUnique({ where: { id: req.params.id } });

  if (!habit || habit.userId !== req.userId) {
    res.status(404).json({ error: 'Habit not found' });
    return;
  }

  const last30Dates = Array.from({ length: 30 }, (_, i) => getDateString(i));

  const [currentStreak, longestStreak, weeklyCompletion, logs] = await Promise.all([
    getCurrentStreak(habit.id),
    getLongestStreak(habit.id),
    getWeeklyCompletion(habit.id),
    prisma.habitLog.findMany({
      where: { habitId: habit.id, date: { in: last30Dates } },
      orderBy: { date: 'asc' },
      select: { date: true, completed: true },
    }),
  ]);

  // Fill in missing dates with completed: false
  const logMap = new Map(logs.map((l) => [l.date, l.completed]));
  const last30Days = last30Dates
    .map((date) => ({ date, completed: logMap.get(date) ?? false }))
    .reverse(); // oldest first

  res.json({ habitId: habit.id, currentStreak, longestStreak, weeklyCompletion, last30Days });
});

export default router;
