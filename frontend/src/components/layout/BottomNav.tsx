import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const tabs = [
  { to: '/',          label: 'Home',    icon: 'dashboard' },
  { to: '/progress',  label: 'Stats',   icon: 'trending_up' },
  { to: '/challenges',label: 'League',  icon: 'emoji_events' },
  { to: '/discover',  label: 'Explore', icon: 'explore' },
  { to: '/profile',   label: 'Profile', icon: 'person' },
];

export default function BottomNav() {
  const navigate = useNavigate();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50
      bg-surface-container-lowest
      border-t border-outline-variant/20 h-16
      flex items-center justify-around px-margin-mobile">

      {/* First 2 tabs */}
      {tabs.slice(0, 2).map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 transition-all active-scale
            ${isActive
              ? 'text-primary dark:text-primary-fixed-dim'
              : 'text-on-surface-variant opacity-60'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}>{icon}</span>
              <span className="text-[10px] font-bold font-label-sm">{label}</span>
            </>
          )}
        </NavLink>
      ))}

      {/* Center floating Add button */}
      <div className="relative -top-5">
        <button
          onClick={() => navigate('/add')}
          className="w-14 h-14 bg-primary text-on-primary rounded-full shadow-elevated
            flex items-center justify-center hover:scale-105 active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      {/* Last 2 tabs */}
      {tabs.slice(2).map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 transition-all active-scale
            ${isActive
              ? 'text-primary dark:text-primary-fixed-dim'
              : 'text-on-surface-variant opacity-60'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}>{icon}</span>
              <span className="text-[10px] font-bold font-label-sm">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
