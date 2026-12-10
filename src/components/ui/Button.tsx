import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "navy"
  | "line"
  | "ghost"
  | "inverse-outline";

export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-red text-white hover:bg-brand-red-hover active:bg-brand-red-deep border border-transparent shadow-sm",
  secondary:
    "bg-white text-ink-primary border border-line-strong hover:border-brand-navy hover:text-brand-navy hover:bg-brand-navy-surface/40",
  navy: "bg-brand-navy text-white hover:bg-brand-navy-light border border-transparent shadow-sm",
  line: "bg-brand-line text-white hover:bg-brand-line-hover border border-transparent shadow-sm",
  ghost:
    "bg-transparent text-ink-primary hover:bg-surface-muted border border-transparent",
  "inverse-outline":
    "bg-transparent text-white border border-white/25 hover:bg-white/10 hover:border-white/50",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-[38px] px-3.5 py-2 text-sm gap-1.5",
  md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-[15px] gap-2",
  lg: "min-h-[50px] px-6 py-3 text-base gap-2.5",
};

const baseStyles =
  "inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200 ease-expo-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  external?: boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  external = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
