"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export function BackButton() {
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Voltar"
      onClick={() => router.back()}
    >
      <ArrowLeft className="size-5" aria-hidden="true" />
    </Button>
  );
}
