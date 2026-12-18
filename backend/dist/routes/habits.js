"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authMiddleware);
// GET /habits
router.get('/', async (req, res) => {
    const habits = await prisma_1.prisma.habit.findMany({
        where: { userId: req.userId, isActive: true },
        orderBy: { createdAt: 'asc' },
    });
    res.json(habits);
});
// POST /habits
router.post('/', async (req, res) => {
    const { name, category, icon, color, frequency, reminderTime } = req.body;
    if (!name) {
        res.status(400).json({ error: 'name is required' });
        return;
    }
    const habit = await prisma_1.prisma.habit.create({
        data: {
            userId: req.userId,
            name,
            category: category || 'General',
            icon: icon || 'star',
            color: color || '#10b981',
            frequency: frequency || 'daily',
            reminderTime: reminderTime || null,
        },
    });
    res.status(201).json(habit);
});
// PATCH /habits/:id
router.patch('/:id', async (req, res) => {
    const habit = await prisma_1.prisma.habit.findUnique({ where: { id: req.params.id } });
    if (!habit || habit.userId !== req.userId) {
        res.status(404).json({ error: 'Habit not found' });
        return;
    }
    const { name, category, icon, color, frequency, reminderTime, isActive } = req.body;
    const updated = await prisma_1.prisma.habit.update({
        where: { id: req.params.id },
        data: {
            ...(name !== undefined && { name }),
            ...(category !== undefined && { category }),
            ...(icon !== undefined && { icon }),
            ...(color !== undefined && { color }),
            ...(frequency !== undefined && { frequency }),
            ...(reminderTime !== undefined && { reminderTime }),
            ...(isActive !== undefined && { isActive }),
        },
    });
    res.json(updated);
});
// DELETE /habits/:id
router.delete('/:id', async (req, res) => {
    const habit = await prisma_1.prisma.habit.findUnique({ where: { id: req.params.id } });
    if (!habit || habit.userId !== req.userId) {
        res.status(404).json({ error: 'Habit not found' });
        return;
    }
    // Soft delete
    await prisma_1.prisma.habit.update({
        where: { id: req.params.id },
        data: { isActive: false },
    });
    res.status(204).send();
});
exports.default = router;
//# sourceMappingURL=habits.js.map