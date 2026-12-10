import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import type { CollectionKey } from "@/types/dealer";

const ALLOWED_COLLECTIONS: ReadonlySet<CollectionKey> = new Set([
  "company",
  "branches",
  "models",
  "promotions",
  "team",
  "reviews",
  "news",
]);

function resolveCollectionPath(collection: string): string | null {
  if (!ALLOWED_COLLECTIONS.has(collection as CollectionKey)) {
    return null;
  }
  return path.join(process.cwd(), "src", "data", `${collection}.json`);
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ collection: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  const { collection } = await context.params;
  const filePath = resolveCollectionPath(collection);
  if (!filePath) {
    return NextResponse.json(
      { error: "ไม่พบชุดข้อมูลที่ระบุ" },
      { status: 404 }
    );
  }

  try {
    const raw = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(raw);
    return NextResponse.json({ ok: true, collection, data });
  } catch (error) {
    console.error(`[admin/data/${collection}] GET error:`, error);
    return NextResponse.json(
      { error: "ไม่สามารถอ่านไฟล์ข้อมูลได้" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ collection: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  const { collection } = await context.params;
  const filePath = resolveCollectionPath(collection);
  if (!filePath) {
    return NextResponse.json(
      { error: "ไม่พบชุดข้อมูลที่ระบุ" },
      { status: 404 }
    );
  }

  try {
    const payload = await request.json().catch(() => undefined);
    if (payload === undefined || payload === null) {
      return NextResponse.json(
        { error: "รูปแบบข้อมูล JSON ไม่ถูกต้อง" },
        { status: 400 }
      );
    }

    // Accept either raw collection value or wrapped { data: ... }
    const data =
      typeof payload === "object" &&
      !Array.isArray(payload) &&
      "data" in payload &&
      Object.keys(payload).length === 1
        ? (payload as { data: unknown }).data
        : payload;

    if (collection === "company") {
      if (typeof data !== "object" || data === null || Array.isArray(data)) {
        return NextResponse.json(
          { error: "ข้อมูลบริษัทต้องเป็นรูปแบบ Object" },
          { status: 400 }
        );
      }
    } else if (!Array.isArray(data)) {
      return NextResponse.json(
        { error: `ชุดข้อมูล ${collection} ต้องเป็นรูปแบบ Array` },
        { status: 400 }
      );
    }

    await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error(`[admin/data/${collection}] PUT error:`, error);
    return NextResponse.json(
      { error: "ไม่สามารถบันทึกข้อมูลได้" },
      { status: 500 }
    );
  }
}
