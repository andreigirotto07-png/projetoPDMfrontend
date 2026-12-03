"use client";

import { useTransition } from "react";

import { startWorkoutAction } from "../_actions";
import { Button } from "@/components/ui/button";

interface Props {
  workoutPlanId: string;
  workoutDayId: string;
}

export function StartWorkoutButton({ workoutPlanId, workoutDayId }: Props) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      size="lg"
      className="h-10 rounded-full px-6 font-bold"
      disabled={isPending}
      onClick={() =>
        startTransition(() => startWorkoutAction(workoutPlanId, workoutDayId))
      }
    >
      {isPending ? "Iniciando..." : "Iniciar Treino"}
    </Button>
  );
}
