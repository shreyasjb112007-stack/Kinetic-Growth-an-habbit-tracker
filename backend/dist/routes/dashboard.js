"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const streaks_1 = require("../lib/streaks");
const router = (0, express_1.Router)();
router.use(auth_1.authMiddleware);
function getGreeting(name) {
    const hour = new Date().getHours();
    if (hour < 12)
        return `Good morning, ${name}!`;
    if (hour < 17)
        return `Good afternoon, ${name}!`;
    return `Good evening, ${name}!`;
}
// GET /dashboard/summary
router.get('/summary', async (req, res) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: req.userId },
        select: { name: true },
    });
    if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
    }
    const today = (0, streaks_1.getTodayString)();
    const habits = await prisma_1.prisma.habit.findMany({
        where: { userId: req.userId, isActive: true },
        orderBy: { createdAt: 'asc' },
        include: {
            logs: {
                where: { date: today },
                take: 1,
            },
        },
    });
    // Today's habits with completion status
    const todayHabits = await Promise.all(habits.map(async (habit) => {
        const todayLog = habit.logs[0];
        const streak = await (0, streaks_1.getCurrentStreak)(habit.id);
        return {
            id: habit.id,
            name: habit.name,
            category: habit.category,
            icon: habit.icon,
            color: habit.color,
            frequency: habit.frequency,
            completedToday: todayLog?.completed ?? false,
            completedAt: todayLog?.completedAt ?? null,
            currentStreak: streak,
        };
    }));
    // Weekly completion % (last 7 days across all habits)
    const last7Dates = Array.from({ length: 7 }, (_, i) => (0, streaks_1.getDateString)(i));
    const allLogs = await prisma_1.prisma.habitLog.findMany({
        where: {
            habit: { userId: req.userId, isActive: true },
            date: { in: last7Dates },
        },
        select: { date: true, completed: true },
    });
    const totalPossible = habits.length * 7;
    const totalCompleted = allLogs.filter((l) => l.completed).length;
    const weeklyPercent = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) / 100 : 0;
    // Overall best streak across all habits
    const allStreaks = await Promise.all(habits.map((h) => (0, streaks_1.getCurrentStreak)(h.id)));
    const overallStreak = allStreaks.length > 0 ? Math.max(...allStreaks) : 0;
    // Weekly overview (Mon–Sun label + counts)
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyOverview = last7Dates
        .map((date) => {
        const dayIndex = new Date(date).getDay();
        const dayLogs = allLogs.filter((l) => l.date === date);
        return {
            day: dayNames[dayIndex],
            date,
            completed: dayLogs.filter((l) => l.completed).length,
            total: habits.length,
        };
    })
        .reverse(); // oldest first (Mon → Sun)
    res.json({
        greeting: getGreeting(user.name),
        todayDate: today,
        weeklyPercent,
        overallStreak,
        todayHabits,
        weeklyOverview,
    });
});
exports.default = router;
//# sourceMappingURL=dashboard.js.map