import { inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { afterAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { SAMPLE_MIME } from "@/lib/resume/sample-mime";
import { getStandState, saveLevelStep, saveTitleLabel } from "./store";

// Runs against a real Postgres with migrations applied, like the resume store tests.
const url = process.env.TEST_DATABASE_URL;
const sqlClient = url ? postgres(url, { max: 2, onnotice: () => {} }) : null;
const db = sqlClient ? drizzle(sqlClient, { schema }) : null;

describe.skipIf(!db)("level step and title label (database)", () => {
  const session = `levels-${Date.now()}`;
  const created: string[] = [];
  afterAll(async () => {
    if (created.length) await db!.delete(schema.resumes).where(inArray(schema.resumes.id, created));
    await sqlClient!.end();
  });

  async function resume(mimeType = "text/plain") {
    const [row] = await db!.insert(schema.resumes).values({ anonymousSessionId: session, mimeType, sizeBytes: 1 }).returning({ id: schema.resumes.id });
    created.push(row.id);
    return row.id;
  }
  const owner = { sessionId: session };

  it("saves one step once and refuses a second change", async () => {
    const id = await resume();
    expect(await getStandState(id, owner, db!)).toEqual({ levelStep: null, levelSteppedAt: null, titleLabel: null, sample: false });
    const now = new Date("2026-11-21T10:00:00Z");
    expect(await saveLevelStep(id, owner, 1, now, db!)).toEqual({ ok: true, step: 1, steppedAt: now });
    expect(await saveLevelStep(id, owner, -1, now, db!)).toEqual({ ok: false, reason: "already" });
    expect(await getStandState(id, owner, db!)).toMatchObject({ levelStep: 1, levelSteppedAt: now });
  });

  it("lets two tabs pressing at once save only one step", async () => {
    const id = await resume();
    const both = await Promise.all([saveLevelStep(id, owner, 1, new Date(), db!), saveLevelStep(id, owner, -1, new Date(), db!)]);
    expect(both.filter((r) => r.ok)).toHaveLength(1);
  });

  it("hides the resume from anyone else", async () => {
    const id = await resume();
    const other = { sessionId: `${session}-other` };
    expect(await getStandState(id, other, db!)).toBeNull();
    expect(await saveLevelStep(id, other, 1, new Date(), db!)).toEqual({ ok: false, reason: "not_found" });
    expect(await saveTitleLabel(id, other, "Security Analyst", db!)).toEqual({ ok: false, reason: "not_found" });
    expect(await getStandState("not-a-uuid", owner, db!)).toBeNull();
  });

  it("saves nothing for the sample resume", async () => {
    const id = await resume(SAMPLE_MIME);
    expect(await saveLevelStep(id, owner, 1, new Date(), db!)).toEqual({ ok: false, reason: "sample" });
    expect(await saveTitleLabel(id, owner, "Data Analyst", db!)).toEqual({ ok: false, reason: "sample" });
  });

  it("saves and clears the title label", async () => {
    const id = await resume();
    expect(await saveTitleLabel(id, owner, "IT Support and Security Associate", db!)).toEqual({ ok: true, title: "IT Support and Security Associate" });
    expect((await getStandState(id, owner, db!))?.titleLabel).toBe("IT Support and Security Associate");
    expect(await saveTitleLabel(id, owner, "", db!)).toEqual({ ok: true, title: null });
    expect((await getStandState(id, owner, db!))?.titleLabel).toBeNull();
  });

  it("keeps the database rules: a step is -1 or 1 with its time, a title at most 80 characters", async () => {
    const id = await resume();
    await expect(sqlClient!`update resumes set level_step = 2, level_stepped_at = now() where id = ${id}`).rejects.toThrow();
    await expect(sqlClient!`update resumes set level_step = 1 where id = ${id}`).rejects.toThrow();
    await expect(sqlClient!`update resumes set title_label = ${"x".repeat(81)} where id = ${id}`).rejects.toThrow();
  });
});
