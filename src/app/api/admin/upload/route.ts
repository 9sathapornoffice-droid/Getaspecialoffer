import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".pdf"]);
const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB
const UPLOADS_DIR = path.join(process.cwd(), "public", "assets", "uploads");

function sanitizeFilename(originalName: string): {
  base: string;
  ext: string;
} {
  const ext = path.extname(originalName).toLowerCase();
  const rawBase = path.basename(originalName, path.extname(originalName));
  const safeBase =
    rawBase
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "asset";
  return { base: safeBase, ext };
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "กรุณาเข้าสู่ระบบผู้ดูแลก่อนดำเนินการ" },
      { status: 401 }
    );
  }

  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const entries = await fs.readdir(UPLOADS_DIR, { withFileTypes: true });
    const files = entries
      .filter(
        (entry) =>
          entry.isFile() &&
          ALLOWED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      )
      .map((entry) => `/assets/uploads/${entry.name}`)
      .sort()
      .reverse();

    return NextResponse.json({ files });
  } catch (error) {
    console.error("[admin/upload] GET error:", error);
    return NextResponse.json(
      { error: "ไม่สามารถอ่านรายการไฟล์อัปโหลดได้" },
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
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "ไม่พบไฟล์ที่อัปโหลด (ฟิลด์ file)" },
        { status: 400 }
      );
    }

    const { base, ext } = sanitizeFilename(file.name || "upload");
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: "รองรับเฉพาะไฟล์ภาพ (.png, .jpg, .jpeg, .webp) และไฟล์ .pdf เท่านั้น" },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "ขนาดไฟล์ต้องไม่เกิน 15 MB" },
        { status: 400 }
      );
    }

    const timestamp = Date.now();
    const filename = `${timestamp}-${base}${ext}`;
    const targetPath = path.join(UPLOADS_DIR, filename);

    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(targetPath, buffer);

    return NextResponse.json({
      ok: true,
      url: `/assets/uploads/${filename}`,
    });
  } catch (error) {
    console.error("[admin/upload] POST error:", error);
    return NextResponse.json(
      { error: "ไม่สามารถอัปโหลดไฟล์ได้ในขณะนี้" },
      { status: 500 }
    );
  }
}
