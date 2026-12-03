import { CheckCircle2, Flame, Hourglass, Target } from "lucide-react";
import dayjs from "dayjs";

import { BrandLogo } from "@/app/_components/brand-logo";
import { BottomNav } from "@/app/_components/bottom-nav";
import { getStats } from "@/app/_lib/api/fetch-generated";
import { formatDuration } from "@/app/_lib/format";
import { getAppContext } from "@/app/_lib/session";
import { Card } from "@/components/ui/card";

import { StatsHeatmap } from "./_components/stats-heatmap";

export const instant = false;

export default async function StatsPage() {
  const { fetchOptions, homeData } = await getAppContext();
  const from = dayjs().subtract(3, "month").format("YYYY-MM-DD");
  const to = dayjs().format("YYYY-MM-DD");
  const statsData = await getStats(from, to, { fetchOptions });

  if (statsData.status !== 200 || !statsData.data) {
    return null;
  }

  const stats = statsData.data;
  const hasStreak = stats.workoutStreak > 0;

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-background px-5 pb-28 pt-6">
      <header className="pb-6">
        <BrandLogo />
      </header>

      <section
        className={`flex h-56 flex-col items-center justify-center gap-3 rounded-2xl text-on-ink ${
          hasStreak
            ? "bg-gradient-to-br from-flame-start to-flame-end"
            : "bg-gradient-to-br from-muted to-foreground/70"
        }`}
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-on-ink/10">
          <Flame className="size-7" aria-hidden="true" />
        </span>
        <p className="text-4xl font-bold">{stats.workoutStreak} dias</p>
        <p className="text-sm text-on-ink/70">Sequência Atual</p>
      </section>

      <section className="space-y-3 pt-6">
        <h2 className="text-lg font-bold text-foreground">Consistência</h2>
        <Card className="p-4">
          <StatsHeatmap from={from} to={to} consistencyByDay={stats.consistencyByDay} />
        </Card>
      </section>

      <section className="grid grid-cols-2 gap-3 pt-5">
        <Card className="flex flex-col items-center gap-3 rounded-2xl bg-secondary p-5 text-center">
          <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary">
            <CheckCircle2 className="size-5" aria-hidden="true" />
          </span>
          <p className="text-2xl font-bold text-foreground">{stats.completedWorkoutsCount}</p>
          <p className="text-sm text-muted-foreground">Treinos Feitos</p>
        </Card>
        <Card className="flex flex-col items-center gap-3 rounded-2xl bg-secondary p-5 text-center">
          <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary">
            <Target className="size-5" aria-hidden="true" />
          </span>
          <p className="text-2xl font-bold text-foreground">
            {Math.round(stats.conclusionRate * 100)}%
          </p>
          <p className="text-sm text-muted-foreground">Taxa de conclusão</p>
        </Card>
      </section>

      <Card className="mt-3 flex flex-col items-center gap-3 rounded-2xl bg-secondary p-5 text-center">
        <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary">
          <Hourglass className="size-5" aria-hidden="true" />
        </span>
        <p className="text-2xl font-bold text-foreground">
          {formatDuration(stats.totalTimeInSeconds)}
        </p>
        <p className="text-sm text-muted-foreground">Tempo Total</p>
      </Card>

      <BottomNav active="stats" activePlanId={homeData.activeWorkoutPlanId} />
    </main>
  );
}
