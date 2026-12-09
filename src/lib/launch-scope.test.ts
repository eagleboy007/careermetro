import { describe, expect, it } from "vitest";
import { expressApplyOn, hiddenPath, hiddenSections, launchScope } from "./launch-scope";

describe("launchScope", () => {
  it("is lean in production by default and full elsewhere", () => {
    expect(launchScope({ VERCEL_ENV: "production" })).toBe("lean");
    expect(launchScope({ VERCEL_ENV: "preview" })).toBe("full");
    expect(launchScope({})).toBe("full");
  });

  it("follows LEAN_LAUNCH when it is set", () => {
    expect(launchScope({ VERCEL_ENV: "production", LEAN_LAUNCH: "0" })).toBe("full");
    expect(launchScope({ VERCEL_ENV: "preview", LEAN_LAUNCH: " 1 " })).toBe("lean");
    expect(launchScope({ LEAN_LAUNCH: "2" })).toBe("leaner");
    expect(launchScope({ VERCEL_ENV: "production", LEAN_LAUNCH: "yes" })).toBe("lean");
  });
});

describe("hidden sections", () => {
  it("hides Arrivals and Express apply when lean, and the pending list only when leaner", () => {
    expect(hiddenSections("full")).toEqual([]);
    expect(hiddenSections("lean")).toEqual(["arrivals"]);
    expect(hiddenSections("leaner")).toEqual(["arrivals", "corporate", "network", "inbox", "market", "timetable"]);
    expect(expressApplyOn("full")).toBe(true);
    expect(expressApplyOn("lean")).toBe(false);
  });

  it("matches a section and its sub-pages only", () => {
    expect(hiddenPath("/arrivals", "lean")).toBe(true);
    expect(hiddenPath("/arrivals/abc", "lean")).toBe(true);
    expect(hiddenPath("/arrivalsx", "lean")).toBe(false);
    expect(hiddenPath("/inbox", "lean")).toBe(false);
    expect(hiddenPath("/inbox", "leaner")).toBe(true);
    expect(hiddenPath("/arrivals", "full")).toBe(false);
  });
});
