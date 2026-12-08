import { LEVELS } from "@/lib/schemas/constants";

/*
 * C26 part 5: who may make a pasted job posting their destination. No Zod here, so client components can import it.
 */

/** The lowest shown level whose person may make a posting their destination (Milin's change to the 2026-10-12 rule). */
export const POSTING_DESTINATION_FROM = "L6" satisfies (typeof LEVELS)[number];

export const allowsPostingDestination = (level: string): boolean =>
  (LEVELS as readonly string[]).indexOf(level) >= LEVELS.indexOf(POSTING_DESTINATION_FROM);

/** Where "Paste a job description" goes: the destination page from L6 up, else the existing check. */
export const pasteJobHref = (resumeId: string, level: string) =>
  allowsPostingDestination(level) ? `/resume/${resumeId}/job/destination` : `/resume/${resumeId}/role/other`;
