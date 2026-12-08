import { describe, expect, it } from "vitest";
import { builderAnswers, builderMissing, BUILDER_ROWS_MAX, BUILDER_TEXT_MAX, BUILDER_TOOLS_MAX, type Profile } from "@/lib/schemas";
import { answersFromProfile } from "./from-profile";
import { buildProfile, ownAnswerLines } from "./profile";

// Edit my resume (docs/plans/edit-resume-plan.md, section 3). Every person and line here is made up.
const base: Profile = {
  headline: null,
  totalYearsExperience: 3,
  roles: [
    { title: "Security Analyst", employer: "Example Bank", start: "2023-04", end: null, highlights: ["Triaged about 40 SIEM alerts a day in Splunk.", "Wrote 12 detection rules."] },
    { title: "IT Support (Internship)", employer: "Example Infotech", start: "2022", end: "2022-12", highlights: ["Reset passwords in Active Directory."] },
    { title: "Home lab", employer: "Project", start: null, end: null, highlights: ["Set up Wazuh on 3 machines."] },
  ],
  skills: [
    { name: "Splunk", lastUsed: null, evidence: ["Triaged about 40 SIEM alerts a day in Splunk."] },
    { name: "Python", lastUsed: null, evidence: [] },
    { name: "CompTIA Security+", lastUsed: null, evidence: [] },
    { name: "splunk", lastUsed: null, evidence: [] },
  ],
  education: [{ qualification: "B.Sc. Computer Science", institution: "Example College, Pune", year: "2019 - 2022" }],
  certifications: [{ name: "CompTIA Security+", earned: "2023-08", expires: null }],
};

describe("answersFromProfile", () => {
  it("maps jobs, internships, projects, education, tools and certificates, and passes the builder schema", () => {
    const { answers, counts } = answersFromProfile(base, { roleSlug: "cyber-security-analyst" });
    expect(builderAnswers.safeParse(answers).success).toBe(true);
    expect(counts).toEqual({ jobs: 2, projects: 1, education: 1, tools: 2, certificates: 1 });
    expect(answers.role).toEqual({ roleSlug: "cyber-security-analyst", stage: "working", city: "" });
    expect(answers.worked).toBe(true);
    expect(answers.jobs[0]).toMatchObject({ kind: "job", company: "Example Bank", title: "Security Analyst", from: "2023-04", to: "now" });
    expect(answers.jobs[0].did).toBe("Triaged about 40 SIEM alerts a day in Splunk.\nWrote 12 detection rules.");
    expect(answers.jobs[1]).toMatchObject({ kind: "internship", company: "Example Infotech", title: "IT Support", to: "2022-12" });
    expect(answers.projects).toEqual([{ id: "p1", name: "Home lab", did: "Set up Wazuh on 3 machines.", link: "" }]);
    expect(answers.education[0]).toMatchObject({ degree: "B.Sc. Computer Science", college: "Example College, Pune", start: "", end: "2022" });
    expect(answers.certificates[0]).toMatchObject({ name: "CompTIA Security+", earned: "2023-08", issuer: "", badge: "" });
    expect(answers.noCertificates).toBe(false);
  });

  it("keeps certificate names out of the tools and drops repeated skills", () => {
    expect(answersFromProfile(base).answers.tools).toEqual(["Splunk", "Python"]);
  });

  it("never guesses a month: a year-only start is left empty, and the builder still asks for it", () => {
    const { answers } = answersFromProfile(base);
    expect(answers.jobs[1].from).toBe("");
    expect(builderMissing(answers).jobs).toMatch(/months/);
  });

  it("leaves a year-only end, links, email, city and the role empty", () => {
    const p: Profile = { ...base, roles: [{ title: "Analyst", employer: "Example Co", start: "2020-01", end: "2021", highlights: [] }] };
    const { answers } = answersFromProfile(p);
    expect(answers.jobs[0].to).toBe("");
    expect(answers.links).toEqual({ github: "", portfolio: "", linkedin: "", email: "" });
    expect(answers.role).toEqual({ roleSlug: null, stage: null, city: "" });
  });

  it("leaves `worked` for the person when the profile has no job", () => {
    const p: Profile = { ...base, roles: [base.roles[2]] };
    const { answers } = answersFromProfile(p);
    expect(answers.worked).toBeNull();
    expect(answers.jobs).toEqual([]);
    expect(answers.role.stage).toBeNull();
  });

  it("caps rows, tools and the length of an answer at the builder's limits", () => {
    const long = "x".repeat(250);
    const p: Profile = {
      ...base,
      roles: Array.from({ length: BUILDER_ROWS_MAX + 3 }, (_, i) => ({ title: `Role ${i}`, employer: `Co ${i}`, start: null, end: null, highlights: [long, long, long, long] })),
      skills: Array.from({ length: BUILDER_TOOLS_MAX + 5 }, (_, i) => ({ name: `Tool ${i}`, lastUsed: null, evidence: [] })),
    };
    const { answers } = answersFromProfile(p);
    expect(builderAnswers.safeParse(answers).success).toBe(true);
    expect(answers.jobs).toHaveLength(BUILDER_ROWS_MAX);
    expect(answers.tools).toHaveLength(BUILDER_TOOLS_MAX);
    expect(answers.jobs[0].did.length).toBeLessThanOrEqual(BUILDER_TEXT_MAX);
    expect(answers.jobs[0].did.split("\n")).toHaveLength(2);
  });

  it("builds back a profile that claims nothing the upload didn't", () => {
    const { answers } = answersFromProfile(base);
    const ready = { ...answers, jobs: answers.jobs.map((j) => ({ ...j, from: j.from || "2022-06" })) };
    const { profile } = buildProfile(ready, ownAnswerLines(ready), new Date("2026-12-08T00:00:00Z"));
    const uploaded = new Set(base.skills.map((s) => s.name.toLowerCase()));
    for (const s of profile.skills) expect(uploaded.has(s.name.toLowerCase())).toBe(true);
    expect(profile.roles.map((r) => r.employer).sort()).toEqual(["Example Bank", "Example Infotech", "Project"]);
    // A skill with no line behind it is still a bare tool.
    expect(profile.skills.find((s) => s.name === "Python")?.evidence).toEqual([]);
  });
});
