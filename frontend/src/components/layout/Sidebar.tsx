import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useThemeStore } from '../../store/useThemeStore';

const navItems = [
  { to: '/',              label: 'Dashboard',  icon: 'dashboard' },
  { to: '/progress',     label: 'Progress',   icon: 'trending_up' },
  { to: '/discover',     label: 'Discover',   icon: 'explore' },
  { to: '/challenges',   label: 'Challenges', icon: 'emoji_events' },
  { to: '/add',          label: 'Add Habit',  icon: 'add_circle' },
];

export default function Sidebar() {
  const { logout, user } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0
      bg-surface-container-lowest shadow-sm z-50
      py-stack-lg px-stack-md">

      {/* Brand */}
      <div className="mb-stack-lg px-2 flex items-center gap-stack-sm">
        <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center">
          <span className="material-symbols-outlined filled text-on-primary-container">bolt</span>
        </div>
        <div>
          <div className="font-headline-md text-headline-md font-black text-primary dark:text-primary-fixed-dim leading-tight">
            Kinetic Growth
          </div>
          <div className="font-label-sm text-label-sm text-on-surface-variant opacity-70">
            Momentum & Clarity
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all active-scale font-label-md text-label-md
              ${isActive
                ? 'text-primary dark:text-primary-fixed-dim font-bold border-r-4 border-primary dark:border-primary-fixed-dim bg-surface-container dark:bg-surface-container-high'
                : 'text-on-surface-variant opacity-80 hover:bg-surface-container-high dark:hover:bg-surface-container'
              }`
            }
          >
            <span className="material-symbols-outlined">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="mt-auto space-y-3">
        {/* User info */}
        <div className="px-3 py-2 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-label-md">
            {user?.name?.[0]?.toUpperCase() ?? 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-label-md text-label-md text-on-surface truncate">{user?.name}</div>
            <div className="font-label-sm text-label-sm text-on-surface-variant opacity-60 truncate">{user?.email}</div>
          </div>
        </div>

        {/* Theme toggle + logout */}
        <div className="flex gap-2 px-1">
          <button
            onClick={toggleTheme}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg
              bg-surface-container-low dark:bg-surface-container text-on-surface-variant
              hover:bg-surface-container-high transition-colors font-label-md text-label-md"
          >
            <span className="material-symbols-outlined text-[18px]">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center p-2 rounded-lg
              text-on-surface-variant hover:bg-error-container hover:text-error transition-colors"
            title="Sign out"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
