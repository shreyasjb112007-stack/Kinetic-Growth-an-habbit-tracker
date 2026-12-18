import React, { useState } from 'react';
import { useCreateHabit } from '../api/hooks';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = [
  'Health & Fitness',
  'Mindfulness',
  'Productivity',
  'Learning',
  'Relationships',
  'General',
];

const FREQUENCIES = ['daily', 'weekly'] as const;

const ICONS = [
  'directions_run', 'water_drop', 'self_improvement', 'menu_book',
  'fitness_center', 'auto_stories', 'psychology', 'school',
  'favorite', 'star', 'bolt', 'local_fire_department',
];

const COLORS = [
  '#006c49', '#10b981', '#0058be', '#2170e4',
  '#e29100', '#855300', '#ba1a1a', '#3c4a42',
];

const TEMPLATES = [
  { name: 'Hydration Pro',  category: 'Health & Fitness', icon: 'water_drop',      color: '#2170e4', frequency: 'daily' as const, reminderTime: '09:00' },
  { name: 'Deep Reading',   category: 'Learning',         icon: 'menu_book',        color: '#0058be', frequency: 'daily' as const, reminderTime: '20:00' },
  { name: 'Active Movement',category: 'Health & Fitness', icon: 'fitness_center',   color: '#006c49', frequency: 'daily' as const, reminderTime: '07:00' },
  { name: 'Digital Detox',  category: 'Mindfulness',      icon: 'self_improvement', color: '#3c4a42', frequency: 'daily' as const, reminderTime: '21:00' },
];

