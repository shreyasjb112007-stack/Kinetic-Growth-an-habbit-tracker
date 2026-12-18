import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import ChallengeList from '../components/challenges/ChallengeList';
import LeaderboardView from '../components/challenges/LeaderboardView';
import { useChallenges, useGlobalLeaderboard, useFriendLeague, useAddFriend, useCreateChallenge } from '../api/challenges';

export default function Challenges() {
  const [activeTab, setActiveTab] = useState<'challenges' | 'friends' | 'global'>('challenges');
  const [friendEmail, setFriendEmail] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const { data: challenges, isLoading: loadingChallenges } = useChallenges();
  const { data: globalBoard, isLoading: loadingGlobal } = useGlobalLeaderboard();
  const { data: friendBoard, isLoading: loadingFriends } = useFriendLeague();
  
  const addFriend = useAddFriend();
  const createChallenge = useCreateChallenge();

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (friendEmail) {
      addFriend.mutate(friendEmail, {
        onSuccess: () => setFriendEmail('')
      });
    }
  };

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData);
    
    createChallenge.mutate({
      name: data.name as string,
      description: data.description as string,
      type: data.type as string,
      startDate: data.startDate as string,
      endDate: data.endDate as string || undefined,
      isPublic: data.isPublic === 'on',
    }, {
      onSuccess: () => setIsCreating(false)
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <Helmet>
        <title>Challenges & League | Kinetic Growth</title>
      </Helmet>

      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Challenges & Leaderboards</h1>
        <p className="text-gray-500 mt-1">Compete with friends or join public challenges to stay motivated.</p>
      </div>

      <div className="flex border-b border-gray-200 gap-6">
        <button
          className={`pb-2 font-medium transition-colors ${activeTab === 'challenges' ? 'border-b-2 border-emerald-600 text-emerald-700' : 'text-gray-500 hover:text-gray-800'}`}
          onClick={() => setActiveTab('challenges')}
        >
          Active Challenges
        </button>
        <button
          className={`pb-2 font-medium transition-colors ${activeTab === 'friends' ? 'border-b-2 border-emerald-600 text-emerald-700' : 'text-gray-500 hover:text-gray-800'}`}
          onClick={() => setActiveTab('friends')}
        >
          Friend League
        </button>
        <button
          className={`pb-2 font-medium transition-colors ${activeTab === 'global' ? 'border-b-2 border-emerald-600 text-emerald-700' : 'text-gray-500 hover:text-gray-800'}`}
          onClick={() => setActiveTab('global')}
        >
          Global Leaderboard
        </button>
      </div>

      <div className="pt-4">
        {activeTab === 'challenges' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Public & Joined Challenges</h2>
              <button 
                onClick={() => setIsCreating(!isCreating)}
                className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800"
              >
                {isCreating ? 'Cancel' : 'Create Challenge'}
              </button>
            </div>

            {isCreating && (
              <form onSubmit={handleCreateChallenge} className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Challenge Name</label>
                    <input name="name" required type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2" placeholder="e.g. 30 Days of Code" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Goal Type</label>
                    <select name="type" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2">
                      <option value="streak">Streak (Consistency)</option>
                      <option value="completion_count">Total Completions</option>
                    </select>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input name="description" type="text" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2" placeholder="Brief details about the goal..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input name="startDate" required type="date" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date (Optional)</label>
                    <input name="endDate" type="date" className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2" />
                  </div>
                  <div className="col-span-1 md:col-span-2 flex items-center gap-2">
                    <input name="isPublic" id="isPublic" type="checkbox" className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    <label htmlFor="isPublic" className="text-sm font-medium text-gray-700">Make this challenge public</label>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button type="submit" disabled={createChallenge.isPending} className="bg-emerald-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-emerald-700">
                    {createChallenge.isPending ? 'Creating...' : 'Create & Join'}
                  </button>
                </div>
              </form>
            )}

            {loadingChallenges ? (
              <div className="animate-pulse bg-gray-100 h-32 rounded-xl"></div>
            ) : (
              <ChallengeList challenges={challenges || []} />
            )}
          </div>
        )}

        {activeTab === 'friends' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-gray-800">Friend League</h2>
                <p className="text-sm text-gray-500">Ranked by weekly consistency %</p>
              </div>
              <form onSubmit={handleAddFriend} className="flex gap-2 w-full sm:w-auto">
                <input 
                  type="email" 
                  placeholder="Friend's email" 
                  value={friendEmail}
                  onChange={e => setFriendEmail(e.target.value)}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm flex-grow"
                  required
                />
                <button 
                  type="submit" 
                  disabled={addFriend.isPending}
                  className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 disabled:opacity-50"
                >
                  Add
                </button>
              </form>
            </div>
            
            {loadingFriends ? (
              <div className="animate-pulse bg-gray-100 h-32 rounded-xl"></div>
            ) : (
              <LeaderboardView ranks={friendBoard || []} title="Your Friends" />
            )}
          </div>
        )}

        {activeTab === 'global' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Global Leaderboard</h2>
              <p className="text-sm text-gray-500">Top 100 users by weekly consistency %</p>
            </div>
            
            {loadingGlobal ? (
              <div className="animate-pulse bg-gray-100 h-32 rounded-xl"></div>
            ) : (
              <LeaderboardView ranks={globalBoard || []} title="Top Achievers" />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
