import { roleProfiles } from "@/content";
import { postingLabel } from "@/lib/jobs/posting-destination";
import type { GapAnalysis } from "@/lib/schemas";

/**
 * How a destination is named on Today, the Map, Me and the path: the pasted job ("Head of Security · Example Bank") when
 * the destination is a posting (C26 part 5), otherwise the library role's title, or its slug when the role is gone.
 */
export function destinationTitle(result: Pick<GapAnalysis, "roleSlug" | "posting">): string {
  if (result.posting) return postingLabel(result.posting);
  return roleProfiles.find((r) => r.slug === result.roleSlug)?.title ?? result.roleSlug;
}
