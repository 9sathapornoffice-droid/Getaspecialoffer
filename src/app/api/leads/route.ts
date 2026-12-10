import { NextResponse } from "next/server";
import crypto from "crypto";
import { leadFormSchema } from "@/components/forms/lead-schema";
import { branchesData } from "@/lib/data";
import { appendLeadSubmission } from "@/lib/submissions-store";

function generateRefCode(prefix: string): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${y}${m}${d}-${rand}`;
}

async function forwardNotifications(payload: {
  referenceNo: string;
  requestTypeLabel: string;
  fullName: string;
  phone: string;
  model: string;
  trim?: string;
  branchName: string;
  preferredDate?: string;
  preferredTime?: string;
  note?: string;
  pdpaConsentAt: string;
  submittedAt: string;
}) {
  const tasks: Promise<unknown>[] = [];

  const lineToken = process.env.LINE_NOTIFY_TOKEN;
  if (lineToken) {
    const message = [
      `\n[${payload.requestTypeLabel}] รหัส ${payload.referenceNo}`,
      `ชื่อ: ${payload.fullName}`,
      `โทร: ${payload.phone}`,
      `รุ่นรถ: ${payload.model}${payload.trim ? ` (${payload.trim})` : ""}`,
      `สาขา: ${payload.branchName}`,
      payload.preferredDate
        ? `วัน-เวลาที่สะดวก: ${payload.preferredDate} ${payload.preferredTime || ""}`
        : null,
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
      }).catch((err) => console.error("[leads] LINE Notify error:", err))
    );
  }

  const sheetsWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (sheetsWebhook) {
    tasks.push(
      fetch(sheetsWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "lead", ...payload }),
      }).catch((err) => console.error("[leads] Google Sheets webhook error:", err))
    );
  }

  const emailWebhook = process.env.LEAD_EMAIL_WEBHOOK_URL;
  if (emailWebhook) {
    tasks.push(
      fetch(emailWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "lead", ...payload }),
      }).catch((err) => console.error("[leads] Email webhook error:", err))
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

    // Silent rejection for honeypot bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceNo: generateRefCode("TSH"),
          message: "ระบบได้รับข้อมูลเรียบร้อยแล้ว",
        },
        { status: 200 }
      );
    }

    const parsed = leadFormSchema.safeParse(body);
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
    const referenceNo = generateRefCode(
      data.requestType === "test-drive" ? "TD" : "QT"
    );

    const branch = branchesData.find((b) => b.id === data.branchId);
    const branchName = branch?.nameTh ?? data.branchId;
    const requestTypeLabel =
      data.requestType === "test-drive" ? "จองทดลองขับ" : "ขอใบเสนอราคา";

    const record = {
      id: crypto.randomUUID(),
      referenceNo,
      requestType: data.requestType,
      requestTypeLabel,
      fullName: data.fullName,
      phone: data.phone,
      model: data.model,
      trim: data.trim || undefined,
      branchId: data.branchId,
      branchName,
      preferredDate: data.preferredDate || undefined,
      preferredTime: data.preferredTime || undefined,
      note: data.note || undefined,
      pdpaConsentAt,
      submittedAt,
      status: "new" as const,
    };

    try {
      await appendLeadSubmission(record);
    } catch (err) {
      console.error("[leads] Failed to persist submission:", err);
    }

    console.info("[leads] New inquiry received:", JSON.stringify(record));
    await forwardNotifications(record);

    return NextResponse.json(
      {
        ok: true,
        referenceNo,
        submittedAt,
        message: `อีซูซุ ตั้งเซียฮวด ได้รับคำขอ${requestTypeLabel}ของท่านเรียบร้อยแล้ว ที่ปรึกษาการขายสาขา${branch?.shortNameTh ?? branchName}จะติดต่อกลับโดยเร็วที่สุด`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[leads] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "ไม่สามารถส่งข้อมูลได้ในขณะนี้ กรุณาลองใหม่อีกครั้งหรือโทรติดต่อโชว์รูมโดยตรง",
      },
      { status: 500 }
    );
  }
}
