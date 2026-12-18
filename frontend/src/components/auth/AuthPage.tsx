import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLogin, useRegister } from '../../api/hooks';
import { useAuthStore } from '../../store/useAuthStore';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const login = useLogin();
  const register = useRegister();
  const { login: storeLogin } = useAuthStore();
  const navigate = useNavigate();

  const isPending = login.isPending || register.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const result =
        mode === 'login'
          ? await login.mutateAsync({ email: form.email, password: form.password })
          : await register.mutateAsync({ name: form.name, email: form.email, password: form.password });

      storeLogin(result.user, result.token);
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-margin-mobile">
      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-stack-lg">
          <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mx-auto mb-stack-md shadow-soft">
            <span className="material-symbols-outlined filled text-on-primary-container text-3xl">bolt</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed-dim font-black">
            Kinetic Growth
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant opacity-70 mt-1">
            Momentum & Clarity
          </p>
        </div>

        {/* Card */}
        <div className="bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl shadow-soft p-stack-lg">

          {/* Tab toggle */}
          <div className="flex gap-1 bg-surface-container-low dark:bg-surface-container rounded-xl p-1 mb-stack-lg">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => { setMode(m); setError(''); }}
                className={`flex-1 py-2 rounded-lg font-label-md text-label-md capitalize transition-all
                  ${mode === m
                    ? 'bg-surface-container-lowest dark:bg-surface-container-high shadow-soft text-primary dark:text-primary-fixed-dim'
                    : 'text-on-surface-variant opacity-70 hover:opacity-100'
                  }`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-stack-md">

            {mode === 'register' && (
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Alex Chen"
                  value={form.name}
                  required
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-surface-container-low dark:bg-surface-container border-0 rounded-xl
                    px-stack-md py-stack-sm font-body-md text-body-md
                    text-on-surface
                    placeholder:text-on-surface-variant placeholder:opacity-50
                    focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
            )}

            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                required
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-surface-container-low dark:bg-surface-container border-0 rounded-xl
                  px-stack-md py-stack-sm font-body-md text-body-md
                  text-on-surface
                  placeholder:text-on-surface-variant placeholder:opacity-50
                  focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant opacity-80 mb-unit">
                Password
              </label>
              <input
                type="password"
                placeholder={mode === 'register' ? 'Min. 6 characters' : '••••••••'}
                value={form.password}
                required
                minLength={6}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-surface-container-low dark:bg-surface-container border-0 rounded-xl
                  px-stack-md py-stack-sm font-body-md text-body-md
                  text-on-surface
                  placeholder:text-on-surface-variant placeholder:opacity-50
                  focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-stack-sm bg-error-container rounded-xl">
                <span className="material-symbols-outlined text-error text-[18px]">error_outline</span>
                <p className="font-label-md text-label-md text-error">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl
                font-label-md text-label-md hover:scale-[1.02] active:scale-95 transition-all
                flex items-center justify-center gap-2 shadow-soft
                disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isPending ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">
                    {mode === 'login' ? 'login' : 'person_add'}
                  </span>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                </>
              )}
            </button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-stack-md p-stack-sm bg-surface-container-low dark:bg-surface-container rounded-xl text-center">
            <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70">
              Demo: <span className="font-bold">demo@kineticgrowth.app</span> / <span className="font-bold">password123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
