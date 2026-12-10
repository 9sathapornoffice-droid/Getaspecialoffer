"use client";

import * as React from "react";
import Link from "next/link";
import {
  Building2,
  Car,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  Menu,
  Newspaper,
  ShieldCheck,
  Star,
  Tag,
  Upload,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui";
import {
  createId,
  type AdminSectionId,
  type ToastItem,
} from "./admin-types";
import { ToastStack } from "./AdminFields";
import { SubmissionsManager } from "./SubmissionsManager";
import { CompanyEditor } from "./CompanyEditor";
import { ModelsEditor } from "./ModelsEditor";
import { PromotionsEditor } from "./PromotionsEditor";
import { BranchesEditor } from "./BranchesEditor";
import {
  NewsEditor,
  ReviewsEditor,
  TeamEditor,
} from "./CatalogEditors";

const NAV_ITEMS: {
  id: AdminSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "submissions", label: "ภาพรวม & รายการลูกค้า", icon: Inbox },
  { id: "company", label: "ข้อมูลบริษัท & โซเชียล", icon: Building2 },
  { id: "models", label: "รุ่นรถ ราคา รุ่นย่อย & สี", icon: Car },
  { id: "promotions", label: "โปรโมชันและแคมเปญ", icon: Tag },
  { id: "branches", label: "สาขาและเวลาทำการ", icon: MapPin },
  { id: "team", label: "ทีมที่ปรึกษาการขาย", icon: Users },
  { id: "reviews", label: "รีวิวส่งมอบรถ", icon: Star },
  { id: "news", label: "บทความ / ข่าวสาร", icon: Newspaper },
];

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loginError, setLoginError] = React.useState<string | null>(null);
  const [loggingIn, setLoggingIn] = React.useState(false);

  const [activeSection, setActiveSection] =
    React.useState<AdminSectionId>("submissions");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const [backupBusy, setBackupBusy] = React.useState(false);
  const importInputRef = React.useRef<HTMLInputElement>(null);

  const notify = React.useCallback(
    (type: ToastItem["type"], message: string) => {
      const id = createId("toast");
      setToasts((prev) => [...prev, { id, type, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const dismissToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const json = await res.json();
        setAuthenticated(Boolean(json.authenticated));
      } catch {
        setAuthenticated(false);
      } finally {
        setAuthChecked(true);
      }
    })();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!password.trim()) {
      setLoginError("กรุณากรอกรหัสผ่านผู้ดูแลระบบ");
      return;
    }

    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok || !json.authenticated) {
        setLoginError(
          json.error || "รหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบและลองใหม่อีกครั้ง"
        );
        return;
      }
      setAuthenticated(true);
      setPassword("");
      notify("success", "เข้าสู่ระบบจัดการเว็บไซต์เรียบร้อยแล้ว");
    } catch {
      setLoginError("ไม่สามารถเชื่อมต่อระบบยืนยันตัวตนได้");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } finally {
      setAuthenticated(false);
      notify("info", "ออกจากระบบเรียบร้อยแล้ว");
    }
  };

  const handleExportBackup = async () => {
    setBackupBusy(true);
    try {
      const res = await fetch("/api/admin/backup", { cache: "no-store" });
      if (!res.ok) {
        notify("error", "ไม่สามารถส่งออกข้อมูลสำรองได้");
        return;
      }
      const json = await res.json();
      const blob = new Blob([JSON.stringify(json, null, 2)], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `isuzu-tsh-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      notify("success", "ดาวน์โหลดไฟล์สำรองข้อมูล JSON เรียบร้อยแล้ว");
    } catch {
      notify("error", "เกิดข้อผิดพลาดในการสำรองข้อมูล");
    } finally {
      setBackupBusy(false);
    }
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      !window.confirm(
        "การนำเข้าไฟล์สำรองจะเขียนทับข้อมูลปัจจุบันทั้งหมด ยืนยันดำเนินการต่อหรือไม่?"
      )
    ) {
      if (importInputRef.current) importInputRef.current.value = "";
      return;
    }

    setBackupBusy(true);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        notify("error", json.error || "นำเข้าข้อมูลสำรองไม่สำเร็จ");
        return;
      }
      notify("success", "กู้คืนข้อมูลจากไฟล์สำรองเรียบร้อย กำลังรีเฟรชหน้า...");
      window.setTimeout(() => window.location.reload(), 1000);
    } catch {
      notify("error", "ไฟล์ JSON ไม่ถูกต้องหรือไม่สามารถนำเข้าได้");
    } finally {
      setBackupBusy(false);
      if (importInputRef.current) importInputRef.current.value = "";
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-[70vh] bg-surface-canvas flex items-center justify-center p-6">
        <div className="flex items-center gap-2.5 text-sm text-ink-secondary">
          <Loader2 className="h-5 w-5 animate-spin text-brand-red" />
          <span>กำลังตรวจสอบสิทธิ์ผู้ดูแลระบบ...</span>
        </div>
      </div>
    );
  }

  /* =========================== LOGIN GATE =========================== */
  if (!authenticated) {
    return (
      <section className="min-h-[78vh] bg-surface-canvas flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md rounded-2xl border border-line-subtle bg-white p-7 sm:p-8 shadow-card space-y-6">
          <div className="space-y-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy text-white">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-ink-primary">
              ระบบหลังบ้าน อีซูซุ ตั้งเซียฮวด
            </h1>
            <p className="text-sm text-ink-secondary">
              เข้าสู่ระบบเพื่อจัดการรุ่นรถ ราคา โปรโมชัน สาขา และรายการลูกค้าติดต่อ
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-ink-primary"
              >
                รหัสผ่านผู้ดูแลระบบ
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่านผู้ดูแลระบบ"
                  className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white pl-3.5 pr-11 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-ink-muted hover:text-ink-primary"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-brand-red-tint px-3.5 py-2.5 text-xs sm:text-sm text-brand-red-deep"
              >
                {loginError}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={loggingIn}
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  กำลังเข้าสู่ระบบ...
                </>
              ) : (
                "เข้าสู่ระบบจัดการเว็บไซต์"
              )}
            </Button>
          </form>

          <div className="pt-4 border-t border-line-subtle flex items-center justify-between text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-navy" />
              สำหรับเจ้าหน้าที่เท่านั้น
            </span>
            <Link
              href="/"
              className="font-medium text-brand-navy hover:text-brand-red"
            >
              กลับหน้าเว็บไซต์
            </Link>
          </div>
        </div>
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </section>
    );
  }

  /* =========================== ADMIN SHELL =========================== */
  return (
    <div className="min-h-screen bg-surface-canvas">
      {/* Top Admin Utility Bar */}
      <div className="bg-surface-obsidian text-ink-inverse border-b border-line-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="เปิดเมนูระบบหลังบ้าน"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand-red font-heading text-xs font-bold text-white">
                TSH
              </span>
              <span className="font-heading text-sm sm:text-base font-bold text-white">
                ระบบจัดการเว็บไซต์ อีซูซุ ตั้งเซียฮวด
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-ink-inverse hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              ดูหน้าเว็บไซต์
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-red transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              ออกจากระบบ
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar */}
          <aside
            className={`lg:col-span-3 space-y-4 ${
              mobileMenuOpen ? "block" : "hidden lg:block"
            }`}
          >
            <nav
              aria-label="เมนูระบบหลังบ้าน"
              className="rounded-2xl border border-line-subtle bg-white p-3 shadow-card space-y-1"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors text-left ${
                      isActive
                        ? "bg-brand-red text-white shadow-sm"
                        : "text-ink-secondary hover:bg-surface-canvas hover:text-ink-primary"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Backup & Restore Card */}
            <div className="rounded-2xl border border-line-subtle bg-white p-4 shadow-card space-y-3">
              <div className="text-xs font-bold text-ink-primary">
                สำรองและกู้คืนข้อมูล (JSON Backup)
              </div>
              <p className="text-[11px] leading-relaxed text-ink-muted">
                ดาวน์โหลดข้อมูลทั้งหมดเก็บไว้ก่อนแก้ไขครั้งใหญ่ หรือนำเข้าไฟล์สำรองเพื่อกู้คืน
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={backupBusy}
                  onClick={handleExportBackup}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 py-2 text-xs font-semibold text-ink-primary hover:border-brand-navy hover:text-brand-navy disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  ส่งออก
                </button>
                <button
                  type="button"
                  disabled={backupBusy}
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 py-2 text-xs font-semibold text-ink-primary hover:border-brand-red hover:text-brand-red disabled:opacity-50"
                >
                  <Upload className="h-3.5 w-3.5" />
                  นำเข้า
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportBackup}
                  className="hidden"
                />
              </div>
            </div>
          </aside>

          {/* Active Editor Canvas */}
          <main className="lg:col-span-9 min-w-0">
            {activeSection === "submissions" && (
              <SubmissionsManager onNotify={notify} />
            )}
            {activeSection === "company" && (
              <CompanyEditor onNotify={notify} />
            )}
            {activeSection === "models" && <ModelsEditor onNotify={notify} />}
            {activeSection === "promotions" && (
              <PromotionsEditor onNotify={notify} />
            )}
            {activeSection === "branches" && (
              <BranchesEditor onNotify={notify} />
            )}
            {activeSection === "team" && <TeamEditor onNotify={notify} />}
            {activeSection === "reviews" && (
              <ReviewsEditor onNotify={notify} />
            )}
            {activeSection === "news" && <NewsEditor onNotify={notify} />}
          </main>
        </div>
      </div>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
