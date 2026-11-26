import { suggestRoles } from "@/lib/gaps/suggest";
import type { LevelId, Profile, RoleProfile } from "@/lib/schemas";
import type { RoleLevelsFile } from "@/lib/schemas/levels";
import { levelAbove } from "./level";

/** A role offered on Where next, with its level tag and one line on why, built from the skills the resume shows. */
export type NearRole = { slug: string; title: string; level: LevelId; reason: string };

/** "Uses your Linux and vulnerability scans", from up to two shown skills. */
export function reasonFrom(shown: string[]): string {
  const [a, b] = shown;
  if (!a) return "Close to the work on your resume";
  return b ? `Uses your ${a} and ${b}` : `Uses your ${a}`;
}

/**
 * C26 Where next, "Roles near your level" (docs/plans/signup-levels-plan.md section 5): 3 roles at the level and 3 one step
 * up, a role counting at its level or its `alsoLevel`, each list ranked by the same matcher as the role step
 * (`suggestRoles`), so a role is only offered when the resume already shows part of it. At L8 only roles at the level.
 * No percentages.
 */
export function rolesNearLevel(
  profile: Profile,
  level: LevelId,
  roles: RoleProfile[],
  roleLevels: RoleLevelsFile["roles"],
  now = new Date(),
): { atLevel: NearRole[]; oneUp: NearRole[] } {
  const at = (target: LevelId) => roles.filter((r) => roleLevels[r.slug]?.level === target || roleLevels[r.slug]?.alsoLevel === target);
  const pick = (target: LevelId, skip: Set<string>): NearRole[] =>
    suggestRoles(
      profile,
      at(target).filter((r) => !skip.has(r.slug)),
      now,
      3,
    ).map((s) => ({ slug: s.slug, title: s.title, level: target, reason: reasonFrom(s.shown) }));
  const atLevel = pick(level, new Set());
  const up = levelAbove(level);
  const oneUp = up ? pick(up, new Set(atLevel.map((r) => r.slug))) : [];
  return { atLevel, oneUp };
}
