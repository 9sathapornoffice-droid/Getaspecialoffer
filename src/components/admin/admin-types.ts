export type AdminSectionId =
  | "submissions"
  | "company"
  | "models"
  | "promotions"
  | "branches"
  | "team"
  | "reviews"
  | "news";

export type SubmissionStatus = "new" | "contacted" | "completed" | "cancelled";

export interface AdminLeadSubmission {
  id: string;
  referenceNo: string;
  requestType: "test-drive" | "quote";
  requestTypeLabel?: string;
  fullName: string;
  phone: string;
  model: string;
  trim?: string;
  branchId: string;
  branchName?: string;
  preferredDate?: string;
  preferredTime?: string;
  note?: string;
  pdpaConsentAt?: string;
  submittedAt: string;
  status: SubmissionStatus;
  adminNote?: string;
}

export interface AdminServiceSubmission {
  id: string;
  referenceNo: string;
  fullName: string;
  phone: string;
  branchId: string;
  branchName?: string;
  serviceType: string;
  vehicleModel?: string;
  licensePlate: string;
  mileageKm?: string;
  preferredDate: string;
  preferredTime: string;
  note?: string;
  pdpaConsentAt?: string;
  submittedAt: string;
  status: SubmissionStatus;
  adminNote?: string;
}

export interface AdminSubmissionsData {
  leads: AdminLeadSubmission[];
  serviceBookings: AdminServiceSubmission[];
}

export interface ToastItem {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

export const STATUS_META: Record<
  SubmissionStatus,
  { label: string; className: string }
> = {
  new: {
    label: "รายการใหม่",
    className: "bg-brand-red-tint text-brand-red border-brand-red/20",
  },
  contacted: {
    label: "ติดต่อแล้ว",
    className: "bg-amber-50 text-amber-800 border-amber-200",
  },
  completed: {
    label: "ดำเนินการเสร็จสิ้น",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  cancelled: {
    label: "ยกเลิก",
    className: "bg-surface-muted text-ink-secondary border-line-subtle",
  },
};

export function formatThaiDateTime(iso?: string): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("th-TH", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

export function downloadCsv(
  filename: string,
  headers: string[],
  rows: (string | number | undefined | null)[][]
) {
  const escapeCell = (val: string | number | undefined | null) => {
    const str = String(val ?? "");
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csvBody = [
    headers.map(escapeCell).join(","),
    ...rows.map((r) => r.map(escapeCell).join(",")),
  ].join("\r\n");

  // UTF-8 BOM for Microsoft Excel Thai compatibility
  const blob = new Blob(["\uFEFF" + csvBody], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
