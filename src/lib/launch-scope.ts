/**
 * The launch scope (beta readiness item 2, PM 2 for Milin 2026-12-09): one setting, LEAN_LAUNCH, read on the server at
 * request time. Milin said no job applying and no Arrivals at launch, so the lean scope hides Arrivals and Express apply
 * from the menus and answers not-found on their pages. Nothing is deleted, and LEAN_LAUNCH=0 brings everything back.
 *
 * - LEAN_LAUNCH unset: lean in production, full everywhere else (local, previews, CI).
 * - "0": full. "1": lean. "2": lean plus the sections waiting on Milin's confirmation (LEAN_PENDING below).
 *
 * Zod-free and server-free, so client components may import the lists.
 */
export type LaunchScope = "full" | "lean" | "leaner";

/** Hidden in the lean scope. Express apply is not a section of its own: it goes with Arrivals (`expressApplyOn`). */
export const LEAN_HIDDEN = ["arrivals"] as const;
/** Proposed for hiding at launch, still visible until Milin confirms; LEAN_LAUNCH=2 hides them too. */
export const LEAN_PENDING = ["corporate", "network", "inbox", "market", "timetable"] as const;

export type LaunchSection = (typeof LEAN_HIDDEN)[number] | (typeof LEAN_PENDING)[number];

export function launchScope(env: Record<string, string | undefined> = process.env): LaunchScope {
  const value = env.LEAN_LAUNCH?.trim();
  if (value === "0") return "full";
  if (value === "1") return "lean";
  if (value === "2") return "leaner";
  return env.VERCEL_ENV === "production" ? "lean" : "full";
}

/** The sections this scope hides from the menus and routes. */
export function hiddenSections(scope: LaunchScope): LaunchSection[] {
  if (scope === "full") return [];
  return scope === "lean" ? [...LEAN_HIDDEN] : [...LEAN_HIDDEN, ...LEAN_PENDING];
}

/** Express apply (applying to jobs companies posted here) shows only in the full scope. */
export function expressApplyOn(scope: LaunchScope): boolean {
  return scope === "full";
}

/** Whether a path sits under a hidden section, e.g. /arrivals or /arrivals/x. */
export function hiddenPath(path: string, scope: LaunchScope): boolean {
  return hiddenSections(scope).some((s) => path === `/${s}` || path.startsWith(`/${s}/`));
}
