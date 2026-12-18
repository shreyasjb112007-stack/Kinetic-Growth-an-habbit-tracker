import React from 'react';

interface ShareCardProps {
  habitName: string;
  streak: number;
  userName?: string;
  type?: 'streak_milestone' | 'weekly_recap' | 'personal_best';
}

const MILESTONE_LABEL: Record<number, string> = {
  7:   '7-Day Streak! 🔥',
  30:  '30-Day Streak! 💪',
  100: '100-Day Legend! 🏆',
  365: '365-Day Champion! 🌟',
};

export default function ShareCard({ habitName, streak, userName }: ShareCardProps) {
  const label = MILESTONE_LABEL[streak] ?? `${streak}-Day Streak! 🔥`;

  return (
    <div
      style={{
        width: 480,
        height: 270,
        background: 'linear-gradient(135deg, #006c49 0%, #003824 60%, #001f14 100%)',
        borderRadius: 24,
        padding: '32px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: -60, right: -60,
        width: 200, height: 200,
        borderRadius: '50%',
        background: 'rgba(78, 222, 163, 0.15)',
        pointerEvents: 'none',
      }} />

      {/* Top row — branding */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: '#10b981',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontSize: 18, lineHeight: 1 }}>⚡</span>
          </div>
          <span style={{ color: '#4edea3', fontWeight: 700, fontSize: 14, letterSpacing: 1 }}>
            KINETIC GROWTH
          </span>
        </div>
        {userName && (
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
            {userName}
          </span>
        )}
      </div>

      {/* Middle — main achievement */}
      <div>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, margin: 0, marginBottom: 6 }}>
          {habitName}
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{
            color: '#ffffff',
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1,
          }}>
            {streak}
          </span>
          <span style={{ color: '#4edea3', fontSize: 22, fontWeight: 700 }}>Days</span>
        </div>
        <p style={{
          color: '#4edea3',
          fontSize: 18,
          fontWeight: 700,
          margin: 0,
          marginTop: 4,
          letterSpacing: 0.5,
        }}>
          {label}
        </p>
      </div>

      {/* Bottom — tagline */}
      <div style={{
        borderTop: '1px solid rgba(78,222,163,0.2)',
        paddingTop: 12,
      }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, margin: 0, letterSpacing: 0.5 }}>
          Track your habits at kineticgrowth.app
        </p>
      </div>
    </div>
  );
}
