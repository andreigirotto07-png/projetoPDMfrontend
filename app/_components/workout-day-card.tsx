import { Clock, Dumbbell } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { TodayWorkoutDay } from "@/app/_lib/api/fetch-generated";
import { formatDuration, weekDayLabels } from "@/app/_lib/format";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface Props {
  day: TodayWorkoutDay;
}

export function WorkoutDayCard({ day }: Props) {
  return (
    <Link
      href={`/workout-plans/${day.workoutPlanId}/days/${day.id}`}
      className="block"
    >
      <Card className="overflow-hidden transition-shadow hover:shadow-xl">
        <div className="relative h-36 w-full bg-gradient-to-br from-primary to-primary/60">
          {day.coverImageUrl ? (
            <Image
              src={day.coverImageUrl}
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 448px) 100vw, 448px"
            />
          ) : null}
          <Badge className="absolute left-4 top-4 bg-background text-foreground">
            {weekDayLabels[day.weekDay]}
          </Badge>
        </div>
        <div className="space-y-3 p-5">
          <h2 className="text-xl font-bold text-foreground">{day.name}</h2>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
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
      </Card>
    </Link>
  );
}
