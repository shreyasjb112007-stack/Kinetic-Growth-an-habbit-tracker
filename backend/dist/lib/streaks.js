"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentStreak = getCurrentStreak;
exports.getLongestStreak = getLongestStreak;
exports.getWeeklyCompletion = getWeeklyCompletion;
exports.getTodayString = getTodayString;
exports.getDateString = getDateString;
const prisma_1 = require("./prisma");
/**
 * Compute current streak for a habit (consecutive completed days ending today or yesterday).
 */
async function getCurrentStreak(habitId) {
    const logs = await prisma_1.prisma.habitLog.findMany({
        where: { habitId, completed: true },
        orderBy: { date: 'desc' },
        select: { date: true },
    });
    if (logs.length === 0)
        return 0;
    const today = getTodayString();
    const yesterday = getDateString(1);
    // Streak must touch today or yesterday
    if (logs[0].date !== today && logs[0].date !== yesterday)
        return 0;
    let streak = 0;
    let expectedDate = logs[0].date === today ? today : yesterday;
    for (const log of logs) {
        if (log.date === expectedDate) {
            streak++;
            expectedDate = getDateString(getDaysAgo(expectedDate) + 1);
        }
        else {
            break;
        }
    }
    return streak;
}
/**
 * Compute longest ever streak for a habit.
 */
async function getLongestStreak(habitId) {
    const logs = await prisma_1.prisma.habitLog.findMany({
        where: { habitId, completed: true },
        orderBy: { date: 'asc' },
        select: { date: true },
    });
    if (logs.length === 0)
        return 0;
    let longest = 1;
    let current = 1;
    for (let i = 1; i < logs.length; i++) {
        const prev = new Date(logs[i - 1].date);
        const curr = new Date(logs[i].date);
        const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);
        if (diffDays === 1) {
            current++;
            longest = Math.max(longest, current);
        }
        else {
            current = 1;
        }
    }
    return longest;
}
/**
 * Compute weekly completion % (last 7 days) for a habit.
 */
async function getWeeklyCompletion(habitId) {
    const dates = Array.from({ length: 7 }, (_, i) => getDateString(i));
    const logs = await prisma_1.prisma.habitLog.findMany({
        where: { habitId, date: { in: dates } },
        select: { completed: true },
    });
    if (logs.length === 0)
        return 0;
    const completed = logs.filter((l) => l.completed).length;
    return Math.round((completed / 7) * 100) / 100;
}
// ─── Helpers ────────────────────────────────────────────────────────────────
function getTodayString() {
    return new Date().toISOString().split('T')[0];
}
function getDateString(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().split('T')[0];
}
function getDaysAgo(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(dateStr);
    return Math.round((today.getTime() - d.getTime()) / 86400000);
}
//# sourceMappingURL=streaks.js.map