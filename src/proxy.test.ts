import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("@/lib/auth/proxy-session", () => ({ refreshSession: refresh }));
const cardExists = vi.hoisted(() => vi.fn());
vi.mock("@/lib/share/card-exists", () => ({ shareCardExists: cardExists }));

import { NextResponse } from "next/server";
import { TEST_USER_COOKIE, testUserCookie } from "@/lib/auth/test-user";
import { LOCAL_ADMIN_EMAIL } from "@/lib/admin/access";
import { vercelToolbarAllowed } from "@/lib/csp";
import { config, NOT_FOUND_PATH, proxy } from "./proxy";

const req = (path: string, cookie?: string) => {
  const r = new NextRequest(new URL(path, "https://careermetro.test"));
  if (cookie) r.cookies.set(TEST_USER_COOKIE, cookie);
  return r;
};

describe("proxy", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    refresh.mockReset();
    cardExists.mockReset();
  });

  it("answers 404 for signed-in screens in production without the preview flag, and refreshes no session", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("TODAY_PREVIEW", "");
    for (const p of ["/today", "/map", "/match", "/practice", "/market", "/departures", "/arrivals", "/inbox", "/network", "/library", "/timetable", "/builder", "/elite", "/mock", "/corporate", "/corporate/jobs/board", "/grievances", "/privacy", "/terms", "/me", "/settings", "/u/priya-n", "/account/restore", "/account/deleted", "/sign-in", "/sign-up/finish", "/auth/callback"]) expect((await proxy(req(p))).status).toBe(404);
    expect((await proxy(req("/start"))).headers.get("x-middleware-next")).toBe("1");
    expect(refresh).not.toHaveBeenCalled();
  });

  it("uses the test user on previews while sign-in is not set up", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    refresh.mockResolvedValue({ response: NextResponse.next(), signedIn: false });
    expect((await proxy(req("/today"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Ftoday");
    expect((await proxy(req("/map"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fmap");
    expect((await proxy(req("/match"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fmatch");
    expect((await proxy(req("/practice"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fpractice");
    expect((await proxy(req("/elite"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Felite");
    expect((await proxy(req("/mock"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fmock");
    expect((await proxy(req("/library"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Flibrary");
    expect((await proxy(req("/timetable"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Ftimetable");
    expect((await proxy(req("/settings"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fsettings");
    expect((await proxy(req("/corporate/messages"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fcorporate%2Fmessages");
    expect((await proxy(req("/u/priya-n"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fu%2Fpriya-n");
    expect((await proxy(req("/upload"))).headers.get("location")).toBeNull();
    expect((await proxy(req("/account/restore"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Faccount%2Frestore");
    expect((await proxy(req("/account/suspended"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Faccount%2Fsuspended");
    // Where a deleted account lands, signed out.
    expect((await proxy(req("/account/deleted"))).headers.get("x-middleware-next")).toBe("1");
    expect((await proxy(req("/today", "forged.value"))).headers.get("location")).toContain("/sign-in");
    const cookie = testUserCookie({ email: "asha@example.com", name: "Asha" });
    expect((await proxy(req("/today", cookie))).headers.get("x-middleware-next")).toBe("1");
    expect((await proxy(req("/", cookie))).headers.get("location")).toBe("https://careermetro.test/today");
  });

  it("shows example data, with no sign-in, in production behind the preview flag", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("TODAY_PREVIEW", "1");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    refresh.mockResolvedValue({ response: NextResponse.next(), signedIn: false });
    expect((await proxy(req("/today"))).headers.get("x-middleware-next")).toBe("1");
  });

  it("sends signed-out visitors to sign-in and signed-in visitors from home to Today", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://x.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "k");
    refresh.mockResolvedValue({ response: NextResponse.next(), signedIn: false });
    const out = await proxy(req("/today?state=first"));
    expect(out.headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Ftoday%3Fstate%3Dfirst");
    expect((await proxy(req("/"))).headers.get("x-middleware-next")).toBe("1");

    const refreshed = NextResponse.next();
    refreshed.cookies.set("sb-x-auth-token", "new");
    refresh.mockResolvedValue({ response: refreshed, signedIn: true });
    const home = await proxy(req("/"));
    expect(home.headers.get("location")).toBe("https://careermetro.test/today");
    expect(home.cookies.get("sb-x-auth-token")?.value).toBe("new");
    expect((await proxy(req("/today"))).headers.get("x-middleware-next")).toBe("1");
    expect((await proxy(req("/sign-in"))).headers.get("location")).toBe("https://careermetro.test/today");
  });

  it("answers the admin pages with the normal not-found page for anyone but an admin, signed out included", async () => {
    const rewrittenTo = (r: Response) => r.headers.get("x-middleware-rewrite");
    const notFound = `https://careermetro.test${NOT_FOUND_PATH}`;
    // Production without the preview flag: no auth work, not found.
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("TODAY_PREVIEW", "");
    expect(rewrittenTo(await proxy(req("/admin/companies")))).toBe(notFound);
    expect(refresh).not.toHaveBeenCalled();

    // A preview with the test sign-in: signed out, a test user who isn't the admin, and the documented local admin.
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("ADMIN_EMAILS", "");
    refresh.mockResolvedValue({ response: NextResponse.next(), signedIn: false, identity: null });
    expect(rewrittenTo(await proxy(req("/admin/companies")))).toBe(notFound);
    expect(rewrittenTo(await proxy(req("/admin")))).toBe(notFound);
    // The held-proof review sits behind the same gate.
    expect(rewrittenTo(await proxy(req("/admin/proofs")))).toBe(notFound);
    expect(rewrittenTo(await proxy(req("/admin/proofs", testUserCookie({ email: "asha@example.com", name: "Asha" }))))).toBe(notFound);
    expect(rewrittenTo(await proxy(req("/admin/proofs", testUserCookie({ email: LOCAL_ADMIN_EMAIL, name: "Admin" }))))).toBeNull();
    expect(rewrittenTo(await proxy(req("/admin/companies", testUserCookie({ email: "asha@example.com", name: "Asha" }))))).toBe(notFound);
    const admin = await proxy(req("/admin/companies", testUserCookie({ email: LOCAL_ADMIN_EMAIL, name: "Admin" })));
    expect(rewrittenTo(admin)).toBeNull();
    expect(admin.headers.get("x-middleware-next")).toBe("1");
    // Once ADMIN_EMAILS is set, the local default is off.
    vi.stubEnv("ADMIN_EMAILS", "reviewer@example.com");
    expect(rewrittenTo(await proxy(req("/admin/companies", testUserCookie({ email: LOCAL_ADMIN_EMAIL, name: "Admin" }))))).toBe(notFound);

    // The real sign-in: only a proven email in ADMIN_EMAILS, and refreshed cookies are kept either way.
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://x.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "k");
    const refreshed = NextResponse.next();
    refreshed.cookies.set("sb-x-auth-token", "new");
    refresh.mockResolvedValue({ response: refreshed, signedIn: true, identity: { subject: "s1", email: "someone@example.com", emailVerified: true, name: null, method: "google" } });
    const other = await proxy(req("/admin/companies"));
    expect(rewrittenTo(other)).toBe(notFound);
    expect(other.cookies.get("sb-x-auth-token")?.value).toBe("new");
    refresh.mockResolvedValue({ response: refreshed, signedIn: true, identity: { subject: "s2", email: "Reviewer@Example.com", emailVerified: true, name: null, method: "google" } });
    expect(rewrittenTo(await proxy(req("/admin/companies")))).toBeNull();
  });

  it("answers Junction with the normal not-found page unless JUNCTION_ENABLED is 1, even behind the preview flag", async () => {
    const rewrittenTo = (r: Response) => r.headers.get("x-middleware-rewrite");
    const notFound = `https://careermetro.test${NOT_FOUND_PATH}`;
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("TODAY_PREVIEW", "");
    expect((await proxy(req("/junction"))).status).toBe(404);
    // Production runs the preview flag, so it alone must not open Junction.
    vi.stubEnv("TODAY_PREVIEW", "1");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("JUNCTION_ENABLED", "");
    refresh.mockResolvedValue({ response: NextResponse.next(), signedIn: false });
    const cookie = testUserCookie({ email: "asha@example.com", name: "Asha" });
    for (const p of ["/junction", "/junction/p/x", "/junction/mine"]) expect(rewrittenTo(await proxy(req(p, cookie)))).toBe(notFound);
    vi.stubEnv("JUNCTION_ENABLED", "true");
    expect(rewrittenTo(await proxy(req("/junction", cookie)))).toBe(notFound);
    expect(refresh).not.toHaveBeenCalled();
    // On: signed out goes to sign-in, signed in gets the page.
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("JUNCTION_ENABLED", "1");
    expect((await proxy(req("/junction"))).headers.get("location")).toBe("https://careermetro.test/sign-in?next=%2Fjunction");
    expect((await proxy(req("/junction", cookie))).headers.get("x-middleware-next")).toBe("1");
  });

  it("answers the sections the launch scope hides with the normal not-found page (LEAN_LAUNCH)", async () => {
    const rewrittenTo = (r: Response) => r.headers.get("x-middleware-rewrite");
    const notFound = `https://careermetro.test${NOT_FOUND_PATH}`;
    vi.stubEnv("TODAY_PREVIEW", "1");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    refresh.mockResolvedValue({ response: NextResponse.next(), signedIn: false });
    const cookie = testUserCookie({ email: "asha@example.com", name: "Asha" });
    // Production with LEAN_LAUNCH unset is lean: Arrivals is hidden, Inbox (still pending Milin's call) is not.
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("LEAN_LAUNCH", "");
    for (const p of ["/arrivals", "/arrivals/x"]) expect(rewrittenTo(await proxy(req(p, cookie)))).toBe(notFound);
    expect(rewrittenTo(await proxy(req("/inbox", cookie)))).not.toBe(notFound);
    vi.stubEnv("LEAN_LAUNCH", "2");
    expect(rewrittenTo(await proxy(req("/inbox", cookie)))).toBe(notFound);
    vi.stubEnv("LEAN_LAUNCH", "0");
    expect(rewrittenTo(await proxy(req("/arrivals", cookie)))).not.toBe(notFound);
    // Previews are full unless the setting says otherwise.
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("LEAN_LAUNCH", "");
    expect(rewrittenTo(await proxy(req("/arrivals", cookie)))).not.toBe(notFound);
  });

  it("answers a stopped or unknown share card with the not-found page before rendering, so it is a real 404 (T185)", async () => {
    const rewrittenTo = (r: Response) => r.headers.get("x-middleware-rewrite");
    const notFound = `https://careermetro.test${NOT_FOUND_PATH}`;
    const token = "a".repeat(43);
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("TODAY_PREVIEW", "1");
    cardExists.mockResolvedValue(false);
    expect(rewrittenTo(await proxy(req(`/c/${token}`)))).toBe(notFound);
    expect(rewrittenTo(await proxy(req(`/c/${token}/opengraph-image`)))).toBe(notFound);
    expect(cardExists).toHaveBeenCalledWith(token);
    cardExists.mockResolvedValue(true);
    const live = await proxy(req(`/c/${token}`));
    expect(rewrittenTo(live)).toBeNull();
    expect(live.headers.get("x-middleware-next")).toBe("1");
    // A database that can't be read leaves it to the page, as before.
    cardExists.mockRejectedValue(new Error("down"));
    expect((await proxy(req(`/c/${token}`))).headers.get("x-middleware-next")).toBe("1");
    expect(refresh).not.toHaveBeenCalled();
  });

  it("sends the report-only CSP on every answer, with the Vercel Toolbar's hosts only on a preview's own hosts, decided per request (T118)", async () => {
    const policy = (r: Response) => r.headers.get("Content-Security-Policy-Report-Only");
    const onPreview = (host: string, path = "/start") => new NextRequest(new URL(path, `https://${host}`));
    // Production: none, on any host, and on the plain 404 too.
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("TODAY_PREVIEW", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "careermetro.vercel.app");
    for (const r of [await proxy(req("/start")), await proxy(req("/today"))]) {
      expect(policy(r)).toContain("report-uri /api/csp-report");
      expect(policy(r)).not.toContain("vercel.live");
    }
    // A preview build, read at request time: its own hosts get the toolbar, the production domain never does, so a
    // preview build promoted to production serves production without them.
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    refresh.mockImplementation(async () => ({ response: NextResponse.next(), signedIn: false }));
    expect(policy(await proxy(onPreview("careermetro-git-staging-career-metro.vercel.app")))).toContain("script-src 'self' 'unsafe-inline' https://vercel.live");
    expect(policy(await proxy(onPreview("careermetro.vercel.app")))).not.toContain("vercel.live");
    // A redirect gets it too.
    const redirect = await proxy(onPreview("careermetro-git-staging-career-metro.vercel.app", "/today"));
    expect(redirect.headers.get("location")).toContain("/sign-in");
    expect(policy(redirect)).toContain("https://vercel.live");
  });

  it("allows the Vercel Toolbar only on preview deployments, never on the production domain", () => {
    const preview = { VERCEL_ENV: "preview", VERCEL_PROJECT_PRODUCTION_URL: "careermetro.vercel.app" };
    expect(vercelToolbarAllowed("careermetro-git-staging-career-metro.vercel.app", preview)).toBe(true);
    expect(vercelToolbarAllowed("careermetro.vercel.app", preview)).toBe(false);
    // Case doesn't matter, on either side (a URL would lowercase the host before it got here, so this is called directly).
    expect(vercelToolbarAllowed("CareerMetro.vercel.app", preview)).toBe(false);
    expect(vercelToolbarAllowed("careermetro.vercel.app", { ...preview, VERCEL_PROJECT_PRODUCTION_URL: "CareerMetro.Vercel.App" })).toBe(false);
    expect(vercelToolbarAllowed("careermetro-abc123.vercel.app", { VERCEL_ENV: "preview" })).toBe(true);
    expect(vercelToolbarAllowed("careermetro-abc123.vercel.app", { VERCEL_ENV: "production" })).toBe(false);
    expect(vercelToolbarAllowed("www.careermetro.com", { VERCEL_ENV: "preview", VERCEL_TARGET_ENV: "production" })).toBe(false);
    expect(vercelToolbarAllowed("localhost:3000", {})).toBe(false);
  });

  it("skips static files", () => {
    const re = new RegExp(`^${config.matcher[0]}$`);
    expect(re.test("/today")).toBe(true);
    expect(re.test("/_next/static/chunk.js")).toBe(false);
    expect(re.test("/logo.svg")).toBe(false);
    expect(re.test("/api/resume")).toBe(false);
  });
});
