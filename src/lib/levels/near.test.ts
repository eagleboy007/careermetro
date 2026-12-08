import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { roleProfiles } from "@/content";
import { profile as profileSchema, type Profile } from "@/lib/schemas";
import { roleLevels } from "./data";
import { reasonFrom, rolesNearLevel } from "./near";

const now = new Date("2026-11-21T00:00:00Z");
const priya: Profile = profileSchema.parse(JSON.parse(readFileSync("fixtures/sample-resume/priya-sharma.parsed.json", "utf8")));

describe("reasonFrom", () => {
  it("names up to two shown skills, never a number", () => {
    expect(reasonFrom(["Linux", "Vulnerability scans", "SQL"])).toBe("Uses your Linux and Vulnerability scans");
    expect(reasonFrom(["SQL"])).toBe("Uses your SQL");
    expect(reasonFrom([])).toBe("Close to the work on your resume");
  });
});

describe("rolesNearLevel", () => {
  it("offers up to 3 roles at the level and 3 one step up, none twice, each at its level", () => {
    const { atLevel, oneUp } = rolesNearLevel(priya, "L3", roleProfiles, roleLevels, now);
    expect(atLevel.length).toBeGreaterThan(0);
    expect(atLevel.length).toBeLessThanOrEqual(3);
    expect(oneUp.length).toBeLessThanOrEqual(3);
    for (const r of atLevel) expect([roleLevels[r.slug].level, roleLevels[r.slug].alsoLevel]).toContain("L3");
    for (const r of oneUp) expect([roleLevels[r.slug].level, roleLevels[r.slug].alsoLevel]).toContain("L4");
    const slugs = [...atLevel, ...oneUp].map((r) => r.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    // Priya's resume is a data analyst's: Data Analyst (L2, also L3) is offered at L3.
    expect(atLevel.map((r) => r.slug)).toContain("data-analyst");
    for (const r of [...atLevel, ...oneUp]) expect(r.reason).not.toMatch(/\d+%/);
  });

  it("offers nothing one step up at L8", () => {
    expect(rolesNearLevel(priya, "L8", roleProfiles, roleLevels, now).oneUp).toEqual([]);
  });
});
