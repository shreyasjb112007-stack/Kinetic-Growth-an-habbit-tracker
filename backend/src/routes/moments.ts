import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// ─── Public ─────────────────────────────────────────────────────────────────

// GET /moments/:id  — public, used by /s/:shareId page + OG scrapers
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  const moment = await prisma.shareableMoment.findUnique({
    where: { id: req.params.id },
    select: {
      id: true,
      type: true,
      value: true,
      habitId: true,
      habitName: true,
      imageData: true,
      createdAt: true,
      user: { select: { name: true } },
    },
  });

  if (!moment) {
    res.status(404).json({ error: 'Moment not found' });
    return;
  }

  res.json(moment);
});

// ─── Protected ───────────────────────────────────────────────────────────────
router.use(authMiddleware);

// GET /moments  — list authenticated user's moments
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const moments = await prisma.shareableMoment.findMany({
    where: { userId: req.userId! },
    orderBy: { createdAt: 'desc' },
    take: 20,
  });
  res.json(moments);
});

// POST /moments  — create a moment (client sends after generating image)
router.post('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const { habitId, habitName, type, value } = req.body;

  if (!type || value === undefined) {
    res.status(400).json({ error: 'type and value are required' });
    return;
  }

  const moment = await prisma.shareableMoment.create({
    data: {
      userId: req.userId!,
      habitId: habitId ?? null,
      habitName: habitName ?? null,
      type,
      value: Number(value),
    },
  });

  res.status(201).json(moment);
});

// PATCH /moments/:id/image  — upload generated base64 PNG
router.patch('/:id/image', async (req: AuthRequest, res: Response): Promise<void> => {
  const moment = await prisma.shareableMoment.findUnique({
    where: { id: req.params.id },
  });

  if (!moment || moment.userId !== req.userId!) {
    res.status(404).json({ error: 'Moment not found' });
    return;
  }

  const { imageData } = req.body;
  if (!imageData) {
    res.status(400).json({ error: 'imageData is required' });
    return;
  }

  const updated = await prisma.shareableMoment.update({
    where: { id: req.params.id },
    data: { imageData },
  });

  res.json(updated);
});

export default router;
