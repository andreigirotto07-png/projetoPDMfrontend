"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleSignOut = async () => {
    setIsPending(true);

    try {
      await authClient.signOut();
      router.push("/auth");
      router.refresh();
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      className="h-auto w-full gap-2 text-base font-bold text-destructive hover:bg-transparent hover:text-destructive/80"
      disabled={isPending}
      onClick={handleSignOut}
    >
      <LogOut className="size-4" aria-hidden="true" />
      {isPending ? "Saindo..." : "Sair da conta"}
    </Button>
  );
}
