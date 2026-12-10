import type { BranchHours } from "@/types/dealer";

export interface OpenStatus {
  isOpen: boolean;
  labelTh: string;
  detailTh: string;
  currentTimeBangkok: string;
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
}

/**
 * Evaluates whether a showroom/service center is currently open
 * in Asia/Bangkok (UTC+7) timezone.
 */
export function getBangkokOpenStatus(
  hours: BranchHours,
  now: Date = new Date()
): OpenStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Bangkok",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "08";
  const minuteStr = parts.find((p) => p.type === "minute")?.value ?? "00";

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const dayOfWeek = dayMap[weekdayStr] ?? 1;
  const hour = Number(hourStr) % 24;
  const minute = Number(minuteStr);
  const currentMinutes = hour * 60 + minute;

  const openMinutes = parseMinutes(hours.open);
  const closeMinutes = parseMinutes(hours.close);

  const isDayOpen = hours.daysOpen.includes(dayOfWeek);
  const isOpen =
    isDayOpen && currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  const currentTimeBangkok = `${String(hour).padStart(2, "0")}:${String(
    minute
  ).padStart(2, "0")} น.`;

  if (isOpen) {
    return {
      isOpen: true,
      labelTh: "เปิดให้บริการอยู่",
      detailTh: `วันนี้เปิดถึง ${hours.close} น.`,
      currentTimeBangkok,
    };
  }

  return {
    isOpen: false,
    labelTh: "ปิดให้บริการขณะนี้",
    detailTh: `เปิดทำการ ${hours.open}–${hours.close} น.`,
    currentTimeBangkok,
  };
}
