import { readFileSync } from "node:fs";
import { eq, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import * as schema from "@/db/schema";
import type { Profile } from "@/lib/schemas";
import { ingestResume } from "./ingest";
import type { ParseClient } from "./parse";
import { confirmAsRead, confirmProfile, getResumeForOwner } from "./store";

// Runs against a real Postgres with migrations applied, like ingest.test.ts.
const url = process.env.TEST_DATABASE_URL;
const sqlClient = url ? postgres(url, { max: 2, onnotice: () => {} }) : null;
const db = sqlClient ? drizzle(sqlClient, { schema }) : null;

const bytes = new TextEncoder().encode(readFileSync("fixtures/resumes/priya-sharma.txt", "utf8"));
const parsed: Profile = {
  headline: "Data Analyst",
  totalYearsExperience: 3,
  roles: [],
  skills: [{ name: "SQL", lastUsed: null, evidence: [] }],
  education: [],
  certifications: [],
};
const client = {
  beta: {
    messages: {
      create: vi.fn().mockResolvedValue({
        model: "claude-opus-5-5",
        stop_reason: "end_turn",
        usage: { input_tokens: 3000, output_tokens: 1000 },
        content: [{ type: "text", text: JSON.stringify(parsed) }],
      }),
    },
  },
} as unknown as ParseClient;

describe.skipIf(!db)("resume store (database)", () => {
  const session = `store-${Date.now()}`;
  const created: string[] = [];
  // Spend from earlier runs against the same database must not trip the budget.
  beforeAll(() => vi.stubEnv("PARSE_DAILY_BUDGET_USD", "1000000"));
  afterAll(async () => {
    vi.unstubAllEnvs();
    if (created.length) await db!.delete(schema.resumes).where(inArray(schema.resumes.id, created));
    await sqlClient!.end();
  });

  async function upload(s: string) {
    const r = await ingestResume({ bytes, as: "text", owner: { sessionId: s }, clientHash: `h-${s}` }, { db: db!, client });
    if (!r.ok) throw new Error(`setup failed: ${r.code}`);
    created.push(r.resumeId);
    return r.resumeId;
  }

  it("shows a resume only to the session that uploaded it", async () => {
    const id = await upload(session);
    expect(await getResumeForOwner(id, { sessionId: session }, db!)).toMatchObject({ resumeId: id, version: 1, confirmed: false });
    expect(await getResumeForOwner(id, { sessionId: `${session}-other` }, db!)).toBeNull();
    expect(await getResumeForOwner("not-a-uuid", { sessionId: session }, db!)).toBeNull();
  });

  it("saves a confirmed profile as a new version", async () => {
    const id = await upload(`${session}-c`);
    expect(await confirmProfile(id, { sessionId: `${session}-c` }, parsed, db!)).toEqual({ ok: true, version: 2 });
    expect(await getResumeForOwner(id, { sessionId: `${session}-c` }, db!)).toMatchObject({ version: 2, confirmed: true });
    expect(await confirmProfile(id, { sessionId: `${session}-x` }, parsed, db!)).toEqual({ ok: false, reason: "not_found" });
  });

  it("keeps only evidence the parsed profile already had", async () => {
    const id = await upload(`${session}-e`);
    const edited: Profile = { ...parsed, skills: [{ name: "SQL", lastUsed: null, evidence: ["Invented quote"] }] };
    await confirmProfile(id, { sessionId: `${session}-e` }, edited, db!);
    const saved = await getResumeForOwner(id, { sessionId: `${session}-e` }, db!);
    expect(saved?.profile.skills).toEqual([{ name: "SQL", lastUsed: null, evidence: [] }]);
  });

  it("keeps the parsed level facts, whatever the page sends (C26)", async () => {
    const id = await upload(`${session}-l`);
    const before = (await getResumeForOwner(id, { sessionId: `${session}-l` }, db!))?.profile.levelFacts;
    const forged: Profile = {
      ...parsed,
      levelFacts: { yearsInThisWork: 20, thisWork: null, peopleLed: 500, peopleLedQuote: "Led 500 people", managesManagers: true, managesManagersQuote: "Led managers", budget: "Owned a ₹900 crore P&L", reportsTo: "CEO", reportsToQuote: "Reported to the CEO", scope: null },
    };
    await confirmProfile(id, { sessionId: `${session}-l` }, forged, db!);
    const saved = await getResumeForOwner(id, { sessionId: `${session}-l` }, db!);
    expect(saved?.profile.levelFacts).toEqual(before);
  });

  it("reports a conflict when two saves race for the same version", async () => {
    const id = await upload(`${session}-r`);
    const results = await Promise.all([1, 2, 3].map(() => confirmProfile(id, { sessionId: `${session}-r` }, parsed, db!)));
    // A save that starts after another finished is a new version, not a race, so count only what must hold:
    // every save either lands on its own version or reports a conflict, and nothing is stored twice.
    const saved = results.flatMap((r) => (r.ok ? [r.version] : []));
    expect(saved.length).toBeGreaterThan(0);
    expect(new Set(saved).size).toBe(saved.length);
    expect(results.every((r) => r.ok || r.reason === "conflict")).toBe(true);
    const rows = await db!.select({ v: schema.profiles.version }).from(schema.profiles).where(eq(schema.profiles.resumeId, id));
    expect(rows).toHaveLength(saved.length + 1);
  });

  it("hides anonymous resumes older than 24 hours before cleanup runs", async () => {
    const id = await upload(`${session}-old`);
    await db!.update(schema.resumes).set({ createdAt: new Date(Date.now() - 25 * 3600_000) }).where(eq(schema.resumes.id, id));
    expect(await getResumeForOwner(id, { sessionId: `${session}-old` }, db!)).toBeNull();
    expect(await confirmProfile(id, { sessionId: `${session}-old` }, parsed, db!)).toEqual({ ok: false, reason: "not_found" });
  });

  it("confirms the profile as it was read once, and adds no version when it is already confirmed (C26 Where next)", async () => {
    const s = `${session}-asread`;
    const id = await upload(s);
    expect(await confirmAsRead(id, { sessionId: s }, db!)).toEqual({ ok: true, version: 2 });
    expect(await getResumeForOwner(id, { sessionId: s }, db!)).toMatchObject({ version: 2, confirmed: true });
    expect(await confirmAsRead(id, { sessionId: s }, db!)).toEqual({ ok: true, version: 2 });
    expect(await confirmAsRead(id, { sessionId: `${s}-other` }, db!)).toEqual({ ok: false, reason: "not_found" });
  });
});
