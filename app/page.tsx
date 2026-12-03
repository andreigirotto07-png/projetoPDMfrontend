import { CalendarDays, Clock, Dumbbell, Flame } from "lucide-react";
import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";

import { BrandLogo } from "./_components/brand-logo";
import { BottomNav } from "./_components/bottom-nav";
import { ConsistencyTracker } from "./_components/consistency-tracker";
import { formatDuration, formatFirstName, weekDayLabels } from "./_lib/format";
import { getAppContext } from "./_lib/session";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const instant = false;

export default async function HomePage() {
  const { user, homeData } = await getAppContext();
  const monday = dayjs().startOf("week").add(1, "day");
  const weekDates = Array.from({ length: 7 }, (_, index) =>
    monday.add(index, "day").format("YYYY-MM-DD"),
  );
  const todayWorkout = homeData.todayWorkoutDay;

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-background pb-28">
      <section className="relative h-[38vh] min-h-72 overflow-hidden rounded-b-3xl bg-ink">
        <Image
          src="/home-hero.png"
          alt="Atleta treinando com halteres"
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 448px) 100vw, 448px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <header className="absolute inset-x-0 top-0 px-5 pt-8">
          <BrandLogo onDark className="text-3xl tracking-[0.1em]" />
        </header>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-on-ink">
              Olá, {formatFirstName(user.name)}
            </h1>
            <p className="text-sm text-on-ink/75">Bora treinar hoje?</p>
          </div>
          <Button
            type="button"
            className="h-10 rounded-full px-6 font-bold"
            asChild={Boolean(todayWorkout)}
          >
            {todayWorkout ? (
              <Link href={`/workout-plans/${todayWorkout.workoutPlanId}/days/${todayWorkout.id}`}>
                Bora!
              </Link>
            ) : (
              <span>Bora!</span>
            )}
          </Button>
        </div>
      </section>

      <div className="space-y-6 px-5 pt-6">
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Consistência</h2>
            <Link href="/stats" className="text-sm font-semibold text-primary">
              Ver histórico
            </Link>
          </div>
          <div className="flex gap-3">
            <Card className="flex-1 p-4">
              <ConsistencyTracker
                dates={weekDates}
                consistencyByDay={homeData.consistencyByDay}
              />
            </Card>
            <div className="flex w-28 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-flame-start to-flame-end p-3 text-on-ink">
              <span className="flex size-9 items-center justify-center rounded-full bg-on-ink/15">
                <Flame className="size-5" aria-hidden="true" />
              </span>
              <span className="text-2xl font-bold">{homeData.workoutStreak}</span>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Treino de Hoje</h2>
            <Link
              href={homeData.activeWorkoutPlanId ? `/workout-plans/${homeData.activeWorkoutPlanId}` : "#"}
              className="text-sm font-semibold text-primary"
            >
              Ver treinos
            </Link>
          </div>

          {todayWorkout ? (
            <Link
              href={`/workout-plans/${todayWorkout.workoutPlanId}/days/${todayWorkout.id}`}
              className="block"
            >
              <div className="relative h-52 overflow-hidden rounded-2xl bg-ink">
                <Image
                  src={todayWorkout.coverImageUrl ?? "/login-athlete.png"}
                  alt=""
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 448px) 100vw, 448px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-xs font-semibold uppercase text-on-ink">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {weekDayLabels[todayWorkout.weekDay]}
                </span>
                <div className="absolute inset-x-0 bottom-0 space-y-2 p-5">
                  <p className="text-2xl font-bold text-on-ink">{todayWorkout.name}</p>
                  <div className="flex items-center gap-4 text-sm text-on-ink/80">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-4" aria-hidden="true" />
                      {formatDuration(todayWorkout.estimatedDurationInSeconds)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Dumbbell className="size-4" aria-hidden="true" />
                      {todayWorkout.exercisesCount} exercícios
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ) : (
            <Card className="p-6 text-center text-muted-foreground">
              Hoje é dia de descanso. Recupere-se para o próximo treino!
            </Card>
          )}
        </section>
      </div>

      <BottomNav active="home" activePlanId={homeData.activeWorkoutPlanId} />
    </main>
  );
}
