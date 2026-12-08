import "server-only";
import { and, desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { withKeyLock } from "@/db/lock";
import { gapAnalyses, jobChecks, resumes } from "@/db/schema";
import { roleProfiles } from "@/content";
import { currentAnalysis, pickedNow, type Db as ReadDb } from "@/lib/gaps/current";
import { MATCHER_VERSION } from "@/lib/gaps/match";
import { GAP_LIMITS } from "@/lib/gaps/store";
import { roleLevels } from "@/lib/levels/data";
import { readLevel, shownLevel } from "@/lib/levels/level";
import { getStandState } from "@/lib/levels/store";
import { logEvent } from "@/lib/log";
import { ownerKey, ownsResume, type Owner } from "@/lib/owner";
import { getResumeForOwner, type ResumeForReview } from "@/lib/resume/store";
import { LIMITS, takeShared } from "@/lib/shared-limit";
import type { LevelId } from "@/lib/schemas";
import type { StoredJobCheck } from "./groups";
import { allowsPostingDestination, closestRole, closestRoleChoices, postingAnalysis } from "./posting-destination";
import { standInView, type StandInView } from "./stand-in";

/*
 * C26 part 5 (docs/plans/signup-levels-plan.md section 7): a pasted job posting as the destination, from L6 up. The
 * posting is a `job_checks` row (never its text); the destination is a `gap_analyses` row with `posting` set and
 * `roleSlug` the closest role. No model call here. Nothing logged carries the company, title or any posting words.
 */

type Db = ReturnType<typeof getDb>;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The person's level as Where you stand shows it: read from the resume, after their one step. */
export async function shownLevelOf(resume: Pick<ResumeForReview, "resumeId" | "profile">, owner: Owner, db: Pick<Db, "select"> = getDb(), now = new Date()): Promise<LevelId> {
  const state = await getStandState(resume.resumeId, owner, db);
  return shownLevel(readLevel(resume.profile, now).level, state?.levelStep ?? null);
}

type OwnCheck = StoredJobCheck & { resumeId: string; roleSlug: string | null };

async function ownCheck(checkId: string, owner: Owner, db: Pick<Db, "select">): Promise<OwnCheck | null> {
  if (!UUID.test(checkId)) return null;
  const [row] = await db
    .select({
      id: jobChecks.id,
      resumeId: jobChecks.resumeId,
      roleSlug: jobChecks.roleSlug,
      company: jobChecks.company,
      title: jobChecks.title,
      requiredSkillIds: jobChecks.requiredSkillIds,
      niceSkillIds: jobChecks.niceSkillIds,
      unknownSkills: jobChecks.unknownSkills,
      createdAt: jobChecks.createdAt,
    })
    .from(jobChecks)
    .innerJoin(resumes, eq(resumes.id, jobChecks.resumeId))
    .where(and(eq(jobChecks.id, checkId), ownsResume(owner)))
    .limit(1);
  return row ?? null;
}

const ROLE_SLUGS = new Set(roleProfiles.map((r) => r.slug));

/**
 * After a posting is read for a destination: gives its check the closest role when it has none yet, from the person's
 * level. A check that already has a role keeps it. Returns the role's slug, or null when no role near the level shares
 * a skill with the posting (the person then picks one).
 */
export async function settleClosestRole(checkId: string, owner: Owner, db: Db = getDb(), now = new Date()): Promise<string | null> {
  const check = await ownCheck(checkId, owner, db);
  if (!check) return null;
  if (check.roleSlug) return check.roleSlug;
  const resume = await getResumeForOwner(check.resumeId, owner, db);
  if (!resume?.confirmed) return null;
  const role = closestRole(check.requiredSkillIds, await shownLevelOf(resume, owner, db, now), roleProfiles, roleLevels);
  if (!role) return null;
  await db.update(jobChecks).set({ roleSlug: role.slug }).where(and(eq(jobChecks.id, check.id), sql`${jobChecks.roleSlug} is null`));
  return role.slug;
}

export type PostingPage = {
  view: StandInView;
  resumeId: string;
  level: LevelId;
  /** From L6 up, on the person's own resume (never the sample, never anonymous). */
  allowed: boolean;
  roleSlug: string | null;
  choices: { slug: string; title: string }[];
  /** This posting is the person's destination now. */
  current: boolean;
};

/** One of the person's own checks as the destination page shows it, against the resume's confirmed profile. Read-only. */
export async function postingForPage(resumeId: string, checkId: string, owner: Owner, { db = getDb(), now = new Date() }: { db?: Db; now?: Date } = {}): Promise<PostingPage | null> {
  const check = await ownCheck(checkId, owner, db);
  if (!check || check.resumeId !== resumeId) return null;
  const resume = await getResumeForOwner(resumeId, owner, db);
  if (!resume?.confirmed) return null;
  const level = await shownLevelOf(resume, owner, db, now);
  const current = owner.userId !== undefined ? await currentAnalysis(owner.userId, db as unknown as ReadDb) : null;
  return {
    view: standInView(check, resume.profile, new Set(), { now }),
    resumeId,
    level,
    allowed: owner.userId !== undefined && !resume.sample && allowsPostingDestination(level),
    roleSlug: check.roleSlug,
    choices: closestRoleChoices(level, roleProfiles, roleLevels),
    current: current?.result.posting?.jobCheckId === check.id,
  };
}

export const POSTING_DESTINATION_ERRORS = ["invalid", "level", "no_role", "limit", "busy"] as const;
export type PostingDestinationError = (typeof POSTING_DESTINATION_ERRORS)[number];
export type PostingDestinationResult = { ok: true; analysisId: string } | { ok: false; error: PostingDestinationError };

export const POSTING_DESTINATION_MESSAGES: Record<PostingDestinationError, string> = {
  invalid: "That didn't work. Please refresh the page and try again.",
  level: "A job posting becomes your destination from L6 up. You can still check it against a role.",
  no_role: "Pick the role your jobs and practice should follow first.",
  limit: "That's as many destination changes as we allow in a day. Try again tomorrow.",
  busy: "Your gaps are still being worked out. Please try again in a minute.",
};

/**
 * "Make this my destination" for a posting: from L6 up, on the latest confirmed version of one of the person's own
 * resumes, never the sample. `roleSlug` changes the closest role (any role offered at the level or one step up). Marks
 * the posting's analysis picked now, made fresh from the check each time, so goals follow it as for a library role.
 * Under the person's Gaps lock and the day's destination-change limit, like "Make this my destination" on a role.
 */
export async function makePostingDestination(
  userId: string,
  checkId: string,
  roleSlug: string | null,
  deps: { db?: Db; now?: Date } = {},
): Promise<PostingDestinationResult> {
  const db = deps.db ?? getDb();
  const now = deps.now ?? new Date();
  const owner: Owner = { userId };
  const done = await withKeyLock(db, `cm-gaps:${ownerKey(owner)}`, GAP_LIMITS.lockTimeoutMs, async (tx): Promise<PostingDestinationResult> => {
    const check = await ownCheck(checkId, owner, tx);
    if (!check) return { ok: false, error: "invalid" };
    const resume = await getResumeForOwner(check.resumeId, owner, tx);
    if (!resume?.confirmed || resume.sample) return { ok: false, error: "invalid" };
    const level = await shownLevelOf(resume, owner, tx, now);
    if (!allowsPostingDestination(level)) return { ok: false, error: "level" };
    const choices = closestRoleChoices(level, roleProfiles, roleLevels);
    if (roleSlug !== null && !choices.some((c) => c.slug === roleSlug)) return { ok: false, error: "invalid" };
    const kept = check.roleSlug && ROLE_SLUGS.has(check.roleSlug) && choices.some((c) => c.slug === check.roleSlug) ? check.roleSlug : null;
    const slug = roleSlug ?? kept ?? closestRole(check.requiredSkillIds, level, roleProfiles, roleLevels)?.slug ?? null;
    if (!slug) return { ok: false, error: "no_role" };
    // Pressing again on the destination with nothing changed only refreshes it, and uses none of the day's changes.
    const destination = await currentAnalysis(userId, tx as unknown as ReadDb);
    const same = destination?.result.posting?.jobCheckId === check.id && destination.result.roleSlug === slug;
    if (!same && !(await takeShared(LIMITS.destinationChangesPerUserDay, userId, { db: tx, now: now.getTime() }))) return { ok: false, error: "limit" };
    if (slug !== check.roleSlug) await tx.update(jobChecks).set({ roleSlug: slug }).where(eq(jobChecks.id, check.id));

    const analysis = postingAnalysis(check, resume.profile, slug, now);
    const [stored] = await tx
      .select({ id: gapAnalyses.id })
      .from(gapAnalyses)
      .where(and(eq(gapAnalyses.profileId, resume.profileId), sql`${gapAnalyses.result}->'posting'->>'jobCheckId' = ${check.id}`))
      .orderBy(desc(gapAnalyses.createdAt))
      .limit(1);
    let id: string;
    if (stored) {
      await tx.update(gapAnalyses).set({ result: analysis, matcherVersion: MATCHER_VERSION }).where(eq(gapAnalyses.id, stored.id));
      id = stored.id;
    } else {
      const [row] = await tx
        .insert(gapAnalyses)
        .values({ profileId: resume.profileId, roleProfileId: null, result: analysis, matcherVersion: MATCHER_VERSION, aiCallId: null })
        .returning({ id: gapAnalyses.id });
      id = row.id;
    }
    // Picked now by the database clock, as every other change of destination.
    await tx.update(gapAnalyses).set({ result: pickedNow }).where(eq(gapAnalyses.id, id));
    return { ok: true, analysisId: id };
  });
  if (done === "busy") return { ok: false, error: "busy" };
  if (done.ok) logEvent("info", "posting_destination_set", { role: roleSlug ?? "closest" });
  return done;
}
