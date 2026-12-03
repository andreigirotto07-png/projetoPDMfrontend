import { CalendarDays, Check, Clock, Dumbbell } from "lucide-react";
import Image from "next/image";

import { BackButton } from "@/app/_components/back-button";
import { BottomNav } from "@/app/_components/bottom-nav";
import { getWorkoutDay } from "@/app/_lib/api/fetch-generated";
import { formatDuration, weekDayFullLabels, weekDayTitleLabels } from "@/app/_lib/format";
import { getAppContext } from "@/app/_lib/session";
import { Button } from "@/components/ui/button";

import { CompleteWorkoutButton } from "./_components/complete-workout-button";
import { ExerciseCard } from "./_components/exercise-card";
import { StartWorkoutButton } from "./_components/start-workout-button";

interface Props {
  params: Promise<{ id: string; dayId: string }>;
}

export const instant = false;

export default async function WorkoutDayPage({ params }: Props) {
  const { id: workoutPlanId, dayId } = await params;
  const { fetchOptions } = await getAppContext();
  const workoutDayData = await getWorkoutDay(workoutPlanId, dayId, {
    fetchOptions,
  });

  if (workoutDayData.status !== 200 || !workoutDayData.data) {
    return null;
  }

  const day = workoutDayData.data;
  const inProgressSession = day.sessions.find(
    (session) => session.startedAt && !session.completedAt,
  );
  const completedSession = day.sessions.find((session) => session.completedAt);

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-background pb-28">
      <header className="relative flex h-16 items-center justify-center px-5">
        <div className="absolute left-4">
          <BackButton />
        </div>
        <h1 className="text-lg font-bold text-foreground">
          {weekDayTitleLabels[day.weekDay]}
        </h1>
      </header>

      <div className="px-5">
        <div className="relative h-48 overflow-hidden rounded-2xl bg-ink">
          <Image
            src={day.coverImageUrl ?? "/login-athlete.png"}
            alt=""
            fill
            className="object-cover object-center"
            sizes="(max-width: 448px) 100vw, 448px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-xs font-semibold uppercase text-on-ink">
            <CalendarDays className="size-4" aria-hidden="true" />
            {weekDayFullLabels[day.weekDay]}
          </span>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
            <div className="space-y-2">
              <p className="text-2xl font-bold text-on-ink">{day.name}</p>
              <div className="flex items-center gap-4 text-sm text-on-ink/80">
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" aria-hidden="true" />
                  {formatDuration(day.estimatedDurationInSeconds)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Dumbbell className="size-4" aria-hidden="true" />
                  {day.exercises.length} exercícios
                </span>
              </div>
            </div>
            {!inProgressSession && !completedSession ? (
              <StartWorkoutButton workoutPlanId={workoutPlanId} workoutDayId={dayId} />
            ) : null}
          </div>
        </div>
      </div>

      <div className="space-y-3 px-5 pt-5">
        {day.exercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}

        {completedSession ? (
          <Button type="button" variant="ghost" className="h-12 w-full rounded-full font-bold" disabled>
            <Check className="size-4" aria-hidden="true" />
            Concluído
          </Button>
        ) : inProgressSession ? (
          <CompleteWorkoutButton
            workoutPlanId={workoutPlanId}
            workoutDayId={dayId}
            sessionId={inProgressSession.id}
          />
        ) : null}
      </div>

      <BottomNav active="plan" activePlanId={workoutPlanId} />
    </main>
  );
}
