import { HeartPulse, Ruler, Scale, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

import { SignOutButton } from "./_components/sign-out-button";
import { BrandLogo } from "@/app/_components/brand-logo";
import { BottomNav } from "@/app/_components/bottom-nav";
import { getAppContext } from "@/app/_lib/session";

export const instant = false;

export default async function ProfilePage() {
  const { user, trainData, homeData } = await getAppContext();
  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const metrics = [
    {
      icon: Scale,
      value: (trainData.weightInGrams / 1000).toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
      unit: "KG",
    },
    { icon: Ruler, value: String(trainData.heightInCentimeters), unit: "CM" },
    { icon: HeartPulse, value: `${trainData.bodyFatPercentage}%`, unit: "GC" },
    { icon: UserRound, value: String(trainData.age), unit: "ANOS" },
  ];

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-background px-5 pb-28 pt-6">
      <header className="pb-8">
        <BrandLogo />
      </header>

      <section className="flex items-center gap-4">
        <Avatar className="size-20">
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback className="text-lg">{initials}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-xl font-bold text-foreground">{user.name}</p>
          <p className="text-sm text-muted-foreground">Plano Básico</p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 pt-8">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.unit} className="flex flex-col items-center gap-3 rounded-2xl bg-secondary p-5">
              <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
              <p className="text-sm text-muted-foreground">{metric.unit}</p>
            </Card>
          );
        })}
      </section>

      <div className="flex justify-center pt-10">
        <SignOutButton />
      </div>

      <BottomNav active="profile" activePlanId={homeData.activeWorkoutPlanId} />
    </main>
  );
}
