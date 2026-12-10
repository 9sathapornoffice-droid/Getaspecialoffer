"use client";

import * as React from "react";
import {
  Calendar,
  Car,
  Download,
  Inbox,
  Loader2,
  Phone,
  RefreshCw,
  Save,
  Trash2,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui";
import {
  STATUS_META,
  downloadCsv,
  formatThaiDateTime,
  type AdminLeadSubmission,
  type AdminServiceSubmission,
  type AdminSubmissionsData,
  type SubmissionStatus,
  type ToastItem,
} from "./admin-types";
import { inputClassName } from "./AdminFields";

export function SubmissionsManager({
  onNotify,
}: {
  onNotify: (type: ToastItem["type"], message: string) => void;
}) {
  const [data, setData] = React.useState<AdminSubmissionsData>({
    leads: [],
    serviceBookings: [],
  });
  const [loading, setLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<"lead" | "service">("lead");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [notesDraft, setNotesDraft] = React.useState<Record<string, string>>(
    {}
  );
  const [busyId, setBusyId] = React.useState<string | null>(null);

  const fetchSubmissions = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/submissions", { cache: "no-store" });
      if (!res.ok) {
        onNotify("error", "ไม่สามารถโหลดรายการลูกค้าได้");
        return;
      }
      const json: AdminSubmissionsData = await res.json();
      setData({
        leads: Array.isArray(json.leads) ? json.leads : [],
        serviceBookings: Array.isArray(json.serviceBookings)
          ? json.serviceBookings
          : [],
      });
      const draft: Record<string, string> = {};
      for (const l of json.leads ?? []) draft[l.id] = l.adminNote ?? "";
      for (const s of json.serviceBookings ?? []) draft[s.id] = s.adminNote ?? "";
      setNotesDraft(draft);
    } catch {
      onNotify("error", "เกิดข้อผิดพลาดในการเชื่อมต่อรายการลูกค้า");
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  React.useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  const updateItem = async (
    type: "lead" | "service",
    id: string,
    status: SubmissionStatus,
    adminNote?: string
  ) => {
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id, status, adminNote }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify("error", json.error || "อัปเดตสถานะไม่สำเร็จ");
        return;
      }
      setData((prev) => {
        if (type === "lead") {
          return {
            ...prev,
            leads: prev.leads.map((item) =>
              item.id === id ? { ...item, status, adminNote } : item
            ),
          };
        }
        return {
          ...prev,
          serviceBookings: prev.serviceBookings.map((item) =>
            item.id === id ? { ...item, status, adminNote } : item
          ),
        };
      });
      onNotify("success", "บันทึกสถานะและหมายเหตุเจ้าหน้าที่เรียบร้อย");
    } catch {
      onNotify("error", "ไม่สามารถอัปเดตข้อมูลได้");
    } finally {
      setBusyId(null);
    }
  };

  const deleteItem = async (type: "lead" | "service", id: string) => {
    if (!window.confirm("ยืนยันการลบรายการนี้ใช่หรือไม่?")) return;
    setBusyId(id);
    try {
      const res = await fetch(
        `/api/admin/submissions?type=${type}&id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        onNotify("error", "ลบรายการไม่สำเร็จ");
        return;
      }
      setData((prev) => ({
        leads:
          type === "lead"
            ? prev.leads.filter((x) => x.id !== id)
            : prev.leads,
        serviceBookings:
          type === "service"
            ? prev.serviceBookings.filter((x) => x.id !== id)
            : prev.serviceBookings,
      }));
      onNotify("success", "ลบรายการเรียบร้อยแล้ว");
    } catch {
      onNotify("error", "ไม่สามารถลบรายการได้");
    } finally {
      setBusyId(null);
    }
  };

  const exportCsv = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    if (activeTab === "lead") {
      downloadCsv(
        `isuzu-tsh-leads-${stamp}.csv`,
        [
          "รหัสอ้างอิง",
          "วันที่ส่ง",
          "ประเภท",
          "ชื่อ-นามสกุล",
          "เบอร์โทร",
          "รุ่นรถ",
          "รุ่นย่อย",
          "สาขา",
          "วันสะดวก",
          "เวลาสะดวก",
          "หมายเหตุลูกค้า",
          "สถานะ",
          "บันทึกเจ้าหน้าที่",
        ],
        data.leads.map((l) => [
          l.referenceNo,
          l.submittedAt,
          l.requestType === "test-drive" ? "จองทดลองขับ" : "ขอใบเสนอราคา",
          l.fullName,
          l.phone,
          l.model,
          l.trim,
          l.branchName ?? l.branchId,
          l.preferredDate,
          l.preferredTime,
          l.note,
          STATUS_META[l.status]?.label ?? l.status,
          l.adminNote,
        ])
      );
    } else {
      downloadCsv(
        `isuzu-tsh-service-bookings-${stamp}.csv`,
        [
          "รหัสนัดหมาย",
          "วันที่ส่ง",
          "ชื่อ-นามสกุล",
          "เบอร์โทร",
          "สาขา",
          "ประเภทบริการ",
          "รุ่นรถ",
          "ทะเบียนรถ",
          "เลขไมล์",
          "วันที่นัด",
          "เวลาที่นัด",
          "หมายเหตุลูกค้า",
          "สถานะ",
          "บันทึกเจ้าหน้าที่",
        ],
        data.serviceBookings.map((s) => [
          s.referenceNo,
          s.submittedAt,
          s.fullName,
          s.phone,
          s.branchName ?? s.branchId,
          s.serviceType,
          s.vehicleModel,
          s.licensePlate,
          s.mileageKm,
          s.preferredDate,
          s.preferredTime,
          s.note,
          STATUS_META[s.status]?.label ?? s.status,
          s.adminNote,
        ])
      );
    }
    onNotify("success", "ส่งออกไฟล์ CSV เรียบร้อยแล้ว");
  };

  const newLeadsCount = data.leads.filter((l) => l.status === "new").length;
  const newServiceCount = data.serviceBookings.filter(
    (s) => s.status === "new"
  ).length;

  const filteredLeads: AdminLeadSubmission[] = data.leads.filter((l) =>
    statusFilter === "all" ? true : l.status === statusFilter
  );
  const filteredServices: AdminServiceSubmission[] =
    data.serviceBookings.filter((s) =>
      statusFilter === "all" ? true : s.status === statusFilter
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-line-subtle">
        <div className="space-y-1">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-primary">
            ภาพรวมและรายการลูกค้าติดต่อ
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary">
            ติดตามคำขอใบเสนอราคา จองทดลองขับ และนัดหมายเข้าศูนย์บริการ พร้อมอัปเดตสถานะและส่งออก CSV
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={fetchSubmissions}>
            <RefreshCw className="h-3.5 w-3.5" />
            รีเฟรช
          </Button>
          <Button variant="navy" size="sm" onClick={exportCsv}>
            <Download className="h-3.5 w-3.5" />
            ส่งออก CSV
          </Button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-line-subtle bg-white p-4">
          <div className="text-xs text-ink-muted">ลูกค้าสนใจรถทั้งหมด</div>
          <div className="mt-1 font-numeric tabular-nums text-2xl font-bold text-ink-primary">
            {data.leads.length}
          </div>
        </div>
        <div className="rounded-xl border border-line-subtle bg-white p-4">
          <div className="text-xs text-ink-muted">ลูกค้าใหม่ (รอติดต่อ)</div>
          <div className="mt-1 font-numeric tabular-nums text-2xl font-bold text-brand-red">
            {newLeadsCount}
          </div>
        </div>
        <div className="rounded-xl border border-line-subtle bg-white p-4">
          <div className="text-xs text-ink-muted">นัดหมายศูนย์บริการทั้งหมด</div>
          <div className="mt-1 font-numeric tabular-nums text-2xl font-bold text-ink-primary">
            {data.serviceBookings.length}
          </div>
        </div>
        <div className="rounded-xl border border-line-subtle bg-white p-4">
          <div className="text-xs text-ink-muted">คิวศูนย์ใหม่ (รอยืนยัน)</div>
          <div className="mt-1 font-numeric tabular-nums text-2xl font-bold text-brand-navy">
            {newServiceCount}
          </div>
        </div>
      </div>

      {/* Tabs + Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("lead")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold border transition-colors ${
              activeTab === "lead"
                ? "bg-brand-red text-white border-brand-red"
                : "bg-white text-ink-secondary border-line-subtle hover:text-ink-primary"
            }`}
          >
            <Car className="h-4 w-4" />
            ใบเสนอราคา / ทดลองขับ ({data.leads.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("service")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold border transition-colors ${
              activeTab === "service"
                ? "bg-brand-navy text-white border-brand-navy"
                : "bg-white text-ink-secondary border-line-subtle hover:text-ink-primary"
            }`}
          >
            <Wrench className="h-4 w-4" />
            นัดหมายเข้าศูนย์ ({data.serviceBookings.length})
          </button>
        </div>

        <select
          aria-label="กรองตามสถานะ"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-[38px] rounded-lg border border-line-strong bg-white px-3 text-sm text-ink-primary"
        >
          <option value="all">ทุกสถานะ</option>
          <option value="new">รายการใหม่</option>
          <option value="contacted">ติดต่อแล้ว</option>
          <option value="completed">ดำเนินการเสร็จสิ้น</option>
          <option value="cancelled">ยกเลิก</option>
        </select>
      </div>

      {/* List */}
      {loading ? (
        <div className="rounded-xl border border-line-subtle bg-white p-10 text-center text-sm text-ink-secondary flex items-center justify-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          กำลังโหลดรายการ...
        </div>
      ) : activeTab === "lead" ? (
        filteredLeads.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line-strong bg-white p-10 text-center space-y-2">
            <Inbox className="h-8 w-8 mx-auto text-ink-muted" />
            <p className="text-sm font-medium text-ink-primary">
              ยังไม่มีรายการคำขอจากลูกค้าในตัวกรองนี้
            </p>
            <p className="text-xs text-ink-muted">
              เมื่อลูกค้ากรอกฟอร์มหน้า /register ข้อมูลจะปรากฏที่นี่ทันที
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLeads.map((lead) => {
              const meta = STATUS_META[lead.status] ?? STATUS_META.new;
              const isBusy = busyId === lead.id;
              return (
                <article
                  key={lead.id}
                  className="rounded-xl border border-line-subtle bg-white p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-numeric font-bold text-sm text-brand-red">
                          {lead.referenceNo}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.className}`}
                        >
                          {meta.label}
                        </span>
                        <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                          {lead.requestType === "test-drive"
                            ? "จองทดลองขับ"
                            : "ขอใบเสนอราคา"}
                        </span>
                      </div>
                      <h3 className="font-heading text-base font-bold text-ink-primary">
                        {lead.fullName} —{" "}
                        <a
                          href={`tel:${lead.phone}`}
                          className="font-numeric text-brand-navy hover:text-brand-red underline underline-offset-2"
                        >
                          {lead.phone}
                        </a>
                      </h3>
                    </div>
                    <div className="text-xs text-ink-muted font-numeric">
                      ส่งเมื่อ {formatThaiDateTime(lead.submittedAt)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-lg bg-surface-canvas p-3 text-xs sm:text-sm text-ink-secondary">
                    <div>
                      <span className="text-ink-muted">รุ่นรถ: </span>
                      <strong className="text-ink-primary">
                        {lead.model}
                        {lead.trim ? ` (${lead.trim})` : ""}
                      </strong>
                    </div>
                    <div>
                      <span className="text-ink-muted">สาขา: </span>
                      <strong className="text-ink-primary">
                        {lead.branchName ?? lead.branchId}
                      </strong>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                      <span>
                        {lead.preferredDate || "-"} {lead.preferredTime || ""}
                      </span>
                    </div>
                    {lead.note && (
                      <div className="sm:col-span-3 pt-1 border-t border-line-subtle">
                        <span className="text-ink-muted">หมายเหตุลูกค้า: </span>
                        <span className="text-ink-primary">{lead.note}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-2.5">
                    <select
                      aria-label="สถานะรายการ"
                      value={lead.status}
                      disabled={isBusy}
                      onChange={(e) =>
                        updateItem(
                          "lead",
                          lead.id,
                          e.target.value as SubmissionStatus,
                          notesDraft[lead.id]
                        )
                      }
                      className="min-h-[40px] rounded-lg border border-line-strong bg-white px-3 text-sm text-ink-primary md:w-48"
                    >
                      <option value="new">รายการใหม่</option>
                      <option value="contacted">ติดต่อแล้ว</option>
                      <option value="completed">ดำเนินการเสร็จสิ้น</option>
                      <option value="cancelled">ยกเลิก</option>
                    </select>
                    <input
                      type="text"
                      value={notesDraft[lead.id] ?? ""}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({
                          ...prev,
                          [lead.id]: e.target.value,
                        }))
                      }
                      placeholder="บันทึกโน้ตเจ้าหน้าที่ (เช่น โทรแจ้งตารางผ่อนแล้ว นัดมาวันเสาร์)..."
                      className={inputClassName}
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={isBusy}
                        onClick={() =>
                          updateItem(
                            "lead",
                            lead.id,
                            lead.status,
                            notesDraft[lead.id]
                          )
                        }
                      >
                        <Save className="h-3.5 w-3.5" />
                        บันทึกโน้ต
                      </Button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => deleteItem("lead", lead.id)}
                        aria-label="ลบรายการ"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle text-ink-muted hover:border-red-200 hover:bg-brand-red-tint hover:text-brand-red transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : filteredServices.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong bg-white p-10 text-center space-y-2">
          <Inbox className="h-8 w-8 mx-auto text-ink-muted" />
          <p className="text-sm font-medium text-ink-primary">
            ยังไม่มีรายการนัดหมายเข้าศูนย์ในตัวกรองนี้
          </p>
          <p className="text-xs text-ink-muted">
            เมื่อลูกค้าส่งแบบฟอร์มหน้า /service-booking ข้อมูลจะปรากฏที่นี่ทันที
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredServices.map((sv) => {
            const meta = STATUS_META[sv.status] ?? STATUS_META.new;
            const isBusy = busyId === sv.id;
            return (
              <article
                key={sv.id}
                className="rounded-xl border border-line-subtle bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-numeric font-bold text-sm text-brand-navy">
                        {sv.referenceNo}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.className}`}
                      >
                        {meta.label}
                      </span>
                      <span className="rounded-full bg-brand-navy-surface px-2.5 py-0.5 text-xs font-medium text-brand-navy">
                        {sv.serviceType}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-ink-primary">
                      {sv.fullName} —{" "}
                      <a
                        href={`tel:${sv.phone}`}
                        className="inline-flex items-center gap-1 font-numeric text-brand-navy hover:text-brand-red underline underline-offset-2"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {sv.phone}
                      </a>
                    </h3>
                  </div>
                  <div className="text-xs text-ink-muted font-numeric">
                    ส่งเมื่อ {formatThaiDateTime(sv.submittedAt)}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-lg bg-surface-canvas p-3 text-xs sm:text-sm text-ink-secondary">
                  <div>
                    <span className="text-ink-muted">ทะเบียน/รุ่น: </span>
                    <strong className="text-ink-primary">
                      {sv.licensePlate}
                      {sv.vehicleModel ? ` (${sv.vehicleModel})` : ""}
                    </strong>
                  </div>
                  <div>
                    <span className="text-ink-muted">สาขา: </span>
                    <strong className="text-ink-primary">
                      {sv.branchName ?? sv.branchId}
                    </strong>
                  </div>
                  <div>
                    <span className="text-ink-muted">วัน-เวลานัด: </span>
                    <strong className="font-numeric text-ink-primary">
                      {sv.preferredDate} ({sv.preferredTime})
                    </strong>
                  </div>
                  {sv.mileageKm && (
                    <div>
                      <span className="text-ink-muted">เลขไมล์: </span>
                      <span className="font-numeric text-ink-primary">
                        {sv.mileageKm} กม.
                      </span>
                    </div>
                  )}
                  {sv.note && (
                    <div className="sm:col-span-3 pt-1 border-t border-line-subtle">
                      <span className="text-ink-muted">รายละเอียดเพิ่มเติม: </span>
                      <span className="text-ink-primary">{sv.note}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-2.5">
                  <select
                    aria-label="สถานะนัดหมาย"
                    value={sv.status}
                    disabled={isBusy}
                    onChange={(e) =>
                      updateItem(
                        "service",
                        sv.id,
                        e.target.value as SubmissionStatus,
                        notesDraft[sv.id]
                      )
                    }
                    className="min-h-[40px] rounded-lg border border-line-strong bg-white px-3 text-sm text-ink-primary md:w-48"
                  >
                    <option value="new">รายการใหม่</option>
                    <option value="contacted">ติดต่อแล้ว</option>
                    <option value="completed">ดำเนินการเสร็จสิ้น</option>
                    <option value="cancelled">ยกเลิก</option>
                  </select>
                  <input
                    type="text"
                    value={notesDraft[sv.id] ?? ""}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({
                        ...prev,
                        [sv.id]: e.target.value,
                      }))
                    }
                    placeholder="บันทึกโน้ตเจ้าหน้าที่ศูนย์บริการ..."
                    className={inputClassName}
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={isBusy}
                      onClick={() =>
                        updateItem(
                          "service",
                          sv.id,
                          sv.status,
                          notesDraft[sv.id]
                        )
                      }
                    >
                      <Save className="h-3.5 w-3.5" />
                      บันทึกโน้ต
                    </Button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => deleteItem("service", sv.id)}
                      aria-label="ลบรายการ"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle text-ink-muted hover:border-red-200 hover:bg-brand-red-tint hover:text-brand-red transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
