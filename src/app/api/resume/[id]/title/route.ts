import { saveTitleLabel } from "@/lib/levels/store";
import { errorFields, logEvent } from "@/lib/log";
import { titleLabelRequest } from "@/lib/schemas";
import { isSameOrigin, readOwner } from "@/lib/session";

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });
const NOT_FOUND = "We couldn't find this resume. It may have expired.";

/** C26: saves the title picked or typed on Where you stand. A label only: it never changes the level or the matches. */
export async function PUT(request: Request, { params }: RouteContext<"/api/resume/[id]/title">) {
  if (!isSameOrigin(request)) return fail(403, "Please save from the CareerMetro website.");
  let json: unknown = null;
  try {
    json = JSON.parse((await request.text()).slice(0, 2000));
  } catch {}
  const parsed = titleLabelRequest.safeParse(json);
  if (!parsed.success) return fail(400, "Keep the title to 80 characters.");

  const owner = await readOwner();
  if (!owner) return fail(404, NOT_FOUND);
  const { id } = await params;
  try {
    const result = await saveTitleLabel(id, owner, parsed.data.title);
    if (result.ok) return Response.json({ ok: true, title: result.title });
    if (result.reason === "sample") return fail(403, "The sample resume can't be changed. Upload your own to add your title.");
    return fail(404, NOT_FOUND);
  } catch (error) {
    // The title is the person's text: errorFields keeps only the error's name and code.
    logEvent("error", "title_label_failed", { route: "/api/resume/[id]/title", ...errorFields(error) });
    return fail(500, "Something went wrong saving your title. Please try again.");
  }
}
