import { z } from "zod";

export const THAI_PHONE_REGEX = /^0[0-9]{8,9}$/;

export function normalizeThaiPhone(value: string): string {
  return value.replace(/[\s-]/g, "");
}

export const leadFormSchema = z.object({
  requestType: z.enum(["test-drive", "quote"], {
    required_error: "กรุณาเลือกประเภทคำขอ",
  }),
  fullName: z
    .string()
    .trim()
    .min(2, "กรุณากรอกชื่อ-นามสกุลอย่างน้อย 2 ตัวอักษร")
    .max(120, "ชื่อ-นามสกุลยาวเกินไป"),
  phone: z
    .string()
    .trim()
    .transform(normalizeThaiPhone)
    .refine((val) => THAI_PHONE_REGEX.test(val), {
      message: "กรุณากรอกเบอร์โทรศัพท์ไทย 9–10 หลัก (ขึ้นต้นด้วย 0)",
    }),
  model: z.string().trim().min(1, "กรุณาเลือกรุ่นรถที่สนใจ").max(160),
  trim: z.string().trim().max(160).optional().default(""),
  branchId: z.string().trim().min(1, "กรุณาเลือกสาขาที่สะดวก"),
  preferredDate: z.string().trim().max(40).optional().default(""),
  preferredTime: z.string().trim().max(40).optional().default(""),
  note: z.string().trim().max(1000, "หมายเหตุต้องไม่เกิน 1,000 ตัวอักษร").optional().default(""),
  /** Honeypot anti-spam field — must remain empty */
  website: z.string().max(0, "Invalid submission").optional().default(""),
  pdpaConsent: z.literal(true, {
    errorMap: () => ({
      message: "กรุณายินยอมให้เก็บและใช้ข้อมูลส่วนบุคคลตามนโยบาย PDPA",
    }),
  }),
  pdpaConsentAt: z.string().datetime().optional(),
});

export type LeadFormValues = z.input<typeof leadFormSchema>;
export type LeadPayload = z.output<typeof leadFormSchema>;
