"use client";

import { CircleHelp, Zap } from "lucide-react";
import { useQueryState } from "nuqs";

import type { WorkoutExercise } from "@/app/_lib/api/fetch-generated";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Props {
  exercise: WorkoutExercise;
}

export function ExerciseCard({ exercise }: Props) {
  const [, setChatOpen] = useQueryState("chatOpen");
  const [, setInitialMessage] = useQueryState("initialMessage");

  const openChat = () => {
    void setInitialMessage(
      `Como executar corretamente o exercício ${exercise.name}? Quais são os erros comuns?`,
    );
    void setChatOpen("true");
  };

  return (
    <Card className="flex items-start gap-3 rounded-2xl border-border p-4">
      <div className="min-w-0 flex-1 space-y-3">
        <p className="font-bold text-foreground">{exercise.name}</p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold uppercase text-muted-foreground">
            {exercise.sets} séries
          </span>
          <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold uppercase text-muted-foreground">
            {exercise.reps} reps
          </span>
          <span className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold uppercase text-muted-foreground">
            <Zap className="size-3.5" aria-hidden="true" />
            {exercise.restTimeInSeconds}s
          </span>
        </div>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={`Ajuda sobre ${exercise.name}`}
        className="size-8 rounded-full border border-border text-muted-foreground"
        onClick={openChat}
      >
        <CircleHelp className="size-4" aria-hidden="true" />
      </Button>
    </Card>
  );
}
