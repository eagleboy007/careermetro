import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/db";
import { resumes } from "@/db/schema";
import { ownsResume, type Owner } from "@/lib/owner";
import { isSampleResume } from "@/lib/resume/sample-mime";
import type { LevelStep } from "@/lib/schemas";

type Db = ReturnType<typeof getDb>;

/** What Where you stand keeps on the resume row (C26, docs/plans/signup-levels-plan.md section 3). */
export type StandState = {
  levelStep: LevelStep | null;
  levelSteppedAt: Date | null;
  titleLabel: string | null;
  sample: boolean;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const asStep = (n: number | null): LevelStep | null => (n === -1 || n === 1 ? n : null);

/** The level step and title label of a resume, only for its owner; anyone else gets null. */
export async function getStandState(resumeId: string, owner: Owner, db: Pick<Db, "select"> = getDb()): Promise<StandState | null> {
  if (!UUID.test(resumeId)) return null;
  const [row] = await db
    .select({ levelStep: resumes.levelStep, levelSteppedAt: resumes.levelSteppedAt, titleLabel: resumes.titleLabel, mimeType: resumes.mimeType })
    .from(resumes)
    .where(and(eq(resumes.id, resumeId), ownsResume(owner)))
    .limit(1);
  if (!row) return null;
  return { levelStep: asStep(row.levelStep), levelSteppedAt: row.levelSteppedAt, titleLabel: row.titleLabel, sample: isSampleResume(row.mimeType) };
}

export type StepResult = { ok: true; step: LevelStep; steppedAt: Date } | { ok: false; reason: "not_found" | "sample" | "already" };

/**
 * "Not quite right?": saves one step down or up, once per resume. A second change is refused, also when two tabs press
 * at once (the update only matches a row with no step yet). The sample resume saves nothing, like its other writes.
 */
export async function saveLevelStep(resumeId: string, owner: Owner, step: LevelStep, now = new Date(), db: Pick<Db, "select" | "update"> = getDb()): Promise<StepResult> {
  const state = await getStandState(resumeId, owner, db);
  if (!state) return { ok: false, reason: "not_found" };
  if (state.sample) return { ok: false, reason: "sample" };
  if (state.levelStep !== null) return { ok: false, reason: "already" };
  const saved = await db
    .update(resumes)
    .set({ levelStep: step, levelSteppedAt: now })
    .where(and(eq(resumes.id, resumeId), ownsResume(owner), isNull(resumes.levelStep)))
    .returning({ id: resumes.id });
  return saved.length ? { ok: true, step, steppedAt: now } : { ok: false, reason: "already" };
}

export type TitleResult = { ok: true; title: string | null } | { ok: false; reason: "not_found" | "sample" };

/** Saves the title label (an empty one clears it). A label only: nothing else reads it to decide anything. */
export async function saveTitleLabel(resumeId: string, owner: Owner, title: string, db: Pick<Db, "select" | "update"> = getDb()): Promise<TitleResult> {
  const state = await getStandState(resumeId, owner, db);
  if (!state) return { ok: false, reason: "not_found" };
  if (state.sample) return { ok: false, reason: "sample" };
  const label = title || null;
  await db
    .update(resumes)
    .set({ titleLabel: label })
    .where(and(eq(resumes.id, resumeId), ownsResume(owner)));
  return { ok: true, title: label };
}
