import { describe, expect, it } from "vitest";
import { roleProfiles } from "@/content";
import { destinationTitle } from "@/lib/gaps/destination-title";
import { picksSilently } from "@/lib/gaps/destination";
import { roleLevels } from "@/lib/levels/data";
import { gapAnalysis, type Profile, type RoleProfile } from "@/lib/schemas";
import { closestRole, closestRoleChoices, postingAnalysis, postingLabel } from "./posting-destination";
import { allowsPostingDestination, pasteJobHref } from "./posting-level";

// C26 part 5 (docs/plans/signup-levels-plan.md section 7). Every person, company and posting here is made up.
const role = (slug: string, title: string, required: string[]): RoleProfile =>
  ({ slug, title, skills: required.map((skillId) => ({ skillId, importance: "required", expectation: "x", postingShare: null })) }) as unknown as RoleProfile;

const roles = [role("head-a", "Head A", ["s1", "s2"]), role("head-b", "Head B", ["s1", "s2", "s3"]), role("lead-c", "Lead C", ["s1", "s2", "s3", "s4"]), role("chief-d", "Chief D", ["s1", "s2", "s3"])];
const levels = {
  "head-a": { level: "L6", alsoLevel: null },
  "head-b": { level: "L7", alsoLevel: null },
  "lead-c": { level: "L4", alsoLevel: null },
  "chief-d": { level: "L6", alsoLevel: "L7" },
} as unknown as typeof roleLevels;

describe("who may make a posting the destination", () => {
  it("allows L6 and up only, and sends lower levels to the check", () => {
    expect(["L1", "L5"].map(allowsPostingDestination)).toEqual([false, false]);
    expect(["L6", "L7", "L8"].map(allowsPostingDestination)).toEqual([true, true, true]);
    expect(allowsPostingDestination("nonsense")).toBe(false);
    expect(pasteJobHref("r1", "L6")).toBe("/resume/r1/job/destination");
    expect(pasteJobHref("r1", "L5")).toBe("/resume/r1/role/other");
  });
});

describe("closestRole", () => {
  it("picks the role near the level that shares the most required skills, never one far from the level", () => {
    // lead-c shares all four but is L4, so it is never offered to an L6 person.
    expect(closestRole(["s1", "s2", "s3", "s4"], "L6", roles, levels)?.slug).toBe("chief-d");
  });

  it("breaks a tie by the role's level nearer the person's, then by title", () => {
    // head-b (L7) and chief-d (L6, also L7) share three each; chief-d sits at the person's level.
    expect(closestRole(["s1", "s2", "s3"], "L6", roles, levels)?.slug).toBe("chief-d");
    // At L7 both sit at the level: by title.
    expect(closestRole(["s1", "s2", "s3"], "L7", roles, levels)?.slug).toBe("chief-d");
    expect(closestRole(["s1", "s2", "s3"], "L7", [roles[1], roles[3]].reverse(), levels)?.slug).toBe("chief-d");
  });

  it("gives null when no role near the level shares a skill", () => {
    expect(closestRole(["zz"], "L6", roles, levels)).toBeNull();
  });

  it("offers roles at the level and one step up as choices, by title", () => {
    expect(closestRoleChoices("L6", roles, levels).map((c) => c.slug)).toEqual(["chief-d", "head-a", "head-b"]);
    expect(closestRoleChoices("L8", roles, levels)).toEqual([]);
  });

  it("finds a real library role for a real L6 role's skills", () => {
    const l6 = roleProfiles.find((r) => roleLevels[r.slug]?.level === "L6");
    if (!l6) return;
    const required = l6.skills.filter((s) => s.importance === "required").map((s) => s.skillId);
    expect(closestRole(required, "L6", roleProfiles, roleLevels)).not.toBeNull();
  });
});

describe("postingAnalysis", () => {
  const anyRole = roleProfiles[0];
  const [a, b] = anyRole.skills.filter((s) => s.importance === "required").map((s) => s.skillId);
  const profile: Profile = { headline: null, totalYearsExperience: 12, roles: [], skills: [], education: [], certifications: [] };
  const check = { id: "00000000-0000-4000-8000-000000000001", company: "Example Bank", title: "Head of Security", requiredSkillIds: [a, b], niceSkillIds: [] };

  it("makes the posting's required skills the gaps, names the job, and keeps the closest role's slug", () => {
    const analysis = postingAnalysis(check, profile, "head-a", new Date("2026-12-08T00:00:00Z"));
    expect(gapAnalysis.safeParse(analysis).success).toBe(true);
    expect(analysis.roleSlug).toBe("head-a");
    expect(analysis.posting).toEqual({ jobCheckId: check.id, company: "Example Bank", title: "Head of Security" });
    expect(analysis.gaps.map((g) => g.skillId).sort()).toEqual([a, b].sort());
    expect(analysis.gaps[0].explanation).toMatch(/This job posting asks for/);
    expect(analysis.readiness.headline).toBe("You cover 0 of the 2 skills this job asks for.");
  });

  it("is named by the job on the Map, Today and Me; a library role by its title", () => {
    const analysis = postingAnalysis(check, profile, anyRole.slug);
    expect(destinationTitle(analysis)).toBe(postingLabel(check));
    expect(destinationTitle({ roleSlug: anyRole.slug })).toBe(anyRole.title);
  });
});

describe("picksSilently with a posting destination", () => {
  it("never replaces a posting destination silently, not even with its own closest role", () => {
    expect(picksSilently({ id: "a", roleSlug: "head-a", sample: false, posting: true }, "head-a")).toBe(false);
    expect(picksSilently({ id: "a", roleSlug: "head-a", sample: false }, "head-a")).toBe(true);
  });
});
