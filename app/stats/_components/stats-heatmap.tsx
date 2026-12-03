import dayjs from "dayjs";

import type { ConsistencyByDay } from "@/app/_lib/api/fetch-generated";

interface Props {
  from: string;
  to: string;
  consistencyByDay: ConsistencyByDay;
}

const monthLabels = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

export function StatsHeatmap({ from, to, consistencyByDay }: Props) {
  const startDate = dayjs(from);
  const endDate = dayjs(to);
  const cells: Array<string | null> = [];

  for (let index = 0; index < startDate.day(); index += 1) {
    cells.push(null);
  }

  for (
    let date = startDate;
    date.isBefore(endDate) || date.isSame(endDate, "day");
    date = date.add(1, "day")
  ) {
    cells.push(date.format("YYYY-MM-DD"));
  }

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const months: string[] = [];
  for (
    let date = startDate;
    date.isBefore(endDate) || date.isSame(endDate, "month");
    date = date.add(1, "month")
  ) {
    months.push(monthLabels[date.month()]);
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between px-1 text-xs font-medium text-muted-foreground">
        {months.map((month, index) => (
          <span key={`${month}-${index}`}>{month}</span>
        ))}
      </div>
      <div className="overflow-x-auto pb-1">
        <div className="grid w-max grid-flow-col grid-rows-7 gap-1.5">
          {cells.map((date, index) => {
            if (!date) {
              return <div key={`empty-${index}`} className="size-4 rounded-md bg-transparent" />;
            }

            const entry = consistencyByDay[date];
            const cellClass = entry?.workoutDayCompleted
              ? "bg-primary"
              : entry?.workoutDayStarted
                ? "bg-primary/30"
                : "border border-border bg-background";
            const statusLabel = entry?.workoutDayCompleted
              ? "treino concluído"
              : entry?.workoutDayStarted
                ? "treino iniciado"
                : "sem treino";

            return (
              <div
                key={date}
                className={`size-4 rounded-md ${cellClass}`}
                role="img"
                aria-label={`${dayjs(date).format("DD/MM/YYYY")}: ${statusLabel}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
