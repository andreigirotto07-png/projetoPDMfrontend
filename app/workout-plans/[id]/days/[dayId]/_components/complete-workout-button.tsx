"use client";

import { useTransition } from "react";

import { completeWorkoutAction } from "../_actions";
import { Button } from "@/components/ui/button";

interface Props {
  workoutPlanId: string;
  workoutDayId: string;
  sessionId: string;
}

export function CompleteWorkoutButton({
  workoutPlanId,
  workoutDayId,
  sessionId,
}: Props) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="h-12 w-full rounded-full font-bold"
      disabled={isPending}
      onClick={() =>
        startTransition(() =>
          completeWorkoutAction(workoutPlanId, workoutDayId, sessionId),
        )
      }
    >
      {isPending ? "Concluindo..." : "Marcar como concluído"}
    </Button>
  );
}
