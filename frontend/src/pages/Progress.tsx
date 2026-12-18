import React, { useState } from 'react';
import { useDashboard, useHabits, useCreateMoment } from '../api/hooks';
import { useHabitStats } from '../api/hooks';
import ShareModal from '../components/ui/ShareModal';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

export default function Progress() {
  const { data: dashboard } = useDashboard();
  const { data: habits } = useHabits();
  const [view, setView] = useState<'7d' | '30d'>('30d');
  const createMoment = useCreateMoment();

  const [activeMilestone, setActiveMilestone] = useState<{
    momentId: string;
    streak: number;
    habitName: string;
  } | null>(null);

  const overallStreak = dashboard?.overallStreak ?? 0;
  const weeklyOverview = dashboard?.weeklyOverview ?? [];

  const handleShareProgress = async () => {
    try {
      const streakVal = overallStreak || 1;
      const moment = await createMoment.mutateAsync({
        type: 'weekly_recap',
        value: streakVal,
        habitName: 'Weekly Consistency',
      });
      setActiveMilestone({
        momentId: moment.id,
        streak: streakVal,
        habitName: 'Weekly Consistency',
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Chart data for weekly bar (Mon-Sun completion %)
  const chartData = weeklyOverview.map((d) => ({
    day: d.day,
    pct: d.total > 0 ? Math.round((d.completed / d.total) * 100) : 0,
    completed: d.completed,
    total: d.total,
  }));

  return (
    <div className="space-y-stack-lg">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-stack-md">
        <div>
          <p className="text-primary dark:text-primary-fixed-dim font-label-md text-label-md uppercase tracking-widest mb-1">
            Performance View
          </p>
          <h2 className="font-headline-lg text-headline-lg md:text-display text-on-background">
            Your Momentum
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleShareProgress}
            disabled={createMoment.isPending}
            className="px-4 py-2 bg-primary text-on-primary rounded-xl font-label-md text-label-md font-bold
              flex items-center gap-1.5 shadow-soft hover:scale-[1.02] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">share</span>
            Share Progress 🎉
          </button>
          <div className="flex gap-stack-sm bg-surface-container-low dark:bg-surface-container p-1 rounded-xl">
            {(['7d', '30d'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-2 rounded-lg font-label-md text-label-md transition-all
                  ${view === v
                    ? 'bg-surface-container-lowest dark:bg-surface-container-high shadow-soft text-primary dark:text-primary-fixed-dim'
                    : 'text-on-surface-variant opacity-70 hover:bg-surface-container-high dark:hover:bg-surface-container'
                  }`}
              >
                {v === '7d' ? 'Last 7 Days' : 'Last 30 Days'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {activeMilestone && (
        <ShareModal
          momentId={activeMilestone.momentId}
          habitName={activeMilestone.habitName}
          streak={activeMilestone.streak}
          userName={dashboard?.greeting?.split(',')[1]?.trim()?.replace(/!$/, '')}
          onClose={() => setActiveMilestone(null)}
        />
      )}

      {/* ── Main Bento Grid ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">

        {/* Consistency Chart */}
        <div className="md:col-span-8 bg-surface-container-lowest dark:bg-surface-container-high
          rounded-2xl p-stack-lg shadow-soft border border-outline-variant/30">
          <div className="flex items-center justify-between mb-stack-lg">
            <h3 className="font-headline-md text-headline-md text-on-background">
              Habit Consistency
            </h3>
            <span className="flex items-center gap-2 text-primary dark:text-primary-fixed-dim font-label-md text-label-md">
              <span className="material-symbols-outlined text-[18px]">trending_up</span>
              Weekly completion
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barSize={32}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--color-on-surface-variant)', fontFamily: 'Plus Jakarta Sans' }}
              />
              <YAxis hide domain={[0, 100]} />
              <Tooltip
                formatter={(v, _n, p) => [
                  `${v}% (${p.payload.completed}/${p.payload.total})`,
                  'Completion',
                ]}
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
              <Bar dataKey="pct" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, idx) => (
                  <Cell
                    key={`cell-${idx}`}
                    fill={entry.pct >= 80 ? 'var(--color-primary-container)' : entry.pct >= 50 ? 'var(--color-tertiary-fixed-dim)' : entry.pct >= 15 ? 'var(--color-tertiary-container)' : 'var(--color-error)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-between mt-stack-sm text-on-surface-variant font-label-sm text-label-sm px-1">
            <span>Mon</span>
            <span>Sun</span>
          </div>
        </div>

        {/* Hot Streak Card */}
        <div className="md:col-span-4 bg-tertiary-container rounded-2xl p-stack-lg shadow-soft
          flex flex-col justify-between relative overflow-hidden active-scale transition-transform">
          <div className="z-10">
            <span className="material-symbols-outlined filled text-white text-4xl mb-stack-sm block">
              local_fire_department
            </span>
            <h3 className="font-headline-md text-headline-md text-white">Hot Streak!</h3>
            <p className="font-body-md text-white opacity-90 mt-1">
              {overallStreak > 0
                ? `You've been crushing it for ${overallStreak} days straight.`
                : 'Complete habits today to start your streak!'}
            </p>
          </div>
          <div className="z-10 mt-stack-lg">
            <span className="font-display text-display text-white leading-none">{overallStreak}</span>
            <span className="font-headline-md text-white block opacity-80">Days</span>
          </div>
          {/* Background decoration */}
          <div className="absolute -right-10 -bottom-10 opacity-20 rotate-12 pointer-events-none">
            <span className="material-symbols-outlined filled text-white text-[200px]">star</span>
          </div>
        </div>
      </div>

      {/* ── Calendar Heatmap + Hall of Fame ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">

        {/* Monthly Overview Calendar */}
        <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-surface-container-high
          rounded-2xl p-stack-lg shadow-soft border border-outline-variant/30">
          <h3 className="font-headline-md text-headline-md text-on-background mb-stack-lg">
            Monthly Overview
          </h3>
          <MonthlyCalendar />
        </div>

        {/* Hall of Fame */}
        <div className="lg:col-span-5 bg-surface-container-lowest dark:bg-surface-container-high
          rounded-2xl p-stack-lg shadow-soft border border-outline-variant/30">
          <h3 className="font-headline-md text-headline-md text-on-background mb-stack-lg">
            Hall of Fame
          </h3>
          <div className="space-y-stack-md">
            {habits?.map((habit) => (
              <HallOfFameRow key={habit.id} habitId={habit.id} habitName={habit.name} icon={habit.icon} />
            ))}
            {(!habits || habits.length === 0) && (
              <p className="text-on-surface-variant font-body-md text-body-md opacity-60 py-4">
                Add habits to see your streaks here.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── Habit Deep Dive Cards ────────────────────────────────────────── */}
      {habits && habits.length > 0 && (
        <div>
          <h3 className="font-headline-md text-headline-md text-on-background mb-stack-lg">
            Habit Deep Dive
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {habits.slice(0, 6).map((habit) => (
              <HabitDeepDiveCard key={habit.id} habitId={habit.id} habitName={habit.name} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────

function MonthlyCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const startOffset = (firstDay + 6) % 7; // make Mon=0

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayHeaders = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <>
      <div className="flex items-center justify-between mb-stack-md">
        <span className="font-label-md text-label-md text-on-surface-variant">
          {monthNames[month]} {year}
        </span>
        <div className="flex gap-2 items-center text-label-sm text-on-surface-variant">
          <span className="w-3 h-3 rounded-sm bg-primary-container inline-block" /> Completed
          <span className="w-3 h-3 rounded-sm bg-surface-container-high inline-block ml-2" /> Missed
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center font-label-sm text-label-sm text-on-surface-variant mb-2">
        {dayHeaders.map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: startOffset }).map((_, i) => (
          <div key={`e-${i}`} className="aspect-square" />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const isPast = day < now.getDate();
          const isToday = day === now.getDate();
          const isFuture = day > now.getDate();
          return (
            <div
              key={day}
              className={`aspect-square flex items-center justify-center rounded-lg text-label-sm font-bold transition-all
                ${isToday ? 'border-2 border-primary-container text-primary dark:text-primary-fixed-dim' : ''}
                ${isPast ? 'bg-primary-container text-white cursor-default' : ''}
                ${isFuture ? 'bg-surface-container-low dark:bg-surface-container text-on-surface-variant opacity-30' : ''}
              `}
            >
              {day}
            </div>
          );
        })}
      </div>
    </>
  );
}

function HallOfFameRow({ habitId, habitName, icon }: { habitId: string; habitName: string; icon: string }) {
  const { data: stats } = useHabitStats(habitId);

  return (
    <div className="flex items-center justify-between p-stack-md rounded-xl
      hover:bg-surface-container-low dark:hover:bg-surface-container transition-colors">
      <div className="flex items-center gap-stack-md">
        <div className="w-12 h-12 rounded-full bg-primary-container/20 dark:bg-surface-container flex items-center justify-center">
          <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim">{icon}</span>
        </div>
        <div>
          <h4 className="font-label-md text-label-md text-on-surface">{habitName}</h4>
          <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70">
            Best: {stats?.longestStreak ?? '—'} days
          </p>
        </div>
      </div>
      <div className="text-right">
        <span className="font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim block">
          {stats?.currentStreak ?? '—'}
        </span>
        <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Current</span>
      </div>
    </div>
  );
}

function HabitDeepDiveCard({ habitId, habitName }: { habitId: string; habitName: string }) {
  const { data: stats } = useHabitStats(habitId);
  const last7 = stats?.last30Days.slice(-7) ?? [];
  const maxVal = Math.max(...last7.map((d) => (d.completed ? 1 : 0)), 1);

  return (
    <div className="bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl p-stack-lg
      shadow-soft border border-outline-variant/30 flex flex-col">
      <div className="flex justify-between items-start mb-stack-md">
        <div>
          <h4 className="font-headline-md text-headline-md text-on-background">
            {habitName}
          </h4>
          <p className="font-label-sm text-label-sm text-on-surface-variant">Last 7 Days</p>
        </div>
        <div className="w-10 h-10 rounded-full border-4 flex items-center justify-center
          border-primary-container">
          <span className="font-label-sm text-label-sm font-bold text-primary dark:text-primary-fixed-dim">
            {Math.round((stats?.weeklyCompletion ?? 0) * 100)}%
          </span>
        </div>
      </div>

      {/* Mini bar chart */}
      <div className="h-16 flex items-end gap-1 mb-stack-md">
        {last7.map((d, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-full transition-all
              ${d.completed ? 'bg-primary-container' : 'bg-surface-container-high dark:bg-surface-container'}`}
            style={{ height: `${d.completed ? 100 : 15}%` }}
          />
        ))}
      </div>

      <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
        <span>Streak: {stats?.currentStreak ?? 0}d</span>
        <span className={`font-bold ${(stats?.weeklyCompletion ?? 0) >= 0.8 ? 'text-primary dark:text-primary-fixed-dim' :
          (stats?.weeklyCompletion ?? 0) >= 0.5 ? 'text-tertiary' : 'text-secondary'
          }`}>
          {(stats?.weeklyCompletion ?? 0) >= 0.8 ? 'On Fire!' :
            (stats?.weeklyCompletion ?? 0) >= 0.5 ? 'Steady' : 'Needs Work'}
        </span>
      </div>
    </div>
  );
}
