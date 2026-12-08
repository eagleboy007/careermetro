import { matchProfile, metSkillIds, OUTDATED_AFTER_YEARS, type MatchedSkill } from "@/lib/gaps/match";
import { levelAbove } from "@/lib/levels/level";
import { gapAnalysis, LEVELS, MAX_GAPS, type GapAnalysis, type LevelId, type Profile, type RoleProfile } from "@/lib/schemas";
import type { RoleLevelsFile } from "@/lib/schemas/levels";
import { postingRole, type StoredJobCheck } from "./groups";

export { allowsPostingDestination, POSTING_DESTINATION_FROM } from "./posting-level";

/*
 * C26 part 5 (docs/plans/signup-levels-plan.md section 7; Project manager 2 approved 2026-12-08): a pasted job posting
 * as the main destination, from L6 up only. Plain code, no database and no model: the posting's skills are matched by
 * the same deterministic matcher as a library role, and the words are fixed sentences.
 */

const levelIndex = (l: LevelId | undefined) => (l ? LEVELS.indexOf(l) : -1);

/**
 * The library role a posting's line runs along for the role-keyed screens: among roles at the person's level or one step
 * up (a role's level or `alsoLevel`), the one whose required skills share the most with the posting's required skills.
 * Ties go to the role whose level is nearer the person's, then to its title. Null when no such role shares a skill.
 */
export function closestRole(
  requiredSkillIds: readonly string[],
  level: LevelId,
  roles: readonly RoleProfile[],
  roleLevels: RoleLevelsFile["roles"],
): RoleProfile | null {
  const wanted = new Set(requiredSkillIds);
  const up = levelAbove(level);
  const near = new Set<LevelId>(up ? [level, up] : [level]);
  const distance = (slug: string) => {
    const tag = roleLevels[slug];
    const own = [tag?.level, tag?.alsoLevel].filter((l): l is LevelId => !!l && near.has(l));
    return Math.min(...own.map((l) => Math.abs(levelIndex(l) - levelIndex(level))));
  };
  let best: { role: RoleProfile; shared: number; distance: number } | null = null;
  for (const role of roles) {
    const tag = roleLevels[role.slug];
    if (!tag || !(near.has(tag.level) || (tag.alsoLevel && near.has(tag.alsoLevel)))) continue;
    const shared = role.skills.filter((s) => s.importance === "required" && wanted.has(s.skillId)).length;
    if (shared === 0) continue;
    const d = distance(role.slug);
    if (
      !best ||
      shared > best.shared ||
      (shared === best.shared && d < best.distance) ||
      (shared === best.shared && d === best.distance && role.title.localeCompare(best.role.title, "en") < 0)
    )
      best = { role, shared, distance: d };
  }
  return best?.role ?? null;
}

/** The roles the person may pick as the closest role instead: at their level or one step up, by title. */
export function closestRoleChoices(level: LevelId, roles: readonly RoleProfile[], roleLevels: RoleLevelsFile["roles"]): { slug: string; title: string }[] {
  const up = levelAbove(level);
  const near = new Set<LevelId>(up ? [level, up] : [level]);
  return roles
    .filter((r) => {
      const tag = roleLevels[r.slug];
      return Boolean(tag && (near.has(tag.level) || (tag.alsoLevel && near.has(tag.alsoLevel))));
    })
    .map((r) => ({ slug: r.slug, title: r.title }))
    .sort((a, b) => a.title.localeCompare(b.title, "en"));
}

const YEARS: Record<number, string> = { 3: "three", 4: "four", 5: "five" };

function explanation(g: MatchedSkill): string {
  const asks = `This job posting asks for ${g.skillName}.`;
  return g.status === "outdated"
    ? `The latest use of ${g.skillName} on your resume is more than ${YEARS[OUTDATED_AFTER_YEARS] ?? OUTDATED_AFTER_YEARS} years old. ${asks}`
    : asks;
}

/** "Head of Security · Example Bank": how a posting destination is named on the Map, Today, Me and the path. */
export const postingLabel = (p: { company: string; title: string }) => `${p.title} · ${p.company}`;

/**
 * The destination analysis for a posting: its required skills the resume doesn't show are the gaps (and so the goals),
 * its nice-to-haves the bonus list, with `roleSlug` the closest role and `posting` naming the job. Fixed sentences only.
 */
export function postingAnalysis(
  check: Pick<StoredJobCheck, "id" | "company" | "title" | "requiredSkillIds" | "niceSkillIds">,
  profile: Profile,
  roleSlug: string,
  now = new Date(),
): GapAnalysis {
  const match = matchProfile(profile, postingRole(check, now), now);
  const gaps = match.gaps.slice(0, MAX_GAPS);
  const { requiredMet, requiredTotal, estimatedHours } = match.readiness;
  return gapAnalysis.parse({
    roleSlug,
    gaps: gaps.map((g) => ({
      skillId: g.skillId,
      skillName: g.skillName,
      status: g.status,
      resumeQuote: g.resumeQuote,
      requirement: g.requirement,
      explanation: explanation(g),
    })),
    metSkillIds: metSkillIds(match),
    niceToHave: match.niceToHave.map(({ skillId, skillName, status }) => ({ skillId, skillName, status })),
    readiness: {
      headline: `You cover ${requiredMet} of the ${requiredTotal} ${requiredTotal === 1 ? "skill" : "skills"} this job asks for.`,
      explanation:
        gaps.length === 0
          ? "Your resume shows every skill this posting asks for."
          : `As a rough estimate, about ${estimatedHours} hours of focused work closes the remaining gaps.`,
      estimatedHours,
    },
    posting: { jobCheckId: check.id, company: check.company, title: check.title },
  });
}
