"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { branchesData, companyData, modelsData } from "@/lib/data";
import { Button, ButtonLink } from "@/components/ui";
import {
  SERVICE_TYPES,
  serviceBookingSchema,
  type ServiceBookingFormValues,
  type ServiceBookingPayload,
} from "./service-booking-schema";

const SERVICE_TIME_SLOTS = [
  "08:00 – 09:30 น.",
  "09:30 – 11:00 น.",
  "11:00 – 12:00 น.",
  "13:00 – 14:30 น.",
  "14:30 – 16:00 น.",
];

interface BookingResult {
  referenceNo: string;
  message: string;
  branchName: string;
  serviceType: string;
  licensePlate: string;
  preferredDate: string;
  preferredTime: string;
}

export function ServiceBookingForm() {
  const searchParams = useSearchParams();
  const [result, setResult] = React.useState<BookingResult | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const paramBranch = searchParams.get("branch");
  const initialBranch =
    branchesData.find(
      (b) => b.id === paramBranch || b.slug === paramBranch
    )?.id ??
    branchesData[0]?.id ??
    "";

  const todayIso = React.useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ServiceBookingFormValues, unknown, ServiceBookingPayload>({
    resolver: zodResolver(serviceBookingSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      branchId: initialBranch,
      serviceType: SERVICE_TYPES[0],
      vehicleModel: "",
      licensePlate: "",
      mileageKm: "",
      preferredDate: "",
      preferredTime: SERVICE_TIME_SLOTS[0],
      note: "",
      website: "",
      pdpaConsent: undefined as unknown as true,
    },
  });

  const onSubmit = async (values: ServiceBookingPayload) => {
    setServerError(null);
    const pdpaConsentAt = new Date().toISOString();

    try {
      const response = await fetch("/api/service-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          pdpaConsentAt,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setServerError(
          data.message ||
            "เกิดข้อผิดพลาดในการส่งคำขอนัดหมาย กรุณาลองใหม่อีกครั้ง"
        );
        return;
      }

      const branch = branchesData.find((b) => b.id === values.branchId);
      setResult({
        referenceNo: data.referenceNo,
        message: data.message,
        branchName: branch?.nameTh ?? values.branchId,
        serviceType: values.serviceType,
        licensePlate: values.licensePlate,
        preferredDate: values.preferredDate,
        preferredTime: values.preferredTime,
      });
    } catch {
      setServerError(
        "ไม่สามารถเชื่อมต่อระบบได้ในขณะนี้ กรุณาตรวจสอบอินเทอร์เน็ตหรือโทรนัดหมายกับศูนย์บริการโดยตรง"
      );
    }
  };

  if (result) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-card">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-primary">
              ได้รับคำขอนัดหมายศูนย์บริการแล้ว
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">{result.message}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-line-subtle bg-surface-canvas p-4 text-sm">
          <div>
            <dt className="text-ink-muted">รหัสนัดหมาย</dt>
            <dd className="mt-0.5 font-numeric tabular-nums font-bold text-brand-red text-base">
              {result.referenceNo}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">ประเภทบริการ</dt>
            <dd className="mt-0.5 font-semibold text-ink-primary">
              {result.serviceType}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">ทะเบียนรถ</dt>
            <dd className="mt-0.5 font-medium text-ink-primary">
              {result.licensePlate}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">วัน-เวลาที่เลือก</dt>
            <dd className="mt-0.5 font-numeric font-medium text-ink-primary">
              {result.preferredDate} ({result.preferredTime})
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-ink-muted">สาขาที่เข้าใช้บริการ</dt>
            <dd className="mt-0.5 font-medium text-ink-primary">
              {result.branchName}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ButtonLink href={companyData.social.lineUrl} variant="line" external>
            <MessageCircle className="h-4 w-4" />
            ส่งข้อมูลเพิ่มทาง LINE
          </ButtonLink>
          <ButtonLink href={companyData.hotlineHref} variant="secondary">
            <Phone className="h-4 w-4" />
            โทรศูนย์บริการ {companyData.hotline}
          </ButtonLink>
          <Button
            variant="ghost"
            onClick={() => {
              setResult(null);
              reset();
            }}
          >
            นัดหมายคันอื่นเพิ่มเติม
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-line-subtle bg-white p-6 sm:p-8 shadow-card space-y-6"
    >
      {/* Customer Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="sv-fullName"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            ชื่อ-นามสกุล <span className="text-brand-red">*</span>
          </label>
          <input
            id="sv-fullName"
            type="text"
            autoComplete="name"
            placeholder="เช่น สุชาติ พัฒนา"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="sv-phone"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            เบอร์โทรศัพท์ <span className="text-brand-red">*</span>
          </label>
          <input
            id="sv-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="08X-XXX-XXXX"
            aria-invalid={Boolean(errors.phone)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm font-numeric tabular-nums text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* Branch & Service Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="sv-branchId"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            สาขาที่ต้องการเข้าศูนย์ <span className="text-brand-red">*</span>
          </label>
          <select
            id="sv-branchId"
            aria-invalid={Boolean(errors.branchId)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("branchId")}
          >
            {branchesData.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.nameTh} ({branch.serviceHours.displayTh})
              </option>
            ))}
          </select>
          {errors.branchId && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.branchId.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="sv-serviceType"
            className="flex items-center gap-1.5 text-sm font-medium text-ink-primary mb-1.5"
          >
            <Wrench className="h-4 w-4 text-ink-muted" />
            ประเภทบริการ <span className="text-brand-red">*</span>
          </label>
          <select
            id="sv-serviceType"
            aria-invalid={Boolean(errors.serviceType)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("serviceType")}
          >
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.serviceType && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.serviceType.message}
            </p>
          )}
        </div>
      </div>

      {/* Vehicle Info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="sv-vehicleModel"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            รุ่นรถอีซูซุ
          </label>
          <input
            id="sv-vehicleModel"
            type="text"
            list="isuzu-model-suggestions"
            placeholder="เช่น D-Max Hi-Lander / MU-X"
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("vehicleModel")}
          />
          <datalist id="isuzu-model-suggestions">
            {modelsData.map((m) => (
              <option key={m.id} value={m.nameTh} />
            ))}
          </datalist>
        </div>

        <div>
          <label
            htmlFor="sv-licensePlate"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            ทะเบียนรถ <span className="text-brand-red">*</span>
          </label>
          <input
            id="sv-licensePlate"
            type="text"
            placeholder="เช่น กข 1234 นครปฐม"
            aria-invalid={Boolean(errors.licensePlate)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("licensePlate")}
          />
          {errors.licensePlate && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.licensePlate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="sv-mileageKm"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            เลขไมล์ปัจจุบัน (กม.)
          </label>
          <input
            id="sv-mileageKm"
            type="text"
            inputMode="numeric"
            placeholder="เช่น 30000"
            aria-invalid={Boolean(errors.mileageKm)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm font-numeric tabular-nums text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("mileageKm")}
          />
          {errors.mileageKm && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.mileageKm.message}
            </p>
          )}
        </div>
      </div>

      {/* Preferred Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="sv-preferredDate"
            className="flex items-center gap-1.5 text-sm font-medium text-ink-primary mb-1.5"
          >
            <Calendar className="h-4 w-4 text-ink-muted" />
            วันที่สะดวกเข้าศูนย์ <span className="text-brand-red">*</span>
          </label>
          <input
            id="sv-preferredDate"
            type="date"
            min={todayIso}
            aria-invalid={Boolean(errors.preferredDate)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm font-numeric text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("preferredDate")}
          />
          {errors.preferredDate && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="sv-preferredTime"
            className="flex items-center gap-1.5 text-sm font-medium text-ink-primary mb-1.5"
          >
            <Clock className="h-4 w-4 text-ink-muted" />
            ช่วงเวลาที่สะดวก <span className="text-brand-red">*</span>
          </label>
          <select
            id="sv-preferredTime"
            aria-invalid={Boolean(errors.preferredTime)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("preferredTime")}
          >
            {SERVICE_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.preferredTime.message}
            </p>
          )}
        </div>
      </div>

      {/* Note */}
      <div>
        <label
          htmlFor="sv-note"
          className="block text-sm font-medium text-ink-primary mb-1.5"
        >
          อาการหรือรายการที่ต้องการตรวจเช็กเพิ่มเติม
        </label>
        <textarea
          id="sv-note"
          rows={3}
          placeholder="เช่น เช็กระยะ 30,000 กม. เปลี่ยนน้ำมันเครื่อง ตรวจเช็กช่วงล่าง หรือแจ้งบริษัทประกันสำหรับเคลมสี"
          className="w-full rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
          {...register("note")}
        />
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="sv-website">Website</label>
        <input
          id="sv-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {/* PDPA Consent */}
      <div className="rounded-xl border border-line-subtle bg-surface-canvas p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-line-strong text-brand-red focus:ring-brand-red"
            aria-invalid={Boolean(errors.pdpaConsent)}
            {...register("pdpaConsent")}
          />
          <span className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
            ข้าพเจ้ายินยอมให้{" "}
            <strong className="font-semibold text-ink-primary">
              {companyData.legalNameTh}
            </strong>{" "}
            เก็บรวบรวม ใช้ และติดต่อกลับเพื่อยืนยันคิวนัดหมายเข้าศูนย์บริการและติดตามงานซ่อมตาม{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-brand-navy underline underline-offset-2 hover:text-brand-red"
            >
              นโยบายความเป็นส่วนตัว (PDPA)
            </Link>{" "}
            <span className="text-brand-red">*</span>
          </span>
        </label>
        {errors.pdpaConsent && (
          <p className="mt-2 text-xs text-brand-red" role="alert">
            {errors.pdpaConsent.message}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-brand-red-tint p-4 text-sm text-brand-red-deep"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-brand-red" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4 text-brand-navy shrink-0" />
          <span>ศูนย์บริการเปิดทำการ จันทร์–เสาร์ กรุณานัดหมายล่วงหน้าอย่างน้อย 1 วัน</span>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="sm:min-w-[220px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              กำลังบันทึกนัดหมาย...
            </>
          ) : (
            "ยืนยันนัดหมายเข้าศูนย์"
          )}
        </Button>
      </div>
    </form>
  );
}
