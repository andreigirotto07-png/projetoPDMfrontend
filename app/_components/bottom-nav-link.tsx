import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "cn";

interface Props {
  href: string | null;
  label: string;
  icon: LucideIcon;
  active: boolean;
}

export function BottomNavLink({ href, label, icon: Icon, active }: Props) {
  const className = cn(
    "flex size-12 items-center justify-center rounded-xl transition-colors",
    active ? "text-foreground" : "text-muted-foreground",
  );

  const content = <Icon className="size-6" aria-hidden="true" />;

  if (!href) {
    return (
      <span className={cn(className, "opacity-40")} aria-disabled="true" aria-label={label}>
        {content}
      </span>
    );
  }

  return (
    <Link href={href} className={className} aria-label={label} aria-current={active ? "page" : undefined}>
      {content}
    </Link>
  );
}
