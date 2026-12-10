import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  align = "left",
  theme = "light",
  action,
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCenter
          ? "items-center text-center mx-auto max-w-3xl"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("space-y-2.5", isCenter ? "max-w-2xl" : "max-w-2xl")}>
        <h2
          className={cn(
            "font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.02em] leading-tight",
            isDark ? "text-ink-inverse" : "text-ink-primary"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "text-sm sm:text-base leading-relaxed",
              isDark ? "text-ink-inverse-muted" : "text-ink-secondary"
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </div>
  );
}
