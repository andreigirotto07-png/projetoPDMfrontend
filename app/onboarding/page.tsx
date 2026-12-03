import { OpenChat } from "./_components/open-chat";
import { getCurrentUser } from "@/app/_lib/session";

export const instant = false;

export default async function OnboardingPage() {
  await getCurrentUser();

  return (
    <main className="min-h-screen w-full bg-background">
      <OpenChat />
    </main>
  );
}
