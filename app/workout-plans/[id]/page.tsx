import { CalendarDays, Clock, Dumbbell, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { BackButton } from "@/app/_components/back-button";
import { BottomNav } from "@/app/_components/bottom-nav";
import { getWorkoutPlan } from "@/app/_lib/api/fetch-generated";
import { formatDuration, weekDayFullLabels } from "@/app/_lib/format";
import { getAppContext } from "@/app/_lib/session";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface Props {
  params: Promise<{ id: string }>;
}

export const instant = false;

export default async function WorkoutPlanPage({ params }: Props) {
  const { id } = await params;
  const { fetchOptions } = await getAppContext();
  const planData = await getWorkoutPlan(id, { fetchOptions });

  if (planData.status !== 200 || !planData.data) {
    return null;
  }

  const plan = planData.data;

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-background pb-28">
      <section className="relative h-64 overflow-hidden rounded-b-3xl bg-ink">
        <Image
          src="/plan-hero.png"
          alt="Agenda e caderno de treinos"
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 448px) 100vw, 448px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="absolute inset-x-0 top-0 px-5 pt-5">
          <BackButton />
        </div>
        <div className="absolute inset-x-0 bottom-0 space-y-3 p-5">
          <Badge className="rounded-full bg-primary px-3 py-1 text-on-ink">
            <Dumbbell className="size-3" aria-hidden="true" />
            {plan.name.toUpperCase()}
          </Badge>
          <h1 className="text-2xl font-bold text-on-ink">Plano de Treino</h1>
        </div>
      </section>

      <div className="space-y-3 px-5 pt-5">
        {plan.workoutDays.map((day) =>
          day.isRest ? (
            <Card key={day.id} className="space-y-4 rounded-2xl bg-secondary p-4">
              <span className="flex w-fit items-center gap-2 rounded-full bg-background/70 px-3 py-1.5 text-xs font-semibold uppercase text-foreground">
                <CalendarDays className="size-4" aria-hidden="true" />
                {weekDayFullLabels[day.weekDay]}
              </span>
              <p className="flex items-center gap-3 text-xl font-bold text-foreground">
                <Zap className="size-6 text-primary" aria-hidden="true" />
                Descanso
              </p>
            </Card>
          ) : (
            <Link
              key={day.id}
              href={`/workout-plans/${id}/days/${day.id}`}
              className="block"
            >
              <div className="relative h-40 overflow-hidden rounded-2xl bg-ink">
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
                <div className="absolute inset-x-0 bottom-0 space-y-2 p-4">
                  <p className="text-xl font-bold text-on-ink">{day.name}</p>
                  <div className="flex items-center gap-4 text-sm text-on-ink/80">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-4" aria-hidden="true" />
                      {formatDuration(day.estimatedDurationInSeconds)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Dumbbell className="size-4" aria-hidden="true" />
                      {day.exercisesCount} exercícios
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ),
        )}
      </div>

      <BottomNav active="plan" activePlanId={id} />
    </main>
  );
}
