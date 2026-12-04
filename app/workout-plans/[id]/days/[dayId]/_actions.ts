"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import {
  startWorkoutSession,
  updateWorkoutSession,
} from "@/app/_lib/api/fetch-generated";

export async function startWorkoutAction(
  workoutPlanId: string,
  workoutDayId: string,
) {
  const cookie = (await headers()).get("cookie") ?? "";
  const fetchOptions = { headers: { cookie } };
  const result = await startWorkoutSession(workoutPlanId, workoutDayId, {
    fetchOptions,
  });

  if (result.status !== 201) {
    throw new Error("Não foi possível iniciar o treino");
  }

  revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
  revalidatePath("/");
  revalidatePath("/stats");
}

export async function completeWorkoutAction(
  workoutPlanId: string,
  workoutDayId: string,
  sessionId: string,
) {
  const cookie = (await headers()).get("cookie") ?? "";
  const fetchOptions = { headers: { cookie } };
  const result = await updateWorkoutSession(
    workoutPlanId,
    workoutDayId,
    sessionId,
    { completedAt: new Date().toISOString() },
    { fetchOptions },
  );

  if (result.status !== 200) {
    throw new Error("Não foi possível concluir o treino");
  }

  revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
  revalidatePath("/");
  revalidatePath("/stats");
}
