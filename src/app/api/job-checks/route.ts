import { roleProfiles } from "@/content";
import { countRoleRequest } from "@/lib/jobs/role-requests";
import { JOB_CHECK_FAILURES as FAILURES, NOT_FOUND, TOO_LONG } from "@/lib/jobs/check-failures";
import { createJobCheck } from "@/lib/jobs/store";
import { jobCheckRequest, JOB_TEXT_MAX } from "@/lib/schemas";
import { clientHash, clientIp, isSameOrigin, readOwner } from "@/lib/session";
import { errorFields, logEvent } from "@/lib/log";

// Reading a posting takes one model call of roughly 5 to 30 seconds; parseJobPosting gives up after 100 seconds.
export const maxDuration = 120;

/** The largest body worth reading: the longest posting (up to 4 bytes a character), its labels and JSON quoting. */
const MAX_BODY_BYTES = JOB_TEXT_MAX * 4 + 4 * 1024;

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

/**
 * "Check against a job" (role-suggest-plan.md part B): reads the skills a pasted posting asks for and saves them for
 * this resume and target role. Body: { resumeId, roleSlug, company, title, text }. A null roleSlug saves a check that
 * stands in as the target for a role our library doesn't have, and counts its job title in role_requests (part 3).
 * The posting text is never stored, logged or sent back.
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
    // The schema's own plain words for the company, title and text; anything else gets one general line. Never the input.
    const issue = parsed.error.issues[0];
    const own = issue && ["company", "title", "text"].includes(String(issue.path[0])) && issue.code !== "invalid_type";
    return fail(400, own ? issue.message : "Add the company, the job title and the posting text.");
  }
  const { roleSlug } = parsed.data;
  if (roleSlug !== null && !roleProfiles.some((r) => r.slug === roleSlug)) return fail(404, "We couldn't find this role.");
  // Logged as the role's slug, or "stand-in" for a role we don't have: never the typed title.
  const role = roleSlug ?? "stand-in";

  const owner = await readOwner();
  if (!owner) return fail(404, NOT_FOUND);
  try {
    // The address only as a keyed hash, for the sample resume's per-address limit (T113).
    const result = await createJobCheck(parsed.data, owner, { clientHash: clientHash(clientIp(request)) });
    if (result.ok) {
      logEvent("info", "job_check_saved", { route: "/api/job-checks", role, reused: result.reused });
      // A role we don't have is counted once its posting is saved; countRoleRequest never throws.
      if (roleSlug === null && !result.reused) {
        const outcome = await countRoleRequest(parsed.data.title, owner);
        logEvent("info", "role_request", { route: "/api/job-checks", outcome });
      }
      return Response.json({ ok: true, id: result.id, reused: result.reused });
    }
    logEvent("warn", "job_check_refused", { route: "/api/job-checks", role, reason: result.reason });
    const [status, message] = FAILURES[result.reason];
    return fail(status, message);
  } catch (error) {
    // Database errors carry query parameters; errorFields keeps only the name and code, never the message.
    logEvent("error", "job_check_failed", { route: "/api/job-checks", ...errorFields(error) });
    return fail(500, "Something went wrong checking this job. Please try again.");
  }
}
