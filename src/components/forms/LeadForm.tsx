"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { branchesData, companyData, modelsData } from "@/lib/data";
import { Button, ButtonLink } from "@/components/ui";
import {
  leadFormSchema,
  type LeadFormValues,
  type LeadPayload,
} from "./lead-schema";

interface SubmitResult {
  referenceNo: string;
  message: string;
  requestType: "test-drive" | "quote";
  fullName: string;
  model: string;
  branchName: string;
}

const TIME_SLOTS = [
  "08:30 – 10:30 น.",
  "10:30 – 12:00 น.",
  "13:00 – 15:00 น.",
  "15:00 – 17:00 น.",
  "ให้เจ้าหน้าที่ติดต่อกลับเพื่อยืนยันเวลา",
];

function resolveInitialModel(rawModel: string | null): string {
  if (!rawModel) return modelsData[0]?.nameTh ?? "";
  const trimmed = rawModel.trim();
  const matched = modelsData.find(
    (m) =>
      m.slug.toLowerCase() === trimmed.toLowerCase() ||
      m.id.toLowerCase() === trimmed.toLowerCase() ||
      m.name.toLowerCase() === trimmed.toLowerCase() ||
      m.nameTh === trimmed
  );
  return matched ? matched.nameTh : trimmed;
}

