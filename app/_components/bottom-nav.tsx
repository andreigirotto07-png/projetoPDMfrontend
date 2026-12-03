import { BarChart3, CalendarDays, House, User } from "lucide-react";

import { BottomNavLink } from "./bottom-nav-link";
import { ChatOpenButton } from "./chat-open-button";

type Section = "home" | "plan" | "stats" | "profile";

interface Props {
  active: Section;
  activePlanId?: string;
}

export function BottomNav({ active, activePlanId }: Props) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto flex w-full max-w-md items-center justify-between rounded-t-3xl border border-border bg-card px-8 pb-4 pt-3 shadow-lg">
      <BottomNavLink href="/" label="Início" icon={House} active={active === "home"} />
      <BottomNavLink
        href={activePlanId ? `/workout-plans/${activePlanId}` : null}
        label="Treinos"
        icon={CalendarDays}
        active={active === "plan"}
      />
      <ChatOpenButton />
      <BottomNavLink href="/stats" label="Evolução" icon={BarChart3} active={active === "stats"} />
      <BottomNavLink href="/profile" label="Perfil" icon={User} active={active === "profile"} />
    </nav>
  );
}
