import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface Challenge {
    id: string;
    name: string;
    description?: string;
    type: string;
    startDate: string;
    endDate?: string;
    isPublic?: boolean;
    participants?: { userId: string }[];
    _count?: { participants: number };
}

export interface UserRank {
    userId: string;
    rank?: number;
    weeklyConsistency: number;
    user: {
        name: string;
    };
}

export function useChallenges() {
    return useQuery<Challenge[]>({
        queryKey: ['challenges'],
        queryFn: async () => [],
    });
}

export function useGlobalLeaderboard() {
    return useQuery<UserRank[]>({
        queryKey: ['leaderboard', 'global'],
        queryFn: async () => [],
    });
}

export function useFriendLeague() {
    return useQuery<UserRank[]>({
        queryKey: ['leaderboard', 'friends'],
        queryFn: async () => [],
    });
}

export function useCreateChallenge() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (_payload: {
            name: string;
            description?: string;
            type: string;
            startDate: string;
            endDate?: string;
            isPublic: boolean;
        }) => ({}),
        onSuccess: () => qc.invalidateQueries({
            queryKey: ['challenges']
        }),
    });
}

export function useAddFriend() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (_email: string) => ({}),
        onSuccess: () => qc.invalidateQueries({
            queryKey: ['leaderboard', 'friends']
        }),
    });
}

export function useJoinChallenge() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (_challengeId: string) => ({}),
        onSuccess: () => qc.invalidateQueries({
            queryKey: ['challenges']
        }),
    });
}
