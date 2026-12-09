/**
 * The job check's skill match (beta readiness item 7): the share of the skills a posting asks for that the person
 * covers, from the same matcher statuses the check shows (covered = on the resume or proved). It is a skill match only,
 * never a chance of being shortlisted, and the words around it say so. Null when the posting asks for no skill we check.
 * Zod-free and server-free, so client components may import it.
 */
export function skillMatchPercent(covered: number, asked: number): number | null {
  if (asked <= 0) return null;
  return Math.round((Math.min(covered, asked) * 100) / asked);
}

export const SKILL_MATCH_NOTE = "A skill match, not your chance of being shortlisted.";
