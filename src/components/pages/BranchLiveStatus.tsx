"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import type { BranchHours } from "@/types/dealer";
import { getBangkokOpenStatus, type OpenStatus } from "@/lib/hours";

export interface BranchLiveStatusProps {
  salesHours: BranchHours;
  serviceHours: BranchHours;
}

export function BranchLiveStatus({
  salesHours,
  serviceHours,
}: BranchLiveStatusProps) {
  const [salesStatus, setSalesStatus] = React.useState<OpenStatus | null>(null);
  const [serviceStatus, setServiceStatus] = React.useState<OpenStatus | null>(
    null
  );

  React.useEffect(() => {
    const update = () => {
      const now = new Date();
      setSalesStatus(getBangkokOpenStatus(salesHours, now));
      setServiceStatus(getBangkokOpenStatus(serviceHours, now));
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [salesHours, serviceHours]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="rounded-xl border border-line-subtle bg-surface-canvas p-3.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink-primary">
            โชว์รูมฝ่ายขาย
          </span>
          {salesStatus && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                salesStatus.isOpen
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-surface-muted text-ink-secondary border border-line-subtle"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  salesStatus.isOpen ? "bg-emerald-500" : "bg-ink-muted"
                }`}
              />
              {salesStatus.labelTh}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ink-secondary">
          <Clock className="h-3.5 w-3.5 text-ink-muted shrink-0" />
          <span>{salesHours.displayTh}</span>
        </div>
      </div>

      <div className="rounded-xl border border-line-subtle bg-surface-canvas p-3.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink-primary">
            ศูนย์บริการและอะไหล่
          </span>
          {serviceStatus && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                serviceStatus.isOpen
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-surface-muted text-ink-secondary border border-line-subtle"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  serviceStatus.isOpen ? "bg-emerald-500" : "bg-ink-muted"
                }`}
              />
              {serviceStatus.labelTh}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ink-secondary">
          <Clock className="h-3.5 w-3.5 text-ink-muted shrink-0" />
          <span>{serviceHours.displayTh}</span>
        </div>
      </div>
    </div>
  );
}
