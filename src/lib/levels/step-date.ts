/** "21 Nov 2026" in India time, for the date of the person's level step (C26). Shared by the server page and the screen. */
export function stepDateText(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}
