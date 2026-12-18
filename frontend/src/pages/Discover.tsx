import React, { useState } from 'react';
import { useRecommendations } from '../api/hooks';
import RecommendationCard from '../components/ui/RecommendationCard';
import { useNavigate } from 'react-router-dom';

export default function Discover() {
  const { data, isLoading } = useRecommendations();
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  const filtered = data?.habits.filter(
    (h) => activeCategory === 'All' || h.category === activeCategory
  ) ?? [];

  return (
    <div className="space-y-stack-lg">

      {/* ── Hero Banner ──────────────────────────────────────────────────── */}
      <section>
        <div className="relative overflow-hidden rounded-3xl bg-secondary-container
          dark:bg-surface-container-high p-8 md:p-12 text-on-secondary min-h-[260px]
          flex flex-col justify-center">

          <div className="relative z-10 max-w-lg">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full
              font-label-md text-label-md text-white mb-4 inline-block">
              Featured Collection
            </span>
            <h2 className="font-headline-lg text-headline-lg md:text-display text-white mb-3">
              Build Your Perfect Morning
            </h2>
            <p className="font-body-lg text-body-lg text-white opacity-90 mb-6">
              The first 90 minutes of your day set the tone for everything that follows.
              Build rituals that compound.
            </p>
            <button
              onClick={() => setActiveCategory('Morning')}
              className="px-6 py-3 bg-white text-on-secondary-fixed rounded-xl font-bold
                font-label-md text-label-md hover:bg-secondary-fixed
                active:scale-95 transition-all shadow-soft"
            >
              Explore Morning Habits
            </button>
          </div>

          {/* Background decoration */}
          <div className="absolute -right-8 -top-8 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined filled text-white text-[200px]">wb_sunny</span>
          </div>
          <div className="absolute right-16 bottom-8 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined filled text-white text-[120px]">self_improvement</span>
          </div>
        </div>
      </section>

      {/* ── Category Filter Chips ────────────────────────────────────────── */}
      <section>
        <h3 className="font-headline-md text-headline-md text-on-background mb-stack-md">
          Browse by Category
        </h3>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {(data?.categories ?? ['All']).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full font-label-md text-label-md transition-all active-scale
                ${activeCategory === cat
                  ? 'bg-primary text-on-primary shadow-soft'
                  : 'bg-surface-container-low dark:bg-surface-container text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-high'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── Planner Generator Card ────────────────────────────────────────── */}
      <div
        onClick={() => navigate('/add')}
        className="bg-primary-container rounded-2xl p-stack-lg relative overflow-hidden
          group cursor-pointer active-scale transition-transform">
        <div className="relative z-10">
          <h3 className="font-headline-md text-headline-md text-on-primary-container mb-2">
            Planner Habit Generator
          </h3>
          <p className="font-body-md text-body-md text-on-primary-container opacity-90 mb-4">
            Tell us your goals and we'll suggest the perfect habit stack to get you there.
          </p>
          <button className="px-5 py-2 bg-on-primary-container text-white rounded-lg
            font-label-md text-label-md hover:opacity-90 transition-opacity">
            Build My Plan →
          </button>
        </div>
        <div className="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
          <span className="material-symbols-outlined filled text-[140px] text-on-primary-container">psychology</span>
        </div>
      </div>

      {/* ── Habit List ────────────────────────────────────────────────────── */}
      <section className="space-y-stack-md">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-md text-headline-md text-on-background">
            {activeCategory === 'All' ? 'All Habits' : activeCategory} ({filtered.length})
          </h3>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-stack-md">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-surface-container-high dark:bg-surface-container rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-12 gap-4 text-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant opacity-40">search_off</span>
            <p className="font-body-md text-body-md text-on-surface-variant">
              No habits in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
            {filtered.map((rec) => (
              <RecommendationCard key={rec.id} rec={rec} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
