import React from 'react';
import type { Challenge } from '../../api/challenges';
import { useJoinChallenge } from '../../api/challenges';

export default function ChallengeList({ challenges }: { challenges: Challenge[] }) {
  const joinMutation = useJoinChallenge();

  if (!challenges || challenges.length === 0) {
    return <div className="text-on-surface-variant opacity-70 py-4 font-body-md text-body-md">No active challenges found.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {challenges.map(c => {
        const isJoined = c.participants && c.participants.length > 0;
        return (
          <div key={c.id} className="bg-surface-container-lowest dark:bg-surface-container-high p-5 rounded-2xl border border-outline-variant/30 shadow-soft flex flex-col">
            <div className="flex justify-between items-start mb-2 gap-2">
              <h3 className="font-bold text-on-surface font-headline-md text-base">{c.name}</h3>
              <span className="text-xs bg-surface-container-low dark:bg-surface-container text-on-surface-variant px-2 py-1 rounded-full uppercase font-semibold shrink-0">
                {c.type === 'streak' ? 'Streak' : 'Count'}
              </span>
            </div>
            <p className="text-sm text-on-surface-variant opacity-80 mb-4 flex-grow">{c.description || 'No description provided.'}</p>
            <div className="flex items-center justify-between mt-auto">
              <div className="text-xs text-on-surface-variant opacity-70">
                {c._count?.participants || 0} participants
              </div>
              {isJoined ? (
                <span className="text-sm font-semibold text-primary bg-primary-container/20 px-3 py-1.5 rounded-lg">Joined</span>
              ) : (
                <button
                  className="text-sm font-medium bg-primary hover:opacity-90 text-on-primary px-4 py-1.5 rounded-lg transition-all cursor-pointer disabled:opacity-50"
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
