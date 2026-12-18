import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';

const PAGE_TITLES: Record<string, string> = {
  '/':           "Today's Focus",
  '/progress':   'Your Momentum',
  '/discover':   'Discover',
  '/challenges': 'Challenges & League',
  '/add':        'Build Momentum',
  '/profile':    'Profile',
};

// Placeholder notifications — swap with real API data when the backend endpoint is ready
const PLACEHOLDER_NOTIFICATIONS: { id: string; icon: string; title: string; body: string; time: string }[] = [];

export default function TopBar() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useThemeStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const title = PAGE_TITLES[pathname] ?? 'Kinetic Growth';

  // Close panel when clicking outside
  useEffect(() => {
    if (!notifOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [notifOpen]);

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 z-40
      bg-surface shadow-soft h-16 flex items-center">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop w-full h-full max-w-container-max mx-auto">

        {/* Mobile logo / Desktop page title */}
        <div>
          <h1 className="md:hidden font-headline-md text-headline-md font-black text-primary dark:text-primary-fixed-dim">
            Kinetic Growth
          </h1>
          <span className="hidden md:block font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim">
            {title}
          </span>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* New Habit button (tablet+) */}
          <button
            onClick={() => navigate('/add')}
            className="hidden sm:flex items-center gap-1 px-4 py-1.5
              bg-primary-container text-on-primary-container
              rounded-full font-label-md text-label-md
              hover:opacity-90 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Habit
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-on-surface-variant
              hover:bg-surface-container-low dark:hover:bg-surface-container transition-colors"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className="material-symbols-outlined">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              id="topbar-notifications-btn"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="p-2 rounded-full text-on-surface-variant
                hover:bg-surface-container-low dark:hover:bg-surface-container transition-colors"
              title="Notifications"
            >
              <span className="material-symbols-outlined">notifications</span>
            </button>
            {/* Badge dot — only shown when there are notifications */}
            {PLACEHOLDER_NOTIFICATIONS.length > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full pointer-events-none" />
            )}

            {/* Dropdown panel */}
            {notifOpen && (
              <div
                id="notifications-panel"
                className="absolute right-0 top-12 w-80 rounded-2xl shadow-elevated
                  bg-surface-container-lowest dark:bg-surface-container-high
                  border border-outline-variant/30 z-50 overflow-hidden"
              >
                {/* Panel header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant/30">
                  <span className="font-headline-md text-headline-md text-on-background text-base">
                    Notifications
                  </span>
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="text-on-surface-variant hover:text-on-surface transition-colors"
                    title="Close"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>

                {/* Panel body */}
                {PLACEHOLDER_NOTIFICATIONS.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 px-4 gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant opacity-40 text-[48px]">
                      notifications_off
                    </span>
                    <p className="font-body-md text-body-md text-on-surface-variant opacity-60 text-center">
                      No notifications yet.
                      <br />
                      We'll remind you about your habits here.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-outline-variant/20 max-h-80 overflow-y-auto">
                    {PLACEHOLDER_NOTIFICATIONS.map((n) => (
                      <li key={n.id} className="flex gap-3 px-4 py-3 hover:bg-surface-container-low dark:hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim mt-0.5 text-[20px]">
                          {n.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-label-md text-label-md text-on-surface truncate">{n.title}</p>
                          <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70 truncate">{n.body}</p>
                        </div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant opacity-50 shrink-0">{n.time}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Avatar */}
          <button
            id="topbar-profile-btn"
            onClick={() => navigate('/profile')}
            title="View profile"
            className="w-8 h-8 rounded-full bg-primary-container border-2 border-surface-container-high
              flex items-center justify-center text-on-primary-container font-bold text-label-md
              hover:opacity-80 active:scale-95 transition-all cursor-pointer"
          >
            {user?.name?.[0]?.toUpperCase() ?? 'U'}
          </button>
        </div>
      </div>
    </header>
  );
}

