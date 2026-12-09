import "server-only";
import { cache } from "react";
import { randomBytes } from "node:crypto";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/db";
import { shareCards, users } from "@/db/schema";
import { publicDestinationTitle } from "@/lib/gaps/destination-title";
import { indiaToday, provedSkills } from "@/lib/goals/store";
import { shownLevelOf } from "@/lib/jobs/posting-store";
import { levelNames } from "@/lib/levels/stand";
import { profileCertifications } from "@/lib/me/certs";
import { certificateProofsFor } from "@/lib/me/store";
import { getResumeForOwner } from "@/lib/resume/store";
import { currentAnalysis } from "@/lib/today/state";
import { SHARE_TOKEN, shareCardFrom, type ShareCard } from "./card";

/*
 * Share cards (docs/plans/linkedin-share-plan.md part 2, approved by PM 2 for Milin 2026-12-09). One opt-in row per
 * person; the token is the only way to the public page. Stop sharing deletes the row, so a new share gets a new token.
 * Nothing here logs the token or anything on the card.
 */

type Db = ReturnType<typeof getDb>;

/** 32 random bytes as base64url: 43 characters, 256 bits. */
export const newShareToken = (): string => randomBytes(32).toString("base64url");

/** The person's card token, or null while they don't share one. */
export async function shareTokenFor(userId: string, db: Pick<Db, "select"> = getDb()): Promise<string | null> {
  const [row] = await db.select({ token: shareCards.token }).from(shareCards).where(eq(shareCards.userId, userId)).limit(1);
  return row?.token ?? null;
}

/** Makes the card public (after the person confirmed), or returns the one they already share. */
export async function startSharing(userId: string, db: Db = getDb()): Promise<string> {
  await db.insert(shareCards).values({ userId, token: newShareToken() }).onConflictDoNothing({ target: shareCards.userId });
  const token = await shareTokenFor(userId, db);
  if (!token) throw new Error("share card not saved");
  return token;
}

/** Stop sharing: the row goes, so the page answers not-found at once and the old link never works again. */
export async function stopSharing(userId: string, db: Db = getDb()): Promise<void> {
  await db.delete(shareCards).where(eq(shareCards.userId, userId));
}

/**
 * The public card behind a token, or null: an unknown or malformed token, a suspended account, or one waiting to be
 * deleted. Built through shareCardFrom only, so the page can't show more than the card's short list.
 */
export async function shareCardByToken(token: string, db: Db = getDb(), now = new Date()): Promise<ShareCard | null> {
  return readShareCard(token, db, now);
}

/** One read per token for a request: the page, its metadata and its image all ask for the same card. */
export const shareCardForPage = cache((token: string): Promise<ShareCard | null> => readShareCard(token, getDb(), new Date()));

async function readShareCard(token: string, db: Db, now: Date): Promise<ShareCard | null> {
  if (!SHARE_TOKEN.test(token)) return null;
  const [owner] = await db
    .select({ userId: users.id, name: users.name, firstName: users.firstName })
    .from(shareCards)
    .innerJoin(users, eq(users.id, shareCards.userId))
    .where(and(eq(shareCards.token, token), isNull(users.suspendedAt), isNull(users.deletionRequestedAt)))
    .limit(1);
  if (!owner) return null;
  const today = indiaToday(now);
  const [analysis, proved, certRows] = await Promise.all([currentAnalysis(owner.userId, db), provedSkills(owner.userId, db, today), certificateProofsFor(owner.userId, db)]);
  const resume = analysis ? await getResumeForOwner(analysis.resumeId, { userId: owner.userId }, db) : null;
  // The made-up sample resume is never the person's, so it gives no level or counts.
  const real = analysis && resume && !resume.sample ? { analysis, resume } : null;
  const levelId = real ? await shownLevelOf(real.resume, { userId: owner.userId }, db, now) : null;
  const verified = profileCertifications({ proofs: certRows.filter((p) => !p.pending), resume: [], today }).filter((c) => c.status === "verified" && c.expired === null).length;
  return shareCardFrom({
    name: owner.firstName?.trim() || owner.name,
    destination: real ? publicDestinationTitle(real.analysis.result) : null,
    level: levelId ? { id: levelId, name: levelNames()[levelId].name } : null,
    metSkillIds: real ? real.analysis.result.metSkillIds : null,
    gapSkillIds: real ? real.analysis.result.gaps.map((g) => g.skillId) : null,
    provedSkillIds: proved,
    verifiedCertificates: verified,
  });
}
