"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const streaks_1 = require("../lib/streaks");
const router = (0, express_1.Router)();
router.use(auth_1.authMiddleware);
const MILESTONE_DAYS = new Set([7, 30, 100, 365]);
// POST /habits/:id/log
router.post('/:id/log', async (req, res) => {
    const habit = await prisma_1.prisma.habit.findUnique({ where: { id: req.params.id } });
    if (!habit || habit.userId !== req.userId) {
        res.status(404).json({ error: 'Habit not found' });
        return;
    }
    const { date, completed } = req.body;
    const logDate = date || (0, streaks_1.getTodayString)();
    const isCompleted = completed !== undefined ? Boolean(completed) : true;
    const log = await prisma_1.prisma.habitLog.upsert({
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
    let milestone = null;
    if (isCompleted) {
        const streak = await (0, streaks_1.getCurrentStreak)(habit.id);
        if (MILESTONE_DAYS.has(streak)) {
            // Create the ShareableMoment record (imageData uploaded separately)
            const moment = await prisma_1.prisma.shareableMoment.create({
                data: {
                    userId: req.userId,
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
exports.default = router;
//# sourceMappingURL=logs.js.map