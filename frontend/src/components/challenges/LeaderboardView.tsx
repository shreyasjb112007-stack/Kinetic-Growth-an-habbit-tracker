import React from 'react';
import type { UserRank } from '../../api/challenges';

interface LeaderboardViewProps {
  ranks: UserRank[];
  title: string;
}

export default function LeaderboardView({ ranks, title }: LeaderboardViewProps) {
  return (
    <div className="bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl border border-outline-variant/30 overflow-hidden shadow-soft">
      <div className="p-4 border-b border-outline-variant/30 bg-surface-container-low dark:bg-surface-container font-semibold text-on-surface">
        {title}
      </div>
      <div className="divide-y divide-outline-variant/20">
        {ranks.map((r, idx) => (
          <div key={r.userId} className="flex items-center justify-between p-4 hover:bg-surface-container-low dark:hover:bg-surface-container transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary-container/20 text-primary flex items-center justify-center font-bold text-sm">
                #{idx + 1}
              </div>
              <div>
                <p className="font-medium text-on-surface">{r.user.name}</p>
                <p className="text-xs text-on-surface-variant opacity-70">Rank: {r.rank || idx + 1}</p>
              </div>
            </div>
            <div className="font-bold text-primary">
              {Math.round(r.weeklyConsistency * 100)}%
            </div>
          </div>
        ))}
        {ranks.length === 0 && (
          <div className="p-8 text-center text-on-surface-variant opacity-70">
            No participants yet.
          </div>
        )}
      </div>
    </div>
  );
}
