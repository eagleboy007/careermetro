import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/db";
import { shareCards, users } from "@/db/schema";
import { SHARE_TOKEN } from "./card";

/**
 * Whether a share card page should exist (T185): a well-formed token with a row, for an account that is neither
 * suspended nor waiting to be deleted (the same rule as shareCardByToken). The proxy asks this before rendering, so a
 * stopped or unknown link answers a real 404 instead of a 200 with not-found words, and LinkedIn drops its preview.
 * Kept apart from card-store so the proxy loads only this small read.
 */
export async function shareCardExists(token: string, db: Pick<ReturnType<typeof getDb>, "select"> = getDb()): Promise<boolean> {
  if (!SHARE_TOKEN.test(token)) return false;
  const [row] = await db
    .select({ userId: shareCards.userId })
    .from(shareCards)
    .innerJoin(users, eq(users.id, shareCards.userId))
    .where(and(eq(shareCards.token, token), isNull(users.suspendedAt), isNull(users.deletionRequestedAt)))
    .limit(1);
  return !!row;
}
