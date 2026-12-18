import React, { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? '');
  const [email] = useState(user?.email ?? '');
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    // Placeholder: wire to PATCH /auth/profile when backend supports it
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleLogout() {
    logout();
    navigate('/auth', { replace: true });
  }

  const initials = user?.name?.[0]?.toUpperCase() ?? 'U';
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—';

  return (
    <div className="space-y-stack-lg max-w-2xl mx-auto">

      {/* Header */}
      <div>
        <p className="text-primary dark:text-primary-fixed-dim font-label-md text-label-md uppercase tracking-widest mb-1">
          Account
        </p>
        <h2 className="font-headline-lg text-headline-lg text-on-background">
          Your Profile
        </h2>
      </div>

      {/* Avatar Card */}
      <div className="bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl p-stack-lg shadow-soft border border-outline-variant/30 flex items-center gap-stack-lg">
        <div className="w-20 h-20 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-display shrink-0">
          {initials}
        </div>
        <div>
          <h3 className="font-headline-md text-headline-md text-on-background">{user?.name}</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">{user?.email}</p>
          <p className="font-label-sm text-label-sm text-on-surface-variant opacity-60 mt-1">
            Member since {joinedDate}
          </p>
        </div>
      </div>

      {/* Edit Form */}
      <div className="bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl p-stack-lg shadow-soft border border-outline-variant/30">
        <h3 className="font-headline-md text-headline-md text-on-background mb-stack-lg">
          Edit Details
        </h3>
        <form onSubmit={handleSave} className="space-y-stack-md">
          <div>
            <label className="block font-label-md text-label-md text-on-surface-variant mb-1" htmlFor="profile-name">
              Display Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-outline-variant bg-surface-container-low dark:bg-surface-container px-4 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary dark:focus:border-primary-fixed-dim transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface-variant mb-1" htmlFor="profile-email">
              Email <span className="opacity-50">(cannot be changed)</span>
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              readOnly
              className="w-full rounded-xl border border-outline-variant bg-surface-container dark:bg-surface-container-high px-4 py-3 font-body-md text-body-md text-on-surface-variant opacity-60 cursor-not-allowed"
            />
          </div>
          <button
            id="profile-save-btn"
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-container text-on-primary-container font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Sign Out */}
      <div className="bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl p-stack-lg shadow-soft border border-error/30">
        <h3 className="font-headline-md text-headline-md text-on-background mb-stack-md">
          Account Actions
        </h3>
        <button
          id="profile-logout-btn"
          onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-error text-error font-label-md text-label-md hover:bg-error-container dark:hover:bg-error-container/20 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          Sign Out
        </button>
      </div>
    </div>
  );
}

