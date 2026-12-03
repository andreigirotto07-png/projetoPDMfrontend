"use client";

import { Sparkles } from "lucide-react";
import { useQueryState } from "nuqs";

import { Button } from "@/components/ui/button";

export function ChatOpenButton() {
  const [, setChatOpen] = useQueryState("chatOpen");
  const [, setInitialMessage] = useQueryState("initialMessage");

  return (
    <Button
      type="button"
      variant="default"
      size="icon"
      aria-label="Abrir chat com o personal trainer"
      className="size-14 rounded-full shadow-lg"
      onClick={() => {
        void setInitialMessage(null);
        void setChatOpen("true");
      }}
    >
      <Sparkles className="size-7" aria-hidden="true" />
    </Button>
  );
}
