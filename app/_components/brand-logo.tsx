import { cn } from "cn";

interface Props {
  className?: string;
  onDark?: boolean;
}

export function BrandLogo({ className, onDark = false }: Props) {
  return (
    <span
      className={cn(
        "font-display text-2xl tracking-wide",
        onDark ? "text-on-ink" : "text-foreground",
        className,
      )}
    >
      FIT.AI
    </span>
  );
}
