import dayjs from "dayjs";

import type { ConsistencyByDay } from "@/app/_lib/api/fetch-generated";

const weekDayShortLabels = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

interface Props {
  dates: string[];
  consistencyByDay: ConsistencyByDay;
}

export function ConsistencyTracker({ dates, consistencyByDay }: Props) {
  const today = dayjs().format("YYYY-MM-DD");

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {dates.map((date) => {
        const entry = consistencyByDay[date];
        const squareClass = entry?.workoutDayCompleted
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
          <div key={date} className="flex flex-col items-center gap-2">
            <div
              className={`size-8 rounded-lg ${squareClass} ${
                date === today ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
              }`}
              role="img"
              aria-label={`${dayjs(date).format("DD/MM")}: ${statusLabel}`}
            />
            <span className="text-xs font-semibold text-muted-foreground">
              {weekDayShortLabels[dayjs(date).day()][0]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
