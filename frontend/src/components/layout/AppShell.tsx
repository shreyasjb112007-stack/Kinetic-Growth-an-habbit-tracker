import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import TopBar from './TopBar';
import { useNavigate } from 'react-router-dom';

export default function AppShell() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Top bar (both mobile & desktop) */}
      <TopBar />

      {/* Page content */}
      <main className="pt-16 pb-24 md:pb-8 md:pl-64 min-h-screen">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-lg">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom nav */}
      <BottomNav />

      {/* Desktop floating Add button */}
      <button
        onClick={() => navigate('/add')}
        className="hidden md:flex fixed bottom-stack-lg right-stack-lg w-16 h-16
          bg-primary text-on-primary rounded-full items-center justify-center
          shadow-elevated hover:scale-110 active:scale-90 transition-all z-50 group"
        aria-label="Quick Add Habit"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
        <span className="absolute right-full mr-4 px-3 py-1 bg-inverse-surface text-inverse-on-surface
          rounded-lg text-label-md font-bold whitespace-nowrap
          opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Quick Add Habit
        </span>
      </button>
    </div>
  );
}
