import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "red"
  | "navy"
  | "gold"
  | "neutral"
  | "success"
  | "dark";

const variantMap: Record<BadgeVariant, string> = {
  red: "bg-brand-red-tint text-brand-red border-brand-red/20",
  navy: "bg-brand-navy-surface text-brand-navy border-brand-navy/15",
  gold: "bg-brand-gold-tint text-brand-gold-muted border-brand-gold/30",
  neutral: "bg-surface-muted text-ink-secondary border-line-subtle",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  dark: "bg-white/10 text-ink-inverse border-white/15",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold leading-none tracking-normal",
        variantMap[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
