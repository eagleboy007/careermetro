import { z } from "zod";

/** How a required skill compares with the user's resume (FR-11). */
export const gapStatus = z.enum(["met", "missing", "weak", "outdated"]);
export type GapStatus = z.infer<typeof gapStatus>;

/**
 * One gap as shown to the user. Every gap cites the resume line it came from,
 * or says plainly that nothing in the resume covers it (FR-12).
 */
export const gap = z.object({
  skillId: z.string().min(1),
  skillName: z.string().min(1),
  status: gapStatus.exclude(["met"]),
  resumeQuote: z.string().min(1).nullable(),
  requirement: z.string().min(1),
  explanation: z.string().min(1),
  /** Set when the gap stands for a "one of these" group: skillId is the suggested skill, and any skill of the group fills it. */
  groupId: z.string().min(1).optional(),
});
export type Gap = z.infer<typeof gap>;

/** More required skills than any role profile lists; content tests keep roles under it. */
export const MAX_GAPS = 20;

export const gapAnalysis = z.object({
  /** The role profile's slug; analyses from a pasted job description will need their own field. */
  roleSlug: z.string().min(1),
  gaps: z.array(gap).max(MAX_GAPS),
  metSkillIds: z.array(z.string()),
  /** Nice-to-have skills and where the resume stands on each, for the "bonus" list. */
  niceToHave: z.array(z.object({ skillId: z.string().min(1), skillName: z.string().min(1), status: gapStatus })).default([]),
  readiness: z.object({
    headline: z.string().min(1),
    explanation: z.string().min(1),
    estimatedHours: z.number().int().nonnegative(),
  }),
  /**
   * The person's track of this role (docs/plans/tracks-plan.md), saved from the Track picker on Your goals: a track id
   * from src/content/role-tracks.json, or null for the whole role. Absent until the person picks one. The matcher
   * never sets it; the analysis's gaps stay the whole role's.
   */
  trackId: z.string().regex(/^[a-z0-9-]+$/).max(60).nullable().optional(),
  /**
   * When the person came back to this role as their destination (docs/plans/change-destination-plan.md): set when the
   * Gaps page reuses this stored analysis while another one is current, so it is current again. Absent on an analysis
   * only ever picked when it was made; then its creation time stands. The matcher never sets it.
   */
  chosenAt: z.iso.datetime().optional(),
  /**
   * Set when the Gaps page made this analysis for another role while the person already had a destination
   * (docs/plans/change-destination-plan.md, follow-ups): it shows that role's gaps, but it is not their destination
   * until they press "Make this my destination", which drops it and sets `chosenAt`. Absent otherwise. The matcher never
   * sets it.
   */
  notChosen: z.literal(true).optional(),
  /**
   * C26 part 5 (docs/plans/signup-levels-plan.md section 7): set when the destination is a job posting the person pasted
   * (L6 and up). The gaps are the posting's required skills against the resume; `roleSlug` is then the closest library
   * role, which Departures, Market, Practice and the other role-keyed screens follow. Company and title as the person
   * typed them, shown only to them. Absent on every analysis of a library role.
   */
  posting: z
    .object({
      jobCheckId: z.uuid(),
      company: z.string().trim().min(1).max(200),
      title: z.string().trim().min(1).max(200),
    })
    .strict()
    .optional(),
});
export type GapAnalysis = z.infer<typeof gapAnalysis>;

/** "Make this my destination" on a role's Gaps page, or "Switch back" on the Map: the analysis to make current. */
export const destinationChoice = z.strictObject({ analysisId: z.uuid() });
export type DestinationChoice = z.infer<typeof destinationChoice>;
