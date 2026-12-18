import React from 'react';
import type { Recommendation } from '../../types';
import { useCreateHabit } from '../../api/hooks';
import { useNavigate } from 'react-router-dom';

interface RecommendationCardProps {
  rec: Recommendation;
  compact?: boolean;
}

export default function RecommendationCard({ rec, compact }: RecommendationCardProps) {
  const createHabit = useCreateHabit();
  const navigate = useNavigate();

  const handleAdd = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await createHabit.mutateAsync({
      name: rec.name,
      category: rec.category,
      icon: rec.icon,
      color: rec.color,
      frequency: 'daily',
    });
    navigate('/');
  };

  const difficultyColors: Record<string, string> = {
    Easy:   'bg-primary-container/20 text-primary',
    Medium: 'bg-tertiary-fixed text-on-tertiary-fixed',
    Hard:   'bg-error-container text-error',
  };

  if (compact) {
    return (
      <div className="min-w-[280px] rounded-xl p-stack-md shadow-soft relative overflow-hidden
        flex flex-col justify-between h-48 active-scale transition-transform cursor-pointer"
        style={{ backgroundColor: rec.color + '22', border: `1px solid ${rec.color}33` }}
      >
        <div className="z-10">
          <span className="px-2 py-1 rounded text-label-sm font-bold"
            style={{ backgroundColor: rec.color + '33', color: rec.color }}>
            {rec.category}
          </span>
          <h4 className="font-headline-md text-headline-md text-on-background mt-2">{rec.name}</h4>
        </div>
        <button
          onClick={handleAdd}
          disabled={createHabit.isPending}
          className="z-10 w-fit px-4 py-1.5 bg-primary text-on-primary rounded-full
            font-bold text-label-md hover:opacity-90 active:scale-95 transition-all"
        >
          {createHabit.isPending ? 'Adding…' : 'Start Habit'}
        </button>
        <span className="material-symbols-outlined absolute -right-2 -bottom-2
          opacity-10 text-[100px] pointer-events-none"
          style={{ color: rec.color }}>
          {rec.icon}
        </span>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl p-stack-md
      shadow-soft border border-outline-variant/30 flex items-center gap-stack-md
      hover:bg-surface-container-low dark:hover:bg-surface-container transition-all group cursor-pointer">

      {/* Icon */}
      <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: rec.color + '22' }}>
        <span className="material-symbols-outlined text-[28px]" style={{ color: rec.color }}>
          {rec.icon}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-label-md text-label-md text-on-surface font-bold">
            {rec.name}
          </h4>
          <span className={`px-2 py-0.5 rounded-full text-label-sm font-bold ${difficultyColors[rec.difficulty]}`}>
            {rec.difficulty}
          </span>
        </div>
        <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70 truncate">
          {rec.description}
        </p>
        <span className="text-label-sm text-on-surface-variant opacity-60">{rec.estimatedTime}</span>
      </div>

      {/* Add button */}
      <button
        onClick={handleAdd}
        disabled={createHabit.isPending}
        className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-container text-on-primary-container
          flex items-center justify-center hover:bg-primary hover:text-on-primary
          active:scale-90 transition-all opacity-0 group-hover:opacity-100"
      >
        <span className="material-symbols-outlined text-[20px]">add</span>
      </button>
    </div>
  );
}
