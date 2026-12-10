import fs from "fs/promises";
import path from "path";
import type {
  LeadSubmission,
  ServiceBookingSubmission,
  SubmissionsStore,
} from "@/types/dealer";

const SUBMISSIONS_FILE = path.join(process.cwd(), "src", "data", "submissions.json");

export async function readSubmissionsStore(): Promise<SubmissionsStore> {
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SubmissionsStore>;
    return {
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      serviceBookings: Array.isArray(parsed.serviceBookings)
        ? parsed.serviceBookings
        : [],
    };
  } catch {
    return { leads: [], serviceBookings: [] };
  }
}

export async function writeSubmissionsStore(
  store: SubmissionsStore
): Promise<void> {
  await fs.mkdir(path.dirname(SUBMISSIONS_FILE), { recursive: true });
  await fs.writeFile(
    SUBMISSIONS_FILE,
    `${JSON.stringify(store, null, 2)}\n`,
    "utf8"
  );
}

export async function appendLeadSubmission(
  submission: LeadSubmission
): Promise<void> {
  const store = await readSubmissionsStore();
  store.leads.unshift(submission);
  await writeSubmissionsStore(store);
}

export async function appendServiceBookingSubmission(
  submission: ServiceBookingSubmission
): Promise<void> {
  const store = await readSubmissionsStore();
  store.serviceBookings.unshift(submission);
  await writeSubmissionsStore(store);
}
