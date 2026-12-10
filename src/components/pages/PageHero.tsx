import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export function PageHero({
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-surface-obsidian text-ink-inverse border-b border-line-dark">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(225,29,36,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(15,36,64,0.42),transparent_60%)]"
      />
      <Container className="relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="เส้นทางหน้าเว็บ"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ink-inverse-muted"
          >
            <Link
              href="/"
              className="transition-colors hover:text-ink-inverse focus-visible:outline-none focus-visible:underline"
            >
              หน้าแรก
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={`${crumb.label}-${idx}`}>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-ink-inverse focus-visible:outline-none focus-visible:underline"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ink-inverse font-medium">
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] leading-[1.15] text-ink-inverse">
              {title}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-ink-inverse-muted max-w-2xl">
              {description}
            </p>
          </div>
          {actions && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {actions}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
