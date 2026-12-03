"use client";

import Image from "next/image";
import { useState } from "react";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";

export function GoogleSignInButton() {
  const [isPending, setIsPending] = useState(false);

  const handleSignIn = async () => {
    setIsPending(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: process.env.NEXT_PUBLIC_BASE_URL,
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Button
      type="button"
      size="lg"
      className="h-14 w-full rounded-full bg-on-ink text-base font-semibold text-ink hover:bg-on-ink/90"
      disabled={isPending}
      onClick={handleSignIn}
    >
      <Image src="/google-logo.svg" alt="" width={22} height={22} unoptimized />
      {isPending ? "Redirecionando..." : "Fazer login com Google"}
    </Button>
  );
}
