import { JOB_CHECK_LIMITS, type CreateJobCheckResult } from "@/lib/jobs/store";
import { JOB_TEXT_MAX } from "@/lib/schemas";

/* The words and status codes a refused job check gets, shared by /api/job-checks and /api/job-checks/destination. */

export const TOO_LONG = `This posting is too long. Paste up to ${JOB_TEXT_MAX.toLocaleString("en-IN")} characters.`;
export const NOT_FOUND = "We couldn't find this resume. It may have expired.";

export const JOB_CHECK_FAILURES: Record<Exclude<CreateJobCheckResult, { ok: true }>["reason"], [number, string]> = {
  not_found: [404, NOT_FOUND],
  not_confirmed: [409, "First check your resume and press Looks right."],
  limit: [429, `You've checked ${JOB_CHECK_LIMITS.perOwnerPerDay} jobs today, the most for one day. Nothing was saved. Please try again tomorrow.`],
  sample_limit: [429, "You've checked a lot of jobs against the sample resume today. Nothing was saved. Please try again tomorrow, or upload your own resume."],
  budget: [503, "We've reached today's capacity for job checks. Nothing was saved. Please try again tomorrow."],
  busy: [503, "Another check is still running. Please try again in a minute."],
  unavailable: [503, "We couldn't read the posting just now. Nothing was saved. Please try again in a few minutes."],
  refused: [422, "We couldn't read this posting. Check that you pasted a job posting, then try again."],
  malformed: [503, "We couldn't read the posting just now. Nothing was saved. Please try again."],
  no_skills: [422, "We couldn't find any skills in this posting. Paste the part that lists what the job asks for."],
};

