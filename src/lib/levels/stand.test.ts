import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { profile as profileSchema, type Profile } from "@/lib/schemas";
import { buildStandView, yearsText } from "./stand";

const now = new Date("2026-11-21T00:00:00Z");
const priya: Profile = profileSchema.parse(JSON.parse(readFileSync("fixtures/sample-resume/priya-sharma.parsed.json", "utf8")));
const none = { levelStep: null, levelSteppedAt: null, titleLabel: null };

describe("yearsText", () => {
  it("writes years and months in words", () => {
    expect(yearsText(2.75)).toBe("2 years 9 months");
    expect(yearsText(1)).toBe("1 year");
    expect(yearsText(0.5)).toBe("6 months");
    expect(yearsText(0)).toBe("Under a month");
  });
});

describe("buildStandView", () => {
  it("shows the worked-out level, its line, the facts and the strengths", () => {
    const view = buildStandView(priya, none, now);
    expect(view.level).toBe(view.worked);
    expect(view.meaning.length).toBeGreaterThan(0);
    expect(view.facts.map((f) => f.key)).toEqual(["work_so_far", "this_work", "people_led", "budget", "reports_to", "scope"]);
    expect(view.facts.find((f) => f.key === "scope")?.value).toBe("Wrote SQL queries for weekly sales reports across 40 stores");
    expect(view.strengths).toHaveLength(3);
    // Excel has two resume lines, so it comes first.
    expect(view.strengths[0].skill).toBe("Excel");
    expect(view.skills).toContain("SQL");
    expect(view.titleChips.length).toBeGreaterThan(0);
  });

  it("moves the shown level by the one step, never past L1 or L8", () => {
    const up = buildStandView(priya, { ...none, levelStep: 1, levelSteppedAt: now }, now);
    expect(Number(up.level.slice(1))).toBe(Number(up.worked.slice(1)) + 1);
    expect(up.steppedAt).toBe(now.toISOString());
    const fresher: Profile = { ...priya, totalYearsExperience: 0, roles: [], levelFacts: null };
    expect(buildStandView(fresher, { ...none, levelStep: -1, levelSteppedAt: now }, now).level).toBe("L1");
  });

  it("says Not in your resume for profiles read before the level facts", () => {
    const old: Profile = { ...priya, levelFacts: undefined };
    const view = buildStandView(old, none, now);
    for (const key of ["this_work", "people_led", "budget", "reports_to", "scope"]) {
      expect(view.facts.find((f) => f.key === key)?.value).toBe("Not in your resume");
    }
  });

  it("never reads a title: the title label and the role titles change nothing", () => {
    const a = buildStandView(priya, none, now);
    const b = buildStandView(
      { ...priya, headline: "Chief Executive Officer", roles: priya.roles.map((r) => ({ ...r, title: "Chief Executive Officer" })) },
      { ...none, titleLabel: "Chief Executive Officer" },
      now,
    );
    expect(b.level).toBe(a.level);
    expect(b.titleLabel).toBe("Chief Executive Officer");
  });
});
