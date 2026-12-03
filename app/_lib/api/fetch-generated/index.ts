import { customFetch } from "../fetch";

export type WeekDay =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

export type ConsistencyEntry = {
  workoutDayCompleted: boolean;
  workoutDayStarted: boolean;
};

export type ConsistencyByDay = Record<string, ConsistencyEntry>;

export type TodayWorkoutDay = {
  workoutPlanId: string;
  id: string;
  name: string;
  isRest: boolean;
  weekDay: WeekDay;
  estimatedDurationInSeconds: number;
  coverImageUrl?: string;
  exercisesCount: number;
};

export type HomeData = {
  activeWorkoutPlanId?: string;
  todayWorkoutDay?: TodayWorkoutDay;
  workoutStreak: number;
  consistencyByDay: ConsistencyByDay;
};

export type WorkoutPlanDay = {
  id: string;
  weekDay: WeekDay;
  name: string;
  isRest: boolean;
  coverImageUrl?: string;
  estimatedDurationInSeconds: number;
  exercisesCount: number;
};

export type WorkoutPlan = {
  id: string;
  name: string;
  workoutDays: WorkoutPlanDay[];
};

export type WorkoutExercise = {
  id: string;
  name: string;
  order: number;
  workoutDayId: string;
  sets: number;
  reps: number;
  restTimeInSeconds: number;
};

export type WorkoutSession = {
  id: string;
  workoutDayId: string;
  startedAt?: string;
  completedAt?: string;
};

export type WorkoutDay = {
  id: string;
  name: string;
  isRest: boolean;
  coverImageUrl?: string;
  estimatedDurationInSeconds: number;
  exercises: WorkoutExercise[];
  weekDay: WeekDay;
  sessions: WorkoutSession[];
};

export type Stats = {
  workoutStreak: number;
  consistencyByDay: ConsistencyByDay;
  completedWorkoutsCount: number;
  conclusionRate: number;
  totalTimeInSeconds: number;
};

export type UserTrainData = {
  userId: string;
  userName: string;
  weightInGrams: number;
  heightInCentimeters: number;
  age: number;
  bodyFatPercentage: number;
};

export type UpsertUserTrainDataBody = {
  userName: string;
  weightInGrams: number;
  heightInCentimeters: number;
  age: number;
  bodyFatPercentage: number;
};

export type WorkoutPlanExerciseInput = {
  name: string;
  order: number;
  sets: number;
  reps: number;
  restTimeInSeconds: number;
};

export type CreateWorkoutPlanBody = {
  name: string;
  workoutDays: Array<{
    name: string;
    weekDay: WeekDay;
    isRest: boolean;
    estimatedDurationInSeconds: number;
    coverImageUrl?: string;
    exercises: WorkoutPlanExerciseInput[];
  }>;
};

export type ApiResponse<T> = {
  status: number;
  data: T | undefined;
};

export type ApiOptions = {
  fetchOptions?: RequestInit;
};

const request = async <T>(path: string, init: RequestInit): Promise<ApiResponse<T>> => {
  try {
    const response = await customFetch(path, init);

    if (response.status < 200 || response.status >= 300) {
      return { status: response.status, data: undefined };
    }

    const data = (await response.json()) as T;
    return { status: response.status, data };
  } catch {
    return { status: 0, data: undefined };
  }
};

const jsonRequest = <T>(
  path: string,
  method: "POST" | "PUT" | "PATCH",
  body: unknown,
  options?: ApiOptions,
): Promise<ApiResponse<T>> => {
  const headers = new Headers(options?.fetchOptions?.headers);
  headers.set("Content-Type", "application/json");

  return request<T>(path, {
    ...options?.fetchOptions,
    method,
    headers,
    body: JSON.stringify(body),
  });
};

export const getHomeData = (
  date: string,
  options?: ApiOptions,
): Promise<ApiResponse<HomeData>> =>
  request<HomeData>(`/home/${encodeURIComponent(date)}`, {
    ...options?.fetchOptions,
    method: "GET",
  });

export const getUserTrainData = (
  options?: ApiOptions,
): Promise<ApiResponse<UserTrainData>> =>
  request<UserTrainData>("/me", {
    ...options?.fetchOptions,
    method: "GET",
  });

export const upsertUserTrainData = (
  body: UpsertUserTrainDataBody,
  options?: ApiOptions,
): Promise<ApiResponse<UserTrainData>> =>
  jsonRequest<UserTrainData>("/me", "PUT", body, options);

export const getStats = (
  from: string,
  to: string,
  options?: ApiOptions,
): Promise<ApiResponse<Stats>> =>
  request<Stats>(`/stats?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`, {
    ...options?.fetchOptions,
    method: "GET",
  });

export const listWorkoutPlans = (
  options?: ApiOptions,
): Promise<ApiResponse<WorkoutPlan[]>> =>
  request<WorkoutPlan[]>("/workout-plans", {
    ...options?.fetchOptions,
    method: "GET",
  });

export const createWorkoutPlan = (
  body: CreateWorkoutPlanBody,
  options?: ApiOptions,
): Promise<ApiResponse<WorkoutPlan>> =>
  jsonRequest<WorkoutPlan>("/workout-plans", "POST", body, options);

export const getWorkoutPlan = (
  workoutPlanId: string,
  options?: ApiOptions,
): Promise<ApiResponse<WorkoutPlan>> =>
  request<WorkoutPlan>(`/workout-plans/${workoutPlanId}`, {
    ...options?.fetchOptions,
    method: "GET",
  });

export const getWorkoutDay = (
  workoutPlanId: string,
  workoutDayId: string,
  options?: ApiOptions,
): Promise<ApiResponse<WorkoutDay>> =>
  request<WorkoutDay>(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`, {
    ...options?.fetchOptions,
    method: "GET",
  });

export const startWorkoutSession = (
  workoutPlanId: string,
  workoutDayId: string,
  options?: ApiOptions,
): Promise<ApiResponse<{ userWorkoutSessionId: string }>> =>
  request<{ userWorkoutSessionId: string }>(
    `/workout-plans/${workoutPlanId}/days/${workoutDayId}/sessions`,
    {
      ...options?.fetchOptions,
      method: "POST",
    },
  );

export const updateWorkoutSession = (
  workoutPlanId: string,
  workoutDayId: string,
  sessionId: string,
  body: { completedAt: string },
  options?: ApiOptions,
): Promise<ApiResponse<{ id: string; completedAt: string; startedAt: string }>> =>
  jsonRequest<{ id: string; completedAt: string; startedAt: string }>(
    `/workout-plans/${workoutPlanId}/days/${workoutDayId}/sessions/${sessionId}`,
    "PATCH",
    body,
    options,
  );
