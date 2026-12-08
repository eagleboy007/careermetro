import { errorFields, logEvent } from "@/lib/log";
import { confirmAsRead } from "@/lib/resume/store";
import { isSameOrigin, readOwner } from "@/lib/session";

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });
const NOT_FOUND = "We couldn't find this resume. It may have expired.";

/** C26 Where next: confirms the profile as it was read (as "Looks right" does) before the next step. */
export async function POST(request: Request, { params }: RouteContext<"/api/resume/[id]/confirm">) {
  if (!isSameOrigin(request)) return fail(403, "Please save from the CareerMetro website.");
  const owner = await readOwner();
  if (!owner) return fail(404, NOT_FOUND);
  const { id } = await params;
  try {
    const result = await confirmAsRead(id, owner);
    if (result.ok) return Response.json({ ok: true, version: result.version });
    if (result.reason === "conflict") return fail(409, "This profile was saved from another tab. Reload the page to see the latest.");
    if (result.reason === "too_many") return fail(429, "This resume has been saved many times. Upload it again to start fresh.");
    return fail(404, NOT_FOUND);
  } catch (error) {
    logEvent("error", "profile_confirm_failed", { route: "/api/resume/[id]/confirm", ...errorFields(error) });
    return fail(500, "Something went wrong. Please try again.");
  }
}
