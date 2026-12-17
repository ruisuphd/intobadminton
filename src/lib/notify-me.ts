/** Product reminders saved on this device only, with the address in plain text. */

const STORAGE_KEY = "intobadminton.notify-me.v1";

export type NotifyMeIntent = {
  productId: string;
  /** Lowercased email the user opted in with. */
  email: string;
  /** ISO timestamp when the intent was recorded. */
  at: string;
};

function loadAll(): NotifyMeIntent[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return null;
    const valid = parsed.every(
      (row): row is NotifyMeIntent =>
        row != null &&
        typeof row === "object" &&
        typeof (row as NotifyMeIntent).productId === "string" &&
        typeof (row as NotifyMeIntent).email === "string" &&
        typeof (row as NotifyMeIntent).at === "string"
    );
    return valid ? parsed : null;
  } catch {
    return null;
  }
}

function saveAll(rows: NotifyMeIntent[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
    return true;
  } catch {
    return false;
  }
}

export function getNotifyMeIntent(productId: string): NotifyMeIntent | null {
  return loadAll()?.find((row) => row.productId === productId) ?? null;
}

export function setNotifyMeIntent(productId: string, email: string): NotifyMeIntent | null {
  const rows = loadAll();
  if (!rows) return null;
  const next: NotifyMeIntent = {
    productId,
    email: email.trim().toLowerCase(),
    at: new Date().toISOString(),
  };
  const rest = rows.filter((row) => row.productId !== productId);
  return saveAll([next, ...rest]) ? next : null;
}

export function clearNotifyMeIntent(productId: string): boolean {
  const rows = loadAll();
  if (!rows) return false;
  return saveAll(rows.filter((row) => row.productId !== productId));
}