export default function AddHabit() {
  const createHabit = useCreateHabit();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    category: 'Health & Fitness',
    frequency: 'daily' as 'daily' | 'weekly',
    reminderTime: '08:00',
    icon: 'star',
    color: '#006c49',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Habit name is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    await createHabit.mutateAsync({
      name: form.name.trim(),
      category: form.category,
      frequency: form.frequency,
      reminderTime: form.reminderTime,
      icon: form.icon,
      color: form.color,
    });
    navigate('/');
  };

  const applyTemplate = (t: typeof TEMPLATES[number]) => {
    setForm({ ...form, ...t });
  };

  return (
    <div className="space-y-stack-lg">

      {/* Header */}
      <div>
        <h2 className="font-headline-lg text-headline-lg text-on-background">
          Build Momentum
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant opacity-70">
          Every small step brings you closer to your optimal self.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">

        {/* ── Form ──────────────────────────────────────────────────────── */}
        <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-surface-container-high
          rounded-2xl shadow-soft p-stack-lg">
          <form onSubmit={handleSubmit} className="space-y-stack-md">

            {/* Habit Name */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                Habit Name
              </label>
              <input
                type="text"
                placeholder="e.g., Morning Meditation"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={`w-full bg-surface-container-low dark:bg-surface-container border-0 rounded-xl
                  px-stack-md py-stack-sm font-body-md text-body-md
                  text-on-surface
                  placeholder:text-on-surface-variant placeholder:opacity-50
                  focus:outline-none focus:ring-2 focus:ring-primary-container
                  transition-shadow
                  ${errors.name ? 'ring-2 ring-error' : ''}`}
              />
              {errors.name && (
                <p className="mt-1 font-label-sm text-label-sm text-error">{errors.name}</p>
              )}
            </div>

            {/* Category + Frequency */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-surface-container-low dark:bg-surface-container border-0 rounded-xl
                    px-stack-md py-stack-sm font-body-md text-body-md
                    text-on-surface
                    focus:outline-none focus:ring-2 focus:ring-primary-container"
                >
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                  Frequency
                </label>
                <div className="flex gap-stack-sm">
                  {FREQUENCIES.map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setForm({ ...form, frequency: freq })}
                      className={`flex-1 py-stack-sm rounded-xl font-label-md text-label-md capitalize transition-all active-scale
                        ${form.frequency === freq
                          ? 'bg-primary-container text-on-primary-container shadow-soft'
                          : 'bg-surface-container-low dark:bg-surface-container text-on-surface-variant opacity-70 hover:bg-surface-container-high'
                        }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reminder Time */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                Reminder Time
              </label>
              <input
                type="time"
                value={form.reminderTime}
                onChange={(e) => setForm({ ...form, reminderTime: e.target.value })}
                className="w-full bg-surface-container-low dark:bg-surface-container border-0 rounded-xl
                  px-stack-md py-stack-sm font-body-md text-body-md
                  text-on-surface
                  focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            {/* Icon Picker */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                Icon
              </label>
              <div className="flex flex-wrap gap-2">
                {ICONS.map((ic) => (
                  <button
                    key={ic}
                    type="button"
                    onClick={() => setForm({ ...form, icon: ic })}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all active-scale
                      ${form.icon === ic
                        ? 'bg-primary-container text-on-primary-container shadow-soft scale-110'
                        : 'bg-surface-container-low dark:bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                      }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{ic}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Picker */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                Color
              </label>
              <div className="flex gap-3 flex-wrap">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({ ...form, color: c })}
                    className={`w-8 h-8 rounded-full transition-all active-scale
                      ${form.color === c ? 'ring-4 ring-offset-2 ring-primary scale-125' : 'hover:scale-110'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="flex items-center gap-3 p-stack-md rounded-xl bg-surface-container-low dark:bg-surface-container">
              <div className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: form.color + '22' }}>
                <span className="material-symbols-outlined text-[24px]" style={{ color: form.color }}>
                  {form.icon}
                </span>
              </div>
              <div>
                <div className="font-label-md text-label-md text-on-surface font-bold">
                  {form.name || 'Your Habit Name'}
                </div>
                <div className="font-label-sm text-label-sm text-on-surface-variant opacity-70">
                  {form.category} · {form.frequency}
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={createHabit.isPending}
              className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl
                font-label-md text-label-md hover:scale-[1.02] active:scale-95 transition-all
                flex items-center justify-center gap-unit shadow-soft
                disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined">add_circle</span>
              {createHabit.isPending ? 'Creating…' : 'Start This Habit'}
            </button>

            {createHabit.isError && (
              <p className="text-center font-label-md text-label-md text-error">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>

        {/* ── Templates Sidebar ────────────────────────────────────────── */}
        <div className="lg:col-span-5 space-y-stack-md">
          <h3 className="font-headline-md text-headline-md text-on-surface px-unit">
            Common Templates
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-stack-md">
            {TEMPLATES.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => applyTemplate(t)}
                className="group bg-surface-container-lowest dark:bg-surface-container-high
                  p-stack-md rounded-xl shadow-soft flex items-center gap-stack-md
                  hover:bg-surface-container-low dark:hover:bg-surface-container
                  transition-all text-left active-scale"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: t.color + '22' }}>
                  <span className="material-symbols-outlined" style={{ color: t.color }}>{t.icon}</span>
                </div>
                <div>
                  <div className="font-label-md text-label-md font-bold text-on-surface group-hover:text-primary dark:group-hover:text-primary-fixed-dim transition-colors">
                    {t.name}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant opacity-70">
                    {t.category} · {t.frequency}
                  </div>
                </div>
                <span className="ml-auto material-symbols-outlined text-[18px] text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity">
                  arrow_forward
                </span>
              </button>
            ))}
          </div>

          {/* Did you know card */}
          <div className="bg-primary-container rounded-2xl p-stack-lg relative overflow-hidden group">
            <div className="relative z-10">
              <div className="font-headline-md text-headline-md font-bold text-on-primary-container mb-unit">
                Did you know?
              </div>
              <p className="font-body-md text-body-md text-on-primary-container opacity-90">
                Starting with just one habit increases your success rate by 80%. Focus on consistency first!
              </p>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
              <span className="material-symbols-outlined filled text-[120px] text-on-primary-container">lightbulb</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
