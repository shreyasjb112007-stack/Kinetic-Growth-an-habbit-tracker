import React, { useState } from 'react';
import { useDashboard, useLogHabit, useRecommendations, useCreateMoment } from '../api/hooks';
import ProgressRing from '../components/ui/ProgressRing';
import HabitCard from '../components/ui/HabitCard';
import RecommendationCard from '../components/ui/RecommendationCard';
import ShareModal from '../components/ui/ShareModal';
import type { TodayHabit } from '../types';
import { useNavigate } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export default function Dashboard() {
  const { data: dashboard, isLoading, isError } = useDashboard();
  const { data: recs } = useRecommendations();
  const logHabit = useLogHabit();
  const createMoment = useCreateMoment();
  const navigate = useNavigate();

  // Share moment state — set when a streak milestone is returned from POST /habits/:id/log
  const [activeMilestone, setActiveMilestone] = useState<{
    momentId: string;
    streak: number;
    habitName: string;
  } | null>(null);

  const handleToggle = (habitId: string, completed: boolean) => {
    logHabit.mutate(
      { habitId, completed },
      {
        onSuccess: (data) => {
          if (data?.milestone) {
            setActiveMilestone(data.milestone);
          }
        },
      }
    );
  };

  const handleShareOverallStreak = async () => {
    try {
      const streakVal = dashboard?.overallStreak ?? 1;
      const moment = await createMoment.mutateAsync({
        type: 'streak_milestone',
        value: streakVal,
        habitName: 'Overall Momentum',
      });
      setActiveMilestone({
        momentId: moment.id,
        streak: streakVal,
        habitName: 'Overall Momentum',
      });
    } catch (err) {
      console.error('Failed to create share moment', err);
    }
  };

  const handleShareHabit = async (habit: TodayHabit, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const streakVal = habit.currentStreak || 1;
      const moment = await createMoment.mutateAsync({
        type: 'streak_milestone',
        value: streakVal,
        habitId: habit.id,
        habitName: habit.name,
      });
      setActiveMilestone({
        momentId: moment.id,
        streak: streakVal,
        habitName: habit.name,
      });
    } catch (err) {
      console.error('Failed to create share moment for habit', err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-16 h-16 border-4 border-primary-container border-t-primary rounded-full animate-spin" />
        <p className="font-label-md text-label-md text-on-surface-variant">Loading your day…</p>
      </div>
    );
  }

  if (isError || !dashboard) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <span className="material-symbols-outlined text-6xl text-error">error_outline</span>
        <h2 className="font-headline-md text-headline-md text-on-background">Couldn't load dashboard</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Check your connection and try again.</p>
      </div>
    );
  }

  const { greeting, weeklyPercent, overallStreak, todayHabits, weeklyOverview } = dashboard;
  const completedCount = todayHabits.filter((h) => h.completedToday).length;

  // Chart data — completed habits per day
  const chartData = weeklyOverview.map((d) => ({
    day: d.day,
    pct: d.total > 0 ? Math.round((d.completed / d.total) * 100) : 0,
  }));

  return (
    <div className="space-y-stack-lg">
      {/* Share Modal — appears on streak milestone */}
      {activeMilestone && (
        <ShareModal
          momentId={activeMilestone.momentId}
          habitName={activeMilestone.habitName}
          streak={activeMilestone.streak}
          userName={dashboard?.greeting.split(',')[0].replace(/^Good \w+\s/, '') ?? undefined}
          onClose={() => setActiveMilestone(null)}
        />
      )}

      {/* ── Hero Bento Row ──────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">

        {/* Progress ring card */}
        <div className="lg:col-span-8 bg-surface-container-lowest dark:bg-surface-container-high
          rounded-2xl p-stack-lg shadow-soft border border-outline-variant/30
          flex flex-col md:flex-row items-center gap-stack-lg">

          <ProgressRing percent={Math.round(weeklyPercent * 100)} />

          <div className="flex-1 text-center md:text-left space-y-2">
            <h3 className="font-headline-lg text-headline-lg text-on-background">
              {completedCount === 0
                ? "Let's get started!"
                : completedCount === todayHabits.length
                  ? 'Perfect Day! 🎉'
                  : 'Excellent Momentum!'}
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant opacity-80">
              {todayHabits.length === 0
                ? 'You have no habits yet. Add your first one below!'
                : `You've completed ${completedCount} out of ${todayHabits.length} habits today.`}
            </p>

            {/* Chips */}
            <div className="flex flex-wrap gap-stack-sm justify-center md:justify-start pt-2">
              {overallStreak > 0 && (
                <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full
                  font-label-md text-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined filled text-[16px]">local_fire_department</span>
                  {overallStreak} Day Streak
                </span>
              )}
              <span className="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed rounded-full
                font-label-md text-label-md flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">stars</span>
                Level {Math.max(1, Math.floor(overallStreak / 7) + 1)} Achiever
              </span>
            </div>
          </div>
        </div>

        {/* Streak card */}
        <div className="lg:col-span-4 bg-tertiary-container rounded-2xl p-stack-lg shadow-soft
          flex flex-col justify-between relative overflow-hidden group active-scale transition-transform">
          <div className="relative z-10">
            <span className="material-symbols-outlined filled text-white text-4xl mb-4 block">
              workspace_premium
            </span>
            <h3 className="font-headline-md text-headline-md text-white">Current Streak</h3>
            <p className="font-display text-display text-white mt-2 leading-none">
              {overallStreak}{' '}
              <span className="text-headline-md opacity-80">Days</span>
            </p>
          </div>
          <div className="relative z-10 pt-4 flex items-center justify-between gap-2">
            <p className="font-label-md text-label-md text-white opacity-90">
              Keep it going — every day counts!
            </p>
            <button
              type="button"
              onClick={handleShareOverallStreak}
              disabled={createMoment.isPending}
              className="px-3 py-1.5 bg-white/20 hover:bg-white/30 active:scale-95 text-white rounded-xl
                font-label-md text-label-sm font-bold flex items-center gap-1.5 backdrop-blur-sm transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">share</span>
              Share Card
            </button>
          </div>
          {/* Background icon */}
          <div className="absolute -right-4 -bottom-4 text-white opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined filled text-[120px]">trending_up</span>
          </div>
        </div>
      </section>

      {/* ── Weekly Overview Mini Chart ──────────────────────────────────── */}
      <section className="bg-surface-container-lowest dark:bg-surface-container-high
        rounded-2xl p-stack-lg shadow-soft border border-outline-variant/30">
        <h3 className="font-headline-md text-headline-md text-on-background mb-stack-md">
          Weekly Overview
        </h3>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={chartData} barSize={28}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'var(--color-on-surface-variant)', fontFamily: 'Plus Jakarta Sans' }}
            />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              formatter={(v) => [`${v}%`, 'Completion']}
              contentStyle={{
                borderRadius: 8,
                border: 'none',
                boxShadow: 'var(--shadow-elevated)',
                fontFamily: 'Plus Jakarta Sans',
                backgroundColor: 'var(--color-surface-container-high)',
                color: 'var(--color-on-surface)'
              }}
              itemStyle={{ color: 'var(--color-on-surface)' }}
            />
            <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, idx) => (
                <Cell
                  key={`cell-${idx}`}
                  fill={entry.pct >= 80 ? 'var(--color-primary-container)' : entry.pct >= 50 ? 'var(--color-tertiary-fixed-dim)' : entry.pct >= 15 ? 'var(--color-tertiary-container)' : 'var(--color-error)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* ── Today's Habits ──────────────────────────────────────────────── */}
      <div>
        <div className="flex justify-between items-end mb-stack-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-background">
              Today's Habits
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant opacity-70">
              Tap to complete your daily routine
            </p>
          </div>
          <button className="text-primary dark:text-primary-fixed-dim font-bold font-label-md text-label-md
            flex items-center gap-1 hover:underline">
            View All <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>

        {todayHabits.length === 0 ? (
          <EmptyHabitsState onAdd={() => navigate('/add')} />
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {todayHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={handleToggle}
                onShare={handleShareHabit}
                isLoading={logHabit.isPending && logHabit.variables?.habitId === habit.id}
              />
            ))}
            {/* Add habit dashed card */}
            <div
              onClick={() => navigate('/add')}
              className="border-2 border-dashed border-outline-variant rounded-xl p-6
                flex flex-col items-center justify-center text-center gap-2
                hover:bg-surface-container-low dark:hover:bg-surface-container
                transition-colors cursor-pointer group min-h-[96px]"
            >
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center
                justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-on-surface-variant">add</span>
              </div>
              <p className="font-headline-md text-headline-md text-on-surface-variant">Add New Habit</p>
              <p className="font-label-md text-label-md text-on-surface-variant opacity-60">What's your next goal?</p>
            </div>
          </section>
        )}
      </div>

      {/* ── Recommended for You ─────────────────────────────────────────── */}
      {recs && recs.habits.length > 0 && (
        <section className="space-y-stack-md">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-on-background">
              Recommended for You
            </h3>
            <button
              onClick={() => navigate('/discover')}
              className="text-primary dark:text-primary-fixed-dim font-label-md text-label-md hover:underline"
            >
              See all
            </button>
          </div>
          <div className="flex gap-gutter overflow-x-auto pb-4 no-scrollbar">
            {recs.habits.slice(0, 4).map((rec) => (
              <RecommendationCard key={rec.id} rec={rec} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function EmptyHabitsState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-6 text-center">
      <div className="w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center">
        <span className="material-symbols-outlined text-5xl text-primary-container">rocket_launch</span>
      </div>
      <div>
        <h3 className="font-headline-md text-headline-md text-on-background mb-2">
          No habits yet
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant opacity-70 max-w-sm">
          Start building momentum by adding your first habit. Every journey starts with a single step.
        </p>
      </div>
      <button
        onClick={onAdd}
        className="px-6 py-3 bg-primary text-on-primary rounded-xl font-bold font-label-md text-label-md
          hover:scale-105 active:scale-95 transition-all shadow-soft"
      >
        Add Your First Habit
      </button>
    </div>
  );
}
