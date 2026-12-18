import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from './client';
import type {
  AuthResponse,
  DashboardSummary,
  Habit,
  HabitStats,
  RecommendationsResponse,
  ShareableMoment,
  MilestoneTrigger,
} from '../types';

// ─── Auth ──────────────────────────────────────────────────────────────────

export function useRegister() {
  return useMutation({
    mutationFn: (data: { email: string; password: string; name: string }) =>
      apiClient.post<AuthResponse>('/auth/register', data).then((r) => r.data),
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: (data: { email: string; password: string }) =>
      apiClient.post<AuthResponse>('/auth/login', data).then((r) => r.data),
  });
}

// ─── Dashboard ────────────────────────────────────────────────────────────

export function useDashboard() {
  return useQuery<DashboardSummary>({
    queryKey: ['dashboard'],
    queryFn: () => apiClient.get('/dashboard/summary').then((r) => r.data),
    staleTime: 30_000,
  });
}

// ─── Habits ───────────────────────────────────────────────────────────────

export function useHabits() {
  return useQuery<Habit[]>({
    queryKey: ['habits'],
    queryFn: () => apiClient.get('/habits').then((r) => r.data),
    staleTime: 60_000,
  });
}

export function useCreateHabit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Habit>) =>
      apiClient.post<Habit>('/habits', data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['habits'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useUpdateHabit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: Partial<Habit> & { id: string }) =>
      apiClient.patch<Habit>(`/habits/${id}`, data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['habits'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useDeleteHabit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/habits/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['habits'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

// ─── Logs ─────────────────────────────────────────────────────────────────

export function useLogHabit() {
  const qc = useQueryClient();
  return useMutation<
    { milestone: MilestoneTrigger | null } & Record<string, unknown>,
    Error,
    { habitId: string; date?: string; completed: boolean }
  >({
    mutationFn: ({ habitId, date, completed }) =>
      apiClient
        .post(`/habits/${habitId}/log`, { date, completed })
        .then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['dashboard'] });
      qc.invalidateQueries({ queryKey: ['habits'] });
    },
  });
}

// ─── Stats ────────────────────────────────────────────────────────────────

export function useHabitStats(habitId: string) {
  return useQuery<HabitStats>({
    queryKey: ['habit-stats', habitId],
    queryFn: () => apiClient.get(`/habits/${habitId}/stats`).then((r) => r.data),
    enabled: !!habitId,
    staleTime: 60_000,
  });
}

// ─── Recommendations ──────────────────────────────────────────────────────

export function useRecommendations() {
  return useQuery<RecommendationsResponse>({
    queryKey: ['recommendations'],
    queryFn: () => apiClient.get('/recommendations').then((r) => r.data),
    staleTime: Infinity,
  });
}

// ─── Moments ──────────────────────────────────────────────────────────────

export function useCreateMoment() {
  return useMutation<
    ShareableMoment,
    Error,
    { habitId?: string; habitName?: string; type: string; value: number }
  >({
    mutationFn: (data) =>
      apiClient.post<ShareableMoment>('/moments', data).then((r) => r.data),
  });
}

export function useUploadMomentImage() {
  return useMutation<
    ShareableMoment,
    Error,
    { momentId: string; imageData: string }
  >({
    mutationFn: ({ momentId, imageData }) =>
      apiClient
        .patch<ShareableMoment>(`/moments/${momentId}/image`, { imageData })
        .then((r) => r.data),
  });
}

/** Public — no auth — for the /s/:shareId page */
export function usePublicMoment(momentId: string) {
  return useQuery<ShareableMoment>({
    queryKey: ['public-moment', momentId],
    queryFn: () =>
      apiClient.get(`/moments/${momentId}`).then((r) => r.data),
    enabled: !!momentId,
    staleTime: Infinity,
  });
}
