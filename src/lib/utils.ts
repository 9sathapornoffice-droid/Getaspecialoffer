import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBaht(amount: number): string {
  return new Intl.NumberFormat("th-TH").format(Math.round(amount));
}

export function formatBahtCurrency(amount: number): string {
  return `${formatBaht(amount)} บาท`;
}

export function formatKm(km: number): string {
  return `${new Intl.NumberFormat("th-TH").format(Math.round(km))} กม.`;
}
