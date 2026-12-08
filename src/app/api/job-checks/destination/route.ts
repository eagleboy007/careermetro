import { JOB_CHECK_FAILURES, NOT_FOUND, TOO_LONG } from "@/lib/jobs/check-failures";
import { allowsPostingDestination } from "@/lib/jobs/posting-destination";
import { settleClosestRole, shownLevelOf } from "@/lib/jobs/posting-store";
import { checkPosting } from "@/lib/jobs/store";
import { errorFields, logEvent } from "@/lib/log";
import { getResumeForOwner } from "@/lib/resume/store";
import { jobCheckRequest, JOB_TEXT_MAX } from "@/lib/schemas";
import { isSameOrigin, readOwner } from "@/lib/session";

// Reading a posting takes one model call of roughly 5 to 30 seconds; parseJobPosting gives up after 100 seconds.
export const maxDuration = 120;

const MAX_BODY_BYTES = JOB_TEXT_MAX * 4 + 4 * 1024;
const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

/**
 * C26 part 5 (docs/plans/signup-levels-plan.md section 7): reads a pasted posting that may become the person's
 * destination, from L6 up, on their own confirmed resume (never the sample, never anonymous). The same reading, limits
 * and budget as "Check against a job"; the check is saved with its closest role, and no job title is counted as a
 * missing role. Body: { resumeId, roleSlug: null, company, title, text }. The posting text is never stored, logged or
 * sent back.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "Please check a job from the CareerMetro website.");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return fail(413, TOO_LONG);
  const body = await request.text().catch(() => "");
  if (body.length > MAX_BODY_BYTES) return fail(413, TOO_LONG);
  let json: unknown = null;
  try {
    json = JSON.parse(body);
  } catch {}
  const parsed = jobCheckRequest.safeParse(json);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const own = issue && ["company", "title", "text"].includes(String(issue.path[0])) && issue.code !== "invalid_type";
    return fail(400, own ? issue.message : "Add the company, the job title and the posting text.");
  }
  const owner = await readOwner();
  if (!owner?.userId) return fail(404, NOT_FOUND);
  try {
    // Before any model call: only the person's own confirmed resume, at L6 and up.
    const resume = await getResumeForOwner(parsed.data.resumeId, owner);
    if (!resume || resume.sample) return fail(404, NOT_FOUND);
    if (!resume.confirmed) return fail(409, JOB_CHECK_FAILURES.not_confirmed[1]);
    if (!allowsPostingDestination(await shownLevelOf(resume, owner))) {
      return fail(403, "A job posting becomes your destination from L6 up. Check it against a role instead.");
    }
    const result = await checkPosting({ ...parsed.data, roleSlug: null }, owner);
    if (!result.ok) {
      logEvent("warn", "job_check_refused", { route: "/api/job-checks/destination", reason: result.reason });
      const [status, message] = JOB_CHECK_FAILURES[result.reason];
      return fail(status, message);
    }
    const role = await settleClosestRole(result.id, owner);
    logEvent("info", "job_check_saved", { route: "/api/job-checks/destination", role: role ?? "none", reused: result.reused });
    return Response.json({ ok: true, id: result.id, reused: result.reused });
  } catch (error) {
    logEvent("error", "job_check_failed", { route: "/api/job-checks/destination", ...errorFields(error) });
    return fail(500, "Something went wrong checking this job. Please try again.");
  }
}
