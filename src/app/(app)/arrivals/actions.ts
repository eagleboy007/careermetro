"use server";

import { refresh } from "next/cache";
import { currentAccount } from "@/lib/auth/server";
import { APPLICATION_ERROR_TEXT, applyPreview, applyToJob, withdrawApplication, type ApplicationResult } from "@/lib/corporate/applications-store";
import { INTERVIEW_ERROR_TEXT, respondToInterview, stopSharingPhone, type InterviewResult } from "@/lib/corporate/interviews-store";
import type { ApplyPreviewAction, ArrivalsActions, CanJoin } from "@/lib/corporate/types";
import { expressApplyOn, launchScope } from "@/lib/launch-scope";

/*
 * The candidate's side of applications (dev/corporate-plan.md build step 4): apply from Departures with the consent
 * tick, and withdraw from Arrivals. The store validates with Zod and checks the job is open at a verified company.
 * Nothing here logs input.
 */

const SIGN_IN = "Please sign in again.";
/** The launch scope hides Express apply (LEAN_LAUNCH, src/lib/launch-scope.ts); a stale page can still call these. */
const NOT_OPEN = "Applying through CareerMetro isn't open yet.";
const words = (r: ApplicationResult): string | null => (r.ok ? null : (r.message ?? APPLICATION_ERROR_TEXT[r.error]));

/** Express apply's preview: what the company would receive for this job. Reads only; nothing is shared. */
export const previewAction: ApplyPreviewAction = async (jobId) => {
  if (!expressApplyOn(launchScope())) return { ok: false, error: NOT_OPEN };
  const account = await currentAccount();
  if (!account) return { ok: false, error: SIGN_IN };
  const r = await applyPreview(account.id, { jobId });
  return r.ok ? { ok: true, packet: r.packet } : { ok: false, error: words(r)! };
};

/** Send the application from the preview (Express apply), with its note. Departures reloads to show it as applied. */
export async function applyAction(jobId: string, canJoin: CanJoin, consent: boolean, note: string): Promise<string | null> {
  if (!expressApplyOn(launchScope())) return NOT_OPEN;
  const account = await currentAccount();
  if (!account) return SIGN_IN;
  const message = words(await applyToJob(account.id, { jobId, canJoin, consent, note }));
  if (!message) refresh();
  return message;
}

/** Withdraw an application from Arrivals. */
export async function withdrawAction(applicationId: string): Promise<string | null> {
  const account = await currentAccount();
  if (!account) return SIGN_IN;
  const message = words(await withdrawApplication(account.id, { applicationId }));
  if (!message) refresh();
  return message;
}

const interviewWords = (r: InterviewResult): string | null => (r.ok ? null : (r.message ?? INTERVIEW_ERROR_TEXT[r.error]));

/**
 * Accept or decline an interview (build step 6). The phone goes to the store only when the person ticked "Share my
 * phone" while accepting; it is never logged.
 */
export const respondAction: ArrivalsActions["respond"] = async ({ interviewId, answer, sharePhone, phone }) => {
  const account = await currentAccount();
  if (!account) return SIGN_IN;
  const input = answer === "decline" ? { interviewId, answer } : sharePhone ? { interviewId, answer, sharePhone: true, phone } : { interviewId, answer, sharePhone: false };
  const message = interviewWords(await respondToInterview(account.id, input));
  if (!message) refresh();
  return message;
};

/** Stop sharing the phone with the company: the number is erased. */
export const stopSharingAction: ArrivalsActions["stopSharing"] = async (applicationId) => {
  const account = await currentAccount();
  if (!account) return SIGN_IN;
  const message = interviewWords(await stopSharingPhone(account.id, { applicationId }));
  if (!message) refresh();
  return message;
};
