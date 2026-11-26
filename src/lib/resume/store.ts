import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { profiles, resumes } from "@/db/schema";
import { ownsResume, type Owner } from "@/lib/owner";
import { storedProfile, type Profile } from "@/lib/schemas";
import { isSampleResume } from "./sample-mime";

type Db = ReturnType<typeof getDb>;

export type ResumeForReview = {
  resumeId: string;
  profileId: string;
  version: number;
  confirmed: boolean;
  profile: Profile;
  /** The sample resume ("Try a sample resume"), labelled "Sample" wherever the resume is shown. */
  sample: boolean;
};

/**
 * The latest profile of a resume, only if it belongs to this owner (see `ownsResume`). Anyone else gets null, as if
 * it didn't exist.
 */
export async function getResumeForOwner(resumeId: string, owner: Owner, db: Pick<Db, "select"> = getDb()): Promise<ResumeForReview | null> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(resumeId)) return null;
  const [row] = await db
    .select({ profileId: profiles.id, version: profiles.version, confirmed: profiles.confirmedByUser, data: profiles.data, mimeType: resumes.mimeType })
    .from(profiles)
    .innerJoin(resumes, eq(resumes.id, profiles.resumeId))
    .where(and(eq(resumes.id, resumeId), ownsResume(owner)))
    .orderBy(desc(profiles.version))
    .limit(1);
  return row
    ? { resumeId, profileId: row.profileId, version: row.version, confirmed: row.confirmed, profile: storedProfile(row.data), sample: isSampleResume(row.mimeType) }
    : null;
}

/** A resume keeps at most this many profile versions; each save adds one. */
export const MAX_PROFILE_VERSIONS = 20;

export type ConfirmResult = { ok: true; version: number } | { ok: false; reason: "not_found" | "conflict" | "too_many" };

/**
 * FR-6: saves the user's corrected profile as a new confirmed version.
 * Evidence quotes and highlights are kept only if the parsed profile already had them: the user can remove
 * them but not add new ones, so every quote still comes from the resume (AI-5). Level facts (C26) always come from
 * the version before, whatever the page sends.
 */
export async function confirmProfile(
  resumeId: string,
  owner: Owner,
  profile: Profile,
  db: Db = getDb(),
  /** The version the change was made on; a newer one saved since (another tab) is a conflict, not overwritten. */
  expectedVersion?: number,
): Promise<ConfirmResult> {
  const current = await getResumeForOwner(resumeId, owner, db);
  if (!current) return { ok: false, reason: "not_found" };
  if (expectedVersion !== undefined && current.version !== expectedVersion) return { ok: false, reason: "conflict" };
  if (current.version >= MAX_PROFILE_VERSIONS) return { ok: false, reason: "too_many" };

  const known = new Set([...current.profile.roles.flatMap((r) => r.highlights), ...current.profile.skills.flatMap((s) => s.evidence)]);
  const data: Profile = {
    ...profile,
    roles: profile.roles.map((r) => ({ ...r, highlights: r.highlights.filter((h) => known.has(h)) })),
    skills: profile.skills.map((s) => ({ ...s, evidence: s.evidence.filter((q) => known.has(q)) })),
  };
  // C26 level facts aren't edited here: the saved version carries the parsed ones, never facts sent from the page.
  delete data.levelFacts;
  if (current.profile.levelFacts !== undefined) data.levelFacts = current.profile.levelFacts;
  const version = current.version + 1;
  try {
    await db.insert(profiles).values({ resumeId, version, data, confirmedByUser: true });
  } catch (error) {
    // 23505: another save took this version number first, for example from a second tab.
    const code = error instanceof Error ? (error.cause as { code?: string } | undefined)?.code : undefined;
    if (code === "23505") return { ok: false, reason: "conflict" };
    throw error;
  }
  return { ok: true, version };
}

/**
 * C26 Where next: confirms the latest profile as it was read, as "Looks right" does (FR-6), before the person picks a
 * role, pastes a posting or decides later. A profile that is already confirmed is left as it is, so no version is added.
 */
export async function confirmAsRead(resumeId: string, owner: Owner, db: Db = getDb()): Promise<ConfirmResult> {
  const current = await getResumeForOwner(resumeId, owner, db);
  if (!current) return { ok: false, reason: "not_found" };
  if (current.confirmed) return { ok: true, version: current.version };
  return confirmProfile(resumeId, owner, current.profile, db, current.version);
}
