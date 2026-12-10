import { z } from "zod";
import { normalizeThaiPhone, THAI_PHONE_REGEX } from "./lead-schema";

export const SERVICE_TYPES = [
  "เช็กระยะ",
  "ซ่อมทั่วไป",
  "เคลมสีและตัวถัง",
  "ตรวจเช็กก่อนเดินทาง",
  "อื่นๆ",
] as const;

export type ServiceType = (typeof SERVICE_TYPES)[number];

export const serviceBookingSchema = z.object({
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
  branchId: z.string().trim().min(1, "กรุณาเลือกสาขาที่ต้องการเข้าศูนย์"),
  serviceType: z.enum(SERVICE_TYPES, {
    required_error: "กรุณาเลือกประเภทบริการ",
  }),
  vehicleModel: z.string().trim().max(120).optional().default(""),
  licensePlate: z
    .string()
    .trim()
    .min(2, "กรุณากรอกหมายเลขทะเบียนรถ")
    .max(30, "หมายเลขทะเบียนรถยาวเกินไป"),
  mileageKm: z
    .string()
    .trim()
    .max(12)
    .optional()
    .default("")
    .refine((val) => val === "" || /^[0-9,]+$/.test(val), {
      message: "กรุณากรอกเลขไมล์เป็นตัวเลขเท่านั้น",
    }),
  preferredDate: z.string().trim().min(1, "กรุณาเลือกวันที่สะดวกเข้าศูนย์"),
  preferredTime: z.string().trim().min(1, "กรุณาเลือกช่วงเวลาที่สะดวก"),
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

export type ServiceBookingFormValues = z.input<typeof serviceBookingSchema>;
export type ServiceBookingPayload = z.output<typeof serviceBookingSchema>;
