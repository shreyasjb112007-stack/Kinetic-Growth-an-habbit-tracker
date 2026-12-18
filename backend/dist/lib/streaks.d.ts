/**
 * Compute current streak for a habit (consecutive completed days ending today or yesterday).
 */
export declare function getCurrentStreak(habitId: string): Promise<number>;
/**
 * Compute longest ever streak for a habit.
 */
export declare function getLongestStreak(habitId: string): Promise<number>;
/**
 * Compute weekly completion % (last 7 days) for a habit.
 */
export declare function getWeeklyCompletion(habitId: string): Promise<number>;
export declare function getTodayString(): string;
export declare function getDateString(daysAgo: number): string;
//# sourceMappingURL=streaks.d.ts.map