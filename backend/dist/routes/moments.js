"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// ─── Public ─────────────────────────────────────────────────────────────────
// GET /moments/:id  — public, used by /s/:shareId page + OG scrapers
router.get('/:id', async (req, res) => {
    const moment = await prisma_1.prisma.shareableMoment.findUnique({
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
router.use(auth_1.authMiddleware);
// GET /moments  — list authenticated user's moments
router.get('/', async (req, res) => {
    const moments = await prisma_1.prisma.shareableMoment.findMany({
        where: { userId: req.userId },
        orderBy: { createdAt: 'desc' },
        take: 20,
    });
    res.json(moments);
});
// POST /moments  — create a moment (client sends after generating image)
router.post('/', async (req, res) => {
    const { habitId, habitName, type, value } = req.body;
    if (!type || value === undefined) {
        res.status(400).json({ error: 'type and value are required' });
        return;
    }
    const moment = await prisma_1.prisma.shareableMoment.create({
        data: {
            userId: req.userId,
            habitId: habitId ?? null,
            habitName: habitName ?? null,
            type,
            value: Number(value),
        },
    });
    res.status(201).json(moment);
});
// PATCH /moments/:id/image  — upload generated base64 PNG
router.patch('/:id/image', async (req, res) => {
    const moment = await prisma_1.prisma.shareableMoment.findUnique({
        where: { id: req.params.id },
    });
    if (!moment || moment.userId !== req.userId) {
        res.status(404).json({ error: 'Moment not found' });
        return;
    }
    const { imageData } = req.body;
    if (!imageData) {
        res.status(400).json({ error: 'imageData is required' });
        return;
    }
    const updated = await prisma_1.prisma.shareableMoment.update({
        where: { id: req.params.id },
        data: { imageData },
    });
    res.json(updated);
});
exports.default = router;
//# sourceMappingURL=moments.js.map