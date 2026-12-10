import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import type { CollectionKey } from "@/types/dealer";

const ALL_COLLECTIONS: CollectionKey[] = [
  "company",
  "branches",
  "models",
  "promotions",
  "team",
  "reviews",
  "news",
];

function getDataPath(collection: CollectionKey): string {
  return path.join(process.cwd(), "src", "data", `${collection}.json`);
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  try {
    const backup: Record<string, unknown> = {
      exportedAt: new Date().toISOString(),
    };

    for (const key of ALL_COLLECTIONS) {
      const raw = await fs.readFile(getDataPath(key), "utf8");
      backup[key] = JSON.parse(raw);
    }

    return NextResponse.json(backup);
  } catch (error) {
    console.error("[admin/backup] GET error:", error);
    return NextResponse.json(
      { error: "ไม่สามารถส่งออกข้อมูลสำรองได้" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "ไฟล์สำรองข้อมูลไม่ถูกต้อง" },
        { status: 400 }
      );
    }

    const restored: CollectionKey[] = [];

    for (const key of ALL_COLLECTIONS) {
      if (!(key in body) || body[key] === undefined || body[key] === null) {
        continue;
      }
      const value = body[key];
      if (key === "company") {
        if (typeof value !== "object" || Array.isArray(value)) {
          return NextResponse.json(
            { error: "รูปแบบข้อมูล company ไม่ถูกต้อง" },
            { status: 400 }
          );
        }
      } else if (!Array.isArray(value)) {
        return NextResponse.json(
          { error: `รูปแบบข้อมูล ${key} ต้องเป็น Array` },
          { status: 400 }
        );
      }

      await fs.writeFile(
        getDataPath(key),
        `${JSON.stringify(value, null, 2)}\n`,
        "utf8"
      );
      restored.push(key);
    }

    if (restored.length === 0) {
      return NextResponse.json(
        { error: "ไม่พบชุดข้อมูลที่สามารถกู้คืนได้ในไฟล์ที่นำเข้า" },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true, restored });
  } catch (error) {
    console.error("[admin/backup] POST error:", error);
    return NextResponse.json(
      { error: "ไม่สามารถกู้คืนข้อมูลสำรองได้" },
      { status: 500 }
    );
  }
}
