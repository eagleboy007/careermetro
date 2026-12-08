import { eq, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { roleProfiles } from "@/content";
import * as schema from "@/db/schema";
import { currentAnalysis } from "@/lib/gaps/current";
import type { ExplainClient } from "@/lib/gaps/explain";
import { getGapsForOwner } from "@/lib/gaps/store";
import { syncGoals } from "@/lib/goals/store";
import { roleLevels } from "@/lib/levels/data";
import { SAMPLE_MIME } from "@/lib/resume/sample-mime";
import type { Profile } from "@/lib/schemas";
import { makePostingDestination, postingForPage, settleClosestRole } from "./posting-store";

vi.mock("server-only", () => ({}));

// C26 part 5 against a real Postgres with migrations applied. Every person, company and posting here is made up.
const url = process.env.TEST_DATABASE_URL;
const sqlClient = url ? postgres(url, { max: 2, onnotice: () => {} }) : null;
const db = sqlClient ? drizzle(sqlClient, { schema }) : null;

const l6 = roleProfiles.find((r) => roleLevels[r.slug]?.level === "L6" && r.skills.filter((s) => s.importance === "required").length >= 3);
const required = l6 ? l6.skills.filter((s) => s.importance === "required").map((s) => s.skillId).slice(0, 4) : [];
const senior: Profile = {
  headline: null,
  totalYearsExperience: 12,
  roles: [{ title: "Security Manager", employer: "Example Co", start: "2014-01", end: null, highlights: ["Ran the security team."] }],
  skills: [],
  education: [],
  certifications: [],
};
const junior: Profile = { ...senior, totalYearsExperience: 2, roles: [{ ...senior.roles[0], start: "2024-01" }] };

function explainClient(): ExplainClient {
  const create = vi.fn().mockImplementation(async (body: { messages: { content: string }[] }) => {
    const data = JSON.parse(body.messages[0].content.replace(/^<analysis>|<\/analysis>$/g, ""));
    const gaps = data.gaps.map((g: { skillId: string }) => ({ skillId: g.skillId, explanation: `Explained ${g.skillId}.` }));
    return { model: "claude-opus-5-5", stop_reason: "end_turn", usage: { input_tokens: 1000, output_tokens: 300 }, content: [{ type: "text", text: JSON.stringify({ readiness: "Close.", gaps }) }] };
  });
  return { beta: { messages: { create } } } as unknown as ExplainClient;
}

describe.skipIf(!db || !l6)("posting as destination (database)", () => {
  const users: string[] = [];
  let n = 0;
  const run = `posting${Date.now()}`;

  async function person(data: Profile, mimeType = "application/pdf") {
    const [u] = await db!.insert(schema.users).values({ email: `${run}-${n}@example.test`, authSubject: `${run}-${n++}`, name: "Asha Example" }).returning({ id: schema.users.id });
    users.push(u.id);
    const [r] = await db!.insert(schema.resumes).values({ userId: u.id, mimeType, sizeBytes: 10, status: "parsed" }).returning({ id: schema.resumes.id });
    await db!.insert(schema.profiles).values({ resumeId: r.id, version: 1, data, confirmedByUser: true });
    const [c] = await db!
      .insert(schema.jobChecks)
      .values({ resumeId: r.id, roleSlug: null, company: "Example Bank", title: "Head of Security", requiredSkillIds: required, textHash: `${run}-${n}` })
      .returning({ id: schema.jobChecks.id });
    return { userId: u.id, resumeId: r.id, checkId: c.id };
  }

  beforeAll(() => vi.stubEnv("EXPLAIN_DAILY_BUDGET_USD", "1000000"));
  afterAll(async () => {
    vi.unstubAllEnvs();
    if (users.length) await db!.delete(schema.users).where(inArray(schema.users.id, users));
    await sqlClient?.end();
  });

  it("draws the line to the posting from L6 up: its skills are the gaps and goals, the closest role keys the rest", async () => {
    const p = await person(senior);
    const slug = await settleClosestRole(p.checkId, { userId: p.userId }, db!);
    expect(slug).not.toBeNull();
    const page = await postingForPage(p.resumeId, p.checkId, { userId: p.userId }, { db: db! });
    expect(page).toMatchObject({ allowed: true, roleSlug: slug, current: false, level: "L6" });

    const made = await makePostingDestination(p.userId, p.checkId, null, { db: db! });
    if (!made.ok) throw new Error(made.error);
    const current = await currentAnalysis(p.userId, db!);
    expect(current?.id).toBe(made.analysisId);
    expect(current?.result).toMatchObject({ roleSlug: slug, posting: { jobCheckId: p.checkId, company: "Example Bank", title: "Head of Security" } });
    expect(current!.result.gaps.map((g) => g.skillId).sort()).toEqual([...required].sort());
    const goals = await syncGoals(p.userId, { id: current!.id, result: current!.result } as never, db!);
    expect(goals.map((g) => g.skillId).sort()).toEqual([...required].sort());
    expect((await postingForPage(p.resumeId, p.checkId, { userId: p.userId }, { db: db! }))?.current).toBe(true);

    // The closest role's own Gaps page never reuses the posting's analysis, and never takes the destination silently.
    const role = roleProfiles.find((r) => r.slug === slug)!;
    const gaps = await getGapsForOwner(p.resumeId, { userId: p.userId }, role, { db: db!, client: explainClient() });
    if (!gaps.ok) throw new Error(gaps.reason);
    expect(gaps.analysisId).not.toBe(made.analysisId);
    expect(gaps.analysis.posting).toBeUndefined();
    expect(gaps.choosable).toBe(true);
    expect((await currentAnalysis(p.userId, db!))?.id).toBe(made.analysisId);

    // Pressing again reuses the same analysis.
    const again = await makePostingDestination(p.userId, p.checkId, null, { db: db! });
    expect(again).toEqual({ ok: true, analysisId: made.analysisId });
  });

  it("refuses below L6, the sample, someone else's check and a role not offered at the level", async () => {
    const low = await person(junior);
    expect(await makePostingDestination(low.userId, low.checkId, null, { db: db! })).toEqual({ ok: false, error: "level" });
    expect((await postingForPage(low.resumeId, low.checkId, { userId: low.userId }, { db: db! }))?.allowed).toBe(false);

    const sample = await person(senior, SAMPLE_MIME);
    expect(await makePostingDestination(sample.userId, sample.checkId, null, { db: db! })).toEqual({ ok: false, error: "invalid" });

    const p = await person(senior);
    const other = await person(senior);
    expect(await makePostingDestination(other.userId, p.checkId, null, { db: db! })).toEqual({ ok: false, error: "invalid" });
    const far = roleProfiles.find((r) => roleLevels[r.slug]?.level === "L1");
    if (far) expect(await makePostingDestination(p.userId, p.checkId, far.slug, { db: db! })).toEqual({ ok: false, error: "invalid" });
    expect(await currentAnalysis(p.userId, db!)).toBeNull();
  });

  it("changes the closest role when the person picks another one near the level", async () => {
    const p = await person(senior);
    const choice = roleProfiles.find((r) => roleLevels[r.slug]?.level === "L7");
    if (!choice) return;
    const made = await makePostingDestination(p.userId, p.checkId, choice.slug, { db: db! });
    expect(made.ok).toBe(true);
    expect((await currentAnalysis(p.userId, db!))?.result.roleSlug).toBe(choice.slug);
    const [check] = await db!.select({ roleSlug: schema.jobChecks.roleSlug }).from(schema.jobChecks).where(eq(schema.jobChecks.id, p.checkId));
    expect(check.roleSlug).toBe(choice.slug);
  });
});
