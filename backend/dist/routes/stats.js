"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const streaks_1 = require("../lib/streaks");
const router = (0, express_1.Router)();
router.use(auth_1.authMiddleware);
// GET /habits/:id/stats
router.get('/:id/stats', async (req, res) => {
    const habit = await prisma_1.prisma.habit.findUnique({ where: { id: req.params.id } });
    if (!habit || habit.userId !== req.userId) {
        res.status(404).json({ error: 'Habit not found' });
        return;
    }
    const last30Dates = Array.from({ length: 30 }, (_, i) => (0, streaks_1.getDateString)(i));
    const [currentStreak, longestStreak, weeklyCompletion, logs] = await Promise.all([
        (0, streaks_1.getCurrentStreak)(habit.id),
        (0, streaks_1.getLongestStreak)(habit.id),
        (0, streaks_1.getWeeklyCompletion)(habit.id),
        prisma_1.prisma.habitLog.findMany({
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
exports.default = router;
//# sourceMappingURL=stats.js.map