import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  readSubmissionsStore,
  writeSubmissionsStore,
} from "@/lib/submissions-store";
import type { SubmissionStatus } from "@/types/dealer";

const VALID_STATUSES: ReadonlySet<SubmissionStatus> = new Set([
  "new",
  "contacted",
  "completed",
  "cancelled",
]);

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  try {
    const store = await readSubmissionsStore();
    return NextResponse.json(store);
  } catch (error) {
    console.error("[admin/submissions] GET error:", error);
    return NextResponse.json(
      { error: "ไม่สามารถอ่านรายการข้อมูลลูกค้าได้" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json().catch(() => null)) as {
      type?: "lead" | "service";
      id?: string;
      status?: SubmissionStatus;
      adminNote?: string;
    } | null;

    if (
      !body ||
      (body.type !== "lead" && body.type !== "service") ||
      typeof body.id !== "string" ||
      !body.id.trim()
    ) {
      return NextResponse.json(
        { error: "ข้อมูลคำขออัปเดตไม่ครบถ้วน" },
        { status: 400 }
      );
    }

    if (body.status !== undefined && !VALID_STATUSES.has(body.status)) {
      return NextResponse.json(
        { error: "สถานะที่ระบุไม่ถูกต้อง" },
        { status: 400 }
      );
    }

    const store = await readSubmissionsStore();
    const list = body.type === "lead" ? store.leads : store.serviceBookings;
    const item = list.find((entry) => entry.id === body.id);

    if (!item) {
      return NextResponse.json(
        { error: "ไม่พบรายการที่ต้องการอัปเดต" },
        { status: 404 }
      );
    }

    if (body.status !== undefined) {
      item.status = body.status;
    }
    if (body.adminNote !== undefined) {
      item.adminNote = body.adminNote;
    }
    item.updatedAt = new Date().toISOString();

    await writeSubmissionsStore(store);
    return NextResponse.json({ ok: true, item });
  } catch (error) {
    console.error("[admin/submissions] PATCH error:", error);
    return NextResponse.json(
      { error: "ไม่สามารถอัปเดตสถานะรายการได้" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const id = searchParams.get("id");

    if ((type !== "lead" && type !== "service") || !id) {
      return NextResponse.json(
        { error: "กรุณาระบุ type และ id ที่ต้องการลบ" },
        { status: 400 }
      );
    }

    const store = await readSubmissionsStore();
    if (type === "lead") {
      const before = store.leads.length;
      store.leads = store.leads.filter((item) => item.id !== id);
      if (store.leads.length === before) {
        return NextResponse.json(
          { error: "ไม่พบรายการที่ต้องการลบ" },
          { status: 404 }
        );
      }
    } else {
      const before = store.serviceBookings.length;
      store.serviceBookings = store.serviceBookings.filter(
        (item) => item.id !== id
      );
      if (store.serviceBookings.length === before) {
        return NextResponse.json(
          { error: "ไม่พบรายการที่ต้องการลบ" },
          { status: 404 }
        );
      }
    }

    await writeSubmissionsStore(store);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin/submissions] DELETE error:", error);
    return NextResponse.json(
      { error: "ไม่สามารถลบรายการได้" },
      { status: 500 }
    );
  }
}