export function LeadForm() {
  const searchParams = useSearchParams();
  const [submitResult, setSubmitResult] = React.useState<SubmitResult | null>(
    null
  );
  const [serverError, setServerError] = React.useState<string | null>(null);

  const paramType = searchParams.get("type");
  const paramModel = searchParams.get("model");
  const paramTrim = searchParams.get("trim") ?? "";
  const paramNote = searchParams.get("note") ?? "";
  const paramBranch = searchParams.get("branch");

  const initialRequestType: "test-drive" | "quote" =
    paramType === "quote" ? "quote" : "test-drive";
  const initialModel = resolveInitialModel(paramModel);
  const initialBranch =
    branchesData.find(
      (b) => b.id === paramBranch || b.slug === paramBranch
    )?.id ??
    branchesData[0]?.id ??
    "";

  const isCustomModel =
    Boolean(initialModel) &&
    !modelsData.some((m) => m.nameTh === initialModel);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues, unknown, LeadPayload>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      requestType: initialRequestType,
      fullName: "",
      phone: "",
      model: initialModel,
      trim: paramTrim,
      branchId: initialBranch,
      preferredDate: "",
      preferredTime: TIME_SLOTS[0],
      note: paramNote,
      website: "",
      pdpaConsent: undefined as unknown as true,
    },
  });

  const requestType = watch("requestType");
  const selectedModel = watch("model");

  const todayIso = React.useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const onSubmit = async (values: LeadPayload) => {
    setServerError(null);
    const pdpaConsentAt = new Date().toISOString();

    try {
      const response = await fetch("/api/leads", {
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
          data.message || "เกิดข้อผิดพลาดในการส่งข้อมูล กรุณาลองใหม่อีกครั้ง"
        );
        return;
      }

      const branch = branchesData.find((b) => b.id === values.branchId);
      setSubmitResult({
        referenceNo: data.referenceNo,
        message: data.message,
        requestType: values.requestType,
        fullName: values.fullName,
        model: values.model,
        branchName: branch?.nameTh ?? values.branchId,
      });
    } catch {
      setServerError(
        "ไม่สามารถเชื่อมต่อระบบได้ในขณะนี้ กรุณาตรวจสอบอินเทอร์เน็ตหรือโทรติดต่อโชว์รูมโดยตรง"
      );
    }
  };

  if (submitResult) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-card">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-primary">
              บันทึกคำขอเรียบร้อยแล้ว
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              {submitResult.message}
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-line-subtle bg-surface-canvas p-4 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-ink-muted">หมายเลขอ้างอิง</dt>
            <dd className="mt-0.5 font-numeric tabular-nums font-bold text-brand-red text-base">
              {submitResult.referenceNo}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">ประเภทคำขอ</dt>
            <dd className="mt-0.5 font-semibold text-ink-primary">
              {submitResult.requestType === "test-drive"
                ? "จองทดลองขับ"
                : "ขอใบเสนอราคา"}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">รุ่นรถที่สนใจ</dt>
            <dd className="mt-0.5 font-medium text-ink-primary">
              {submitResult.model}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">สาขาที่ดูแล</dt>
            <dd className="mt-0.5 font-medium text-ink-primary">
              {submitResult.branchName}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ButtonLink
            href={companyData.social.lineUrl}
            variant="line"
            external
          >
            <MessageCircle className="h-4 w-4" />
            แชท LINE เพื่อส่งรายละเอียดเพิ่ม
          </ButtonLink>
          <ButtonLink href={companyData.hotlineHref} variant="secondary">
            <Phone className="h-4 w-4" />
            โทร {companyData.hotline}
          </ButtonLink>
          <Button
            variant="ghost"
            onClick={() => {
              setSubmitResult(null);
              reset();
            }}
          >
            ส่งคำขอรายการใหม่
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
      {/* Request Type Switcher */}
      <div>
        <label className="block text-sm font-semibold text-ink-primary mb-2.5">
          ประเภทคำขอ <span className="text-brand-red">*</span>
        </label>
        <div
          role="radiogroup"
          aria-label="ประเภทคำขอ"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <button
            type="button"
            role="radio"
            aria-checked={requestType === "test-drive"}
            onClick={() => setValue("requestType", "test-drive", { shouldValidate: true })}
            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
              requestType === "test-drive"
                ? "border-brand-red bg-brand-red-tint/60 text-ink-primary"
                : "border-line-subtle bg-surface-white text-ink-secondary hover:border-line-strong"
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                requestType === "test-drive"
                  ? "bg-brand-red text-white"
                  : "bg-surface-muted text-ink-secondary"
              }`}
            >
              <Car className="h-5 w-5" />
            </div>
            <div>
              <div className="font-heading font-semibold text-base text-ink-primary">
                จองทดลองขับ
              </div>
              <div className="text-xs text-ink-secondary">
                นัดหมายทดลองขับรุ่นที่สนใจที่โชว์รูม
              </div>
            </div>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={requestType === "quote"}
            onClick={() => setValue("requestType", "quote", { shouldValidate: true })}
            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
              requestType === "quote"
                ? "border-brand-red bg-brand-red-tint/60 text-ink-primary"
                : "border-line-subtle bg-surface-white text-ink-secondary hover:border-line-strong"
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                requestType === "quote"
                  ? "bg-brand-red text-white"
                  : "bg-surface-muted text-ink-secondary"
              }`}
            >
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="font-heading font-semibold text-base text-ink-primary">
                ขอใบเสนอราคา
              </div>
              <div className="text-xs text-ink-secondary">
                รับตารางผ่อน เงินดาวน์ และข้อเสนอพิเศษ
              </div>
            </div>
          </button>
        </div>
        <input type="hidden" {...register("requestType")} />
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="lead-fullName"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            ชื่อ-นามสกุล <span className="text-brand-red">*</span>
          </label>
          <input
            id="lead-fullName"
            type="text"
            autoComplete="name"
            placeholder="เช่น สมชาย ใจดี"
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
            htmlFor="lead-phone"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            เบอร์โทรศัพท์ <span className="text-brand-red">*</span>
          </label>
          <input
            id="lead-phone"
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

      {/* Model & Branch */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="lead-model"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            รุ่นรถที่สนใจ <span className="text-brand-red">*</span>
          </label>
          <select
            id="lead-model"
            aria-invalid={Boolean(errors.model)}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("model")}
          >
            {isCustomModel && (
              <option value={initialModel}>{initialModel}</option>
            )}
            {modelsData.map((model) => (
              <option key={model.id} value={model.nameTh}>
                {model.nameTh} ({model.categoryLabelTh})
              </option>
            ))}
            <option value="รถเพื่อการพาณิชย์ / ฟลีทบริษัท">
              รถเพื่อการพาณิชย์ / ฟลีทบริษัท
            </option>
          </select>
          {errors.model && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.model.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lead-branchId"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            สาขาที่สะดวก <span className="text-brand-red">*</span>
          </label>
          <div className="relative">
            <select
              id="lead-branchId"
              aria-invalid={Boolean(errors.branchId)}
              className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              {...register("branchId")}
            >
              {branchesData.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.nameTh} ({branch.province})
                </option>
              ))}
            </select>
          </div>
          {errors.branchId && (
            <p className="mt-1.5 text-xs text-brand-red" role="alert">
              {errors.branchId.message}
            </p>
          )}
        </div>
      </div>

      {/* Optional Trim (shown when prefilled or user wants to specify) */}
      {(paramTrim || selectedModel) && (
        <div>
          <label
            htmlFor="lead-trim"
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            รุ่นย่อย / สีที่สนใจ (ถ้ามี)
          </label>
          <input
            id="lead-trim"
            type="text"
            placeholder="เช่น 1.9 Z AT สีขาวมุก หรือ 3.0 M AT 4x4"
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("trim")}
          />
        </div>
      )}

      {/* Preferred Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="lead-preferredDate"
            className="flex items-center gap-1.5 text-sm font-medium text-ink-primary mb-1.5"
          >
            <Calendar className="h-4 w-4 text-ink-muted" />
            วันที่สะดวก
          </label>
          <input
            id="lead-preferredDate"
            type="date"
            min={todayIso}
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm font-numeric text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("preferredDate")}
          />
        </div>

        <div>
          <label
            htmlFor="lead-preferredTime"
            className="flex items-center gap-1.5 text-sm font-medium text-ink-primary mb-1.5"
          >
            <Clock className="h-4 w-4 text-ink-muted" />
            ช่วงเวลาที่สะดวก
          </label>
          <select
            id="lead-preferredTime"
            className="w-full min-h-[44px] rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            {...register("preferredTime")}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Note */}
      <div>
        <label
          htmlFor="lead-note"
          className="block text-sm font-medium text-ink-primary mb-1.5"
        >
          หมายเหตุเพิ่มเติม (เช่น เงินดาวน์ที่ต้องการ, รถเทิร์น, อาชีพ)
        </label>
        <textarea
          id="lead-note"
          rows={3}
          placeholder="ระบุรายละเอียดเพิ่มเติมเพื่อให้ที่ปรึกษาการขายจัดเตรียมข้อเสนอได้ตรงใจท่านมากขึ้น"
          className="w-full rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
          {...register("note")}
        />
        {errors.note && (
          <p className="mt-1.5 text-xs text-brand-red" role="alert">
            {errors.note.message}
          </p>
        )}
      </div>

      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lead-website">Website</label>
        <input
          id="lead-website"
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
            เก็บรวบรวม ใช้ และติดต่อกลับตามข้อมูลที่ให้ไว้ เพื่อวัตถุประสงค์ในการเสนอราคา
            นัดหมายทดลองขับ และให้ข้อมูลเกี่ยวกับผลิตภัณฑ์และบริการตาม{" "}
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
          <span>ข้อมูลของท่านได้รับการคุ้มครองตามกฎหมาย PDPA</span>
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
              กำลังส่งข้อมูล...
            </>
          ) : requestType === "test-drive" ? (
            "ยืนยันจองทดลองขับ"
          ) : (
            "ยืนยันขอใบเสนอราคา"
          )}
        </Button>
      </div>

      <p className="text-xs text-ink-muted flex items-center gap-1.5">
        <MapPin className="h-3.5 w-3.5 shrink-0" />
        <span>
          {companyData.priceDisclaimerText}
        </span>
      </p>
    </form>
  );
}
