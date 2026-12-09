import { inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { afterAll, describe, expect, it, vi } from "vitest";
import * as schema from "@/db/schema";
import { EXPORT_VERSION, exportAccountData } from "@/lib/account/export";
import { SHARE_TOKEN } from "./card";
import { newShareToken, shareCardByToken, shareTokenFor, startSharing, stopSharing } from "./card-store";

vi.mock("server-only", () => ({}));

// Share cards (docs/plans/linkedin-share-plan.md part 2) against a real Postgres with migrations applied. Every person
// here is made up.
const url = process.env.TEST_DATABASE_URL;
const sqlClient = url ? postgres(url, { max: 4, onnotice: () => {} }) : null;
const db = sqlClient ? drizzle(sqlClient, { schema }) : null;

describe("newShareToken", () => {
  it("is 43 base64url characters and never repeats", () => {
    const tokens = new Set(Array.from({ length: 200 }, newShareToken));
    expect(tokens.size).toBe(200);
    for (const t of tokens) expect(SHARE_TOKEN.test(t)).toBe(true);
  });
});

describe.skipIf(!db)("share card store (database)", () => {
  const run = `share${Date.now()}`;
  const userIds: string[] = [];
  let n = 0;
  const person = async (u: Partial<typeof schema.users.$inferInsert> = {}) => {
    const [row] = await db!
      .insert(schema.users)
      .values({ email: `${run}-${n}@example.test`, authSubject: `${run}-${n++}`, name: "Asha Verma", firstName: "Asha", lastName: "Verma", ...u })
      .returning({ id: schema.users.id });
    userIds.push(row.id);
    return row.id;
  };

  afterAll(async () => {
    if (userIds.length) await db!.delete(schema.users).where(inArray(schema.users.id, userIds));
    await sqlClient?.end();
  });

  it("starts once, shows only the first name, and stops for good with a new token next time", async () => {
    const id = await person();
    expect(await shareTokenFor(id, db!)).toBeNull();
    const first = await startSharing(id, db!);
    expect(await startSharing(id, db!)).toBe(first);
    const card = await shareCardByToken(first, db!);
    expect(card).toMatchObject({ firstName: "Asha", destination: null, level: null, skills: null, verifiedCertificates: 0 });
    expect(JSON.stringify(card)).not.toContain("Verma");

    await stopSharing(id, db!);
    expect(await shareCardByToken(first, db!)).toBeNull();
    const second = await startSharing(id, db!);
    expect(second).not.toBe(first);
    expect(await shareCardByToken(first, db!)).toBeNull();
    expect(await shareCardByToken(second, db!)).not.toBeNull();
  });

  it("hides the card of a suspended account or one waiting to be deleted, and ignores malformed tokens", async () => {
    const suspended = await person({ suspendedAt: new Date(), suspendedReason: "Test" });
    const leaving = await person({ deletionRequestedAt: new Date() });
    expect(await shareCardByToken(await startSharing(suspended, db!), db!)).toBeNull();
    expect(await shareCardByToken(await startSharing(leaving, db!), db!)).toBeNull();
    expect(await shareCardByToken("not-a-token", db!)).toBeNull();
  });

  it("is in Download your data and goes with the account", async () => {
    const id = await person();
    const token = await startSharing(id, db!);
    const data = await exportAccountData(id, db!);
    expect(EXPORT_VERSION).toBe(42);
    expect(data!.shareCard).toMatchObject({ page: `/c/${token}` });
    await db!.delete(schema.users).where(inArray(schema.users.id, [id]));
    expect(await shareCardByToken(token, db!)).toBeNull();
  });
});
