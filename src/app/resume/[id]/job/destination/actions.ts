"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { currentAccount } from "@/lib/auth/server";
import { makePostingDestination, POSTING_DESTINATION_MESSAGES } from "@/lib/jobs/posting-store";

/**
 * "Make this my destination" for a pasted job (C26 part 5). Opens the Map once the line is drawn; otherwise returns the
 * words to show. Nothing about the posting is logged here.
 */
export async function choosePostingDestination(checkId: string, roleSlug: string | null): Promise<{ error: string }> {
  const slug = roleSlug === null ? null : z.string().regex(/^[a-z0-9-]{1,80}$/).safeParse(roleSlug);
  if (!z.uuid().safeParse(checkId).success || (slug && !slug.success)) return { error: POSTING_DESTINATION_MESSAGES.invalid };
  const account = await currentAccount();
  if (!account) return { error: "Please sign in again." };
  const done = await makePostingDestination(account.id, checkId, roleSlug);
  if (!done.ok) return { error: POSTING_DESTINATION_MESSAGES[done.error] };
  redirect("/map");
}
