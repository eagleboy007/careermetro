import { istDayWords } from "@/lib/day-words";

/** "21 Nov 2026" in India time, for the date of the person's level step (C26). Shared by the server page and the screen. */
export const stepDateText = (iso: string): string => istDayWords(iso, { year: true });
