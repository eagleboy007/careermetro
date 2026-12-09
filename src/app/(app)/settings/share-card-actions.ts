"use server";

import { refresh } from "next/cache";
import { currentAccount } from "@/lib/auth/server";
import { errorFields, logEvent } from "@/lib/log";
import { startSharing, stopSharing } from "@/lib/share/card-store";

/*
 * The share card for "Post on LinkedIn" (docs/plans/linkedin-share-plan.md part 2), from Me and Settings > Privacy.
 * Signed in only, and only the person's own row. Logs carry the event name only, never the token.
 */

const SIGN_IN = "Please sign in again.";
const FAILED = "That didn't work. Please try again.";

export async function startShareCard(): Promise<{ ok: true; token: string } | { ok: false; message: string }> {
  const account = await currentAccount();
  if (!account) return { ok: false, message: SIGN_IN };
  try {
    const token = await startSharing(account.id);
    logEvent("info", "share_card_on");
    refresh();
    return { ok: true, token };
  } catch (error) {
    logEvent("error", "share_card_failed", errorFields(error));
    return { ok: false, message: FAILED };
  }
}

export async function stopShareCard(): Promise<string | null> {
  const account = await currentAccount();
  if (!account) return SIGN_IN;
  try {
    await stopSharing(account.id);
    logEvent("info", "share_card_off");
  } catch (error) {
    logEvent("error", "share_card_failed", errorFields(error));
    return FAILED;
  }
  refresh();
  return null;
}
