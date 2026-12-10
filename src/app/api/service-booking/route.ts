import { NextResponse } from "next/server";
import crypto from "crypto";
import { serviceBookingSchema } from "@/components/forms/service-booking-schema";
import { branchesData } from "@/lib/data";
import { appendServiceBookingSubmission } from "@/lib/submissions-store";

function generateServiceRef(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SV-${y}${m}${d}-${rand}`;
}

async function forwardServiceNotifications(payload: {
  referenceNo: string;
  fullName: string;
  phone: string;
  branchName: string;
  serviceType: string;
  vehicleModel?: string;
  licensePlate: string;
  mileageKm?: string;
  preferredDate: string;
  preferredTime: string;
  note?: string;
  pdpaConsentAt: string;
  submittedAt: string;
}) {
  const tasks: Promise<unknown>[] = [];

  const lineToken = process.env.LINE_NOTIFY_TOKEN;
  if (lineToken) {
    const message = [
      `\n[นัดหมายศูนย์บริการ] รหัส ${payload.referenceNo}`,
      `ชื่อ: ${payload.fullName}`,
      `โทร: ${payload.phone}`,
      `สาขา: ${payload.branchName}`,
      `บริการ: ${payload.serviceType}`,
      `ทะเบียนรถ: ${payload.licensePlate}${payload.vehicleModel ? ` (${payload.vehicleModel})` : ""}`,
      payload.mileageKm ? `เลขไมล์: ${payload.mileageKm} กม.` : null,
      `วัน-เวลา: ${payload.preferredDate} ${payload.preferredTime}`,
      payload.note ? `หมายเหตุ: ${payload.note}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    tasks.push(
      fetch("https://notify-api.line.me/api/notify", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${lineToken}`,
        },
        body: new URLSearchParams({ message }),
      }).catch((err) =>
        console.error("[service-booking] LINE Notify error:", err)
      )
    );
  }

  const sheetsWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (sheetsWebhook) {
    tasks.push(
      fetch(sheetsWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "service-booking", ...payload }),
      }).catch((err) =>
        console.error("[service-booking] Google Sheets webhook error:", err)
      )
    );
  }

  const emailWebhook = process.env.LEAD_EMAIL_WEBHOOK_URL;
  if (emailWebhook) {
    tasks.push(
      fetch(emailWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "service-booking", ...payload }),
      }).catch((err) =>
        console.error("[service-booking] Email webhook error:", err)
      )
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "รูปแบบข้อมูลไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง" },
        { status: 400 }
      );
    }

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceNo: generateServiceRef(),
          message: "ระบบได้รับข้อมูลนัดหมายเรียบร้อยแล้ว",
        },
        { status: 200 }
      );
    }

    const parsed = serviceBookingSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง";
      return NextResponse.json(
        {
          ok: false,
          message: firstError,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const submittedAt = new Date().toISOString();
    const pdpaConsentAt = data.pdpaConsentAt ?? submittedAt;
    const referenceNo = generateServiceRef();

    const branch = branchesData.find((b) => b.id === data.branchId);
    const branchName = branch?.nameTh ?? data.branchId;

    const record = {
      id: crypto.randomUUID(),
      referenceNo,
      fullName: data.fullName,
      phone: data.phone,
      branchId: data.branchId,
      branchName,
      serviceType: data.serviceType,
      vehicleModel: data.vehicleModel || undefined,
      licensePlate: data.licensePlate,
      mileageKm: data.mileageKm || undefined,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      note: data.note || undefined,
      pdpaConsentAt,
      submittedAt,
      status: "new" as const,
    };

    try {
      await appendServiceBookingSubmission(record);
    } catch (err) {
      console.error("[service-booking] Failed to persist submission:", err);
    }

    console.info(
      "[service-booking] New service booking received:",
      JSON.stringify(record)
    );
    await forwardServiceNotifications(record);

    return NextResponse.json(
      {
        ok: true,
        referenceNo,
        submittedAt,
        message: `บันทึกคำขอนัดหมายเข้าศูนย์บริการสาขา${branch?.shortNameTh ?? branchName}เรียบร้อยแล้ว เจ้าหน้าที่ฝ่ายบริการจะติดต่อยืนยันคิวกับท่านอีกครั้ง`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[service-booking] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "ไม่สามารถส่งคำขอนัดหมายได้ในขณะนี้ กรุณาลองใหม่อีกครั้งหรือโทรนัดหมายกับศูนย์บริการโดยตรง",
      },
      { status: 500 }
    );
  }
}
