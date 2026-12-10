import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "ระบบหลังบ้าน (Admin CMS)",
  description: "ระบบจัดการข้อมูลเว็บไซต์ อีซูซุ ตั้งเซียฮวด",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
