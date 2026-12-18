import React from 'react';
import type { Challenge } from '../../api/challenges';
import { useJoinChallenge } from '../../api/challenges';

export default function ChallengeList({ challenges }: { challenges: Challenge[] }) {
  const joinMutation = useJoinChallenge();

  if (!challenges || challenges.length === 0) {
    return <div className="text-gray-500 py-4">No active challenges found.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {challenges.map(c => {
        const isJoined = c.participants && c.participants.length > 0;
        return (
          <div key={c.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-900">{c.name}</h3>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full uppercase font-semibold">
                {c.type === 'streak' ? 'Streak' : 'Count'}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4 flex-grow">{c.description || 'No description provided.'}</p>
            <div className="flex items-center justify-between mt-auto">
              <div className="text-xs text-gray-500">
                {c._count?.participants || 0} participants
              </div>
              {isJoined ? (
                <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">Joined</span>
              ) : (
                <button
                  className="text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                  onClick={() => joinMutation.mutate(c.id)}
                  disabled={joinMutation.isPending}
                >
                  {joinMutation.isPending ? 'Joining...' : 'Join'}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
