import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { getTodayString, getCurrentStreak } from '../lib/streaks';

const router = Router();
router.use(authMiddleware);

const MILESTONE_DAYS = new Set([7, 30, 100, 365]);

// POST /habits/:id/log
router.post('/:id/log', async (req: AuthRequest, res: Response): Promise<void> => {
  const habit = await prisma.habit.findUnique({ where: { id: req.params.id } });

  if (!habit || habit.userId !== req.userId) {
    res.status(404).json({ error: 'Habit not found' });
    return;
  }

  const { date, completed } = req.body;
  const logDate = date || getTodayString();
  const isCompleted = completed !== undefined ? Boolean(completed) : true;

  const log = await prisma.habitLog.upsert({
    where: {
      habitId_date: { habitId: habit.id, date: logDate },
    },
    create: {
      habitId: habit.id,
      date: logDate,
      completed: isCompleted,
      completedAt: isCompleted ? new Date() : null,
    },
    update: {
      completed: isCompleted,
      completedAt: isCompleted ? new Date() : null,
    },
  });

  // Check for streak milestone only when marking complete
  let milestone: { momentId: string; streak: number; habitName: string } | null = null;

  if (isCompleted) {
    const streak = await getCurrentStreak(habit.id);
    if (MILESTONE_DAYS.has(streak)) {
      // Create the ShareableMoment record (imageData uploaded separately)
      const moment = await prisma.shareableMoment.create({
        data: {
          userId: req.userId!,
          habitId: habit.id,
          habitName: habit.name,
          type: 'streak_milestone',
          value: streak,
        },
      });
      milestone = { momentId: moment.id, streak, habitName: habit.name };
    }
  }

  res.json({ ...log, milestone });
});

export default router;
