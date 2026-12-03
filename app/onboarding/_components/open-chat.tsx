"use client";

import { useQueryState } from "nuqs";
import { useEffect } from "react";

export function OpenChat() {
  const [chatOpen, setChatOpen] = useQueryState("chatOpen");
  const [, setInitialMessage] = useQueryState("initialMessage");

  useEffect(() => {
    if (chatOpen !== "true") {
      void setChatOpen("true");
    }

    void setInitialMessage("Quero começar a melhorar minha saúde");
  }, [chatOpen, setChatOpen, setInitialMessage]);

  return null;
}
