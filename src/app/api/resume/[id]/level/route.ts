import { readLevel, shownLevel } from "@/lib/levels/level";
import { saveLevelStep } from "@/lib/levels/store";
import { errorFields, logEvent } from "@/lib/log";
import { getResumeForOwner } from "@/lib/resume/store";
import { levelStepRequest } from "@/lib/schemas";
import { isSameOrigin, readOwner } from "@/lib/session";

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });
const NOT_FOUND = "We couldn't find this resume. It may have expired.";

/**
 * C26 "Not quite right?" on Where you stand: moves the shown level one step down or up, once per resume. The step is
 * logged with its direction and the two levels, never any resume text.
 */
export async function PUT(request: Request, { params }: RouteContext<"/api/resume/[id]/level">) {
  if (!isSameOrigin(request)) return fail(403, "Please save from the CareerMetro website.");
  let json: unknown = null;
  try {
    json = JSON.parse((await request.text()).slice(0, 1000));
  } catch {}
  const parsed = levelStepRequest.safeParse(json);
  if (!parsed.success) return fail(400, "Choose one step down or one step up.");

  const owner = await readOwner();
  if (!owner) return fail(404, NOT_FOUND);
  const { id } = await params;
  try {
    const resume = await getResumeForOwner(id, owner);
    if (!resume) return fail(404, NOT_FOUND);
    const result = await saveLevelStep(id, owner, parsed.data.step);
    if (!result.ok) {
      if (result.reason === "sample") return fail(403, "The sample resume can't be changed. Upload your own to set your level.");
      if (result.reason === "already") return fail(409, "Your level has already been moved once for this resume.");
      return fail(404, NOT_FOUND);
    }
    const worked = readLevel(resume.profile, new Date()).level;
    const shown = shownLevel(worked, result.step);
    logEvent("info", "level_stepped", { route: "/api/resume/[id]/level", direction: result.step === 1 ? "up" : "down", from: worked, to: shown });
    return Response.json({ ok: true, step: result.step, steppedAt: result.steppedAt.toISOString(), level: shown });
  } catch (error) {
    logEvent("error", "level_step_failed", { route: "/api/resume/[id]/level", ...errorFields(error) });
    return fail(500, "Something went wrong saving your level. Please try again.");
  }
}
