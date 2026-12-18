import React from 'react';
import type { UserRank } from '../../api/challenges';

interface LeaderboardViewProps {
  ranks: UserRank[];
  title: string;
}

export default function LeaderboardView({ ranks, title }: LeaderboardViewProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="p-4 border-b border-gray-200 bg-gray-50 font-semibold text-gray-800">
        {title}
      </div>
      <div className="divide-y divide-gray-100">
        {ranks.map((r, idx) => (
          <div key={r.userId} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                #{idx + 1}
              </div>
              <div>
                <p className="font-medium text-gray-900">{r.user.name}</p>
                <p className="text-xs text-gray-500">Rank: {r.rank || idx + 1}</p>
              </div>
            </div>
            <div className="font-bold text-emerald-600">
              {Math.round(r.weeklyConsistency * 100)}%
            </div>
          </div>
        ))}
        {ranks.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No participants yet.
          </div>
        )}
      </div>
    </div>
  );
}
