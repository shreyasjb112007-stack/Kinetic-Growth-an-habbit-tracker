import React from 'react';
import type { TodayHabit } from '../../types';

interface HabitCardProps {
  habit: TodayHabit;
  onToggle: (habitId: string, completed: boolean) => void;
  onShare?: (habit: TodayHabit, e: React.MouseEvent) => void;
  isLoading?: boolean;
}

export default function HabitCard({ habit, onToggle, onShare, isLoading }: HabitCardProps) {
  const { completedToday } = habit;

  const handleClick = () => {
    if (!isLoading) onToggle(habit.id, !completedToday);
  };

  return (
    <div
      onClick={handleClick}
      className={`relative bg-surface-container-lowest dark:bg-surface-container-high
        rounded-xl p-6 shadow-soft border border-outline-variant/30
        flex items-center gap-stack-lg cursor-pointer
        hover:bg-surface-container-low dark:hover:bg-surface-container
        active-scale transition-all select-none
        ${completedToday ? 'border-l-4 border-l-primary' : ''}`}
    >
      {/* Icon circle */}
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all
          ${completedToday
            ? 'bg-primary text-on-primary shadow-soft'
            : 'border-4 border-primary-container text-primary-container'
          }`}
      >
        {isLoading ? (
          <span className="material-symbols-outlined text-3xl animate-spin">refresh</span>
        ) : (
          <span className={`material-symbols-outlined text-3xl ${completedToday ? 'filled' : ''}`}>
            {completedToday ? 'check_circle' : habit.icon}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className={`font-headline-md text-headline-md text-on-background
          ${completedToday ? 'line-through opacity-60' : ''}`}>
          {habit.name}
        </h4>
        <p className="font-label-md text-label-md text-on-surface-variant opacity-70 truncate">
          {completedToday && habit.completedAt
            ? `Completed at ${new Date(habit.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
            : `${habit.category} • ${habit.frequency}`
          }
        </p>
      </div>

      {/* Right badge & Share */}
      <div className="flex items-center gap-2">
        {onShare && habit.currentStreak > 0 && (
          <button
            type="button"
            title="Share Streak"
            onClick={(e) => {
              e.stopPropagation();
              onShare(habit, e);
            }}
            className="p-1.5 rounded-full hover:bg-surface-container-highest text-on-surface-variant hover:text-primary transition-colors active-scale"
          >
            <span className="material-symbols-outlined text-[18px]">share</span>
          </button>
        )}
        {completedToday ? (
          <div className="px-2 py-1 bg-surface-container-high dark:bg-surface-container rounded text-primary dark:text-primary-fixed-dim font-bold text-label-sm whitespace-nowrap">
            +{Math.min(habit.currentStreak * 5 + 10, 50)} XP
          </div>
        ) : (
          habit.currentStreak > 0 && (
            <div className="flex items-center gap-1 px-2 py-1 bg-tertiary-fixed rounded-full text-on-tertiary-fixed text-label-sm font-bold whitespace-nowrap">
              <span className="material-symbols-outlined filled text-[14px]">local_fire_department</span>
              {habit.currentStreak}
            </div>
          )
        )}
      </div>
    </div>
  );
}
