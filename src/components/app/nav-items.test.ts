import { describe, expect, it } from "vitest";
import { hiddenSections } from "@/lib/launch-scope";
import { MENU_NAV, TAB_NAV, TOP_NAV, withJunction, withoutHidden } from "./nav-items";

describe("Junction in the nav (FR-61)", () => {
  it("keeps Junction as Soon while JUNCTION_ENABLED is off, exactly as before", () => {
    expect(TOP_NAV.find((i) => i.key === "junction")?.built).toBe(false);
    expect(withJunction(TOP_NAV, false)).toEqual(TOP_NAV);
    expect(withJunction(TAB_NAV, false)).toEqual(TAB_NAV);
  });

  it("makes only Junction a link while it is on", () => {
    const on = withJunction(TOP_NAV, true);
    expect(on.find((i) => i.key === "junction")).toMatchObject({ built: true, href: "/junction" });
    expect(on.filter((i) => i.key !== "junction")).toEqual(TOP_NAV.filter((i) => i.key !== "junction"));
    expect(withJunction(TAB_NAV, true).find((i) => i.key === "junction")?.built).toBe(true);
    expect(withJunction(MENU_NAV, true)).toEqual(MENU_NAV);
  });
});

describe("the launch scope in the nav (LEAN_LAUNCH)", () => {
  it("leaves the menus alone in the full scope", () => {
    expect(withoutHidden(TOP_NAV, hiddenSections("full"))).toEqual(TOP_NAV);
    expect(withoutHidden(MENU_NAV, hiddenSections("full"))).toEqual(MENU_NAV);
  });

  it("drops Arrivals when lean, leaving four phone tabs, and the pending list only when leaner", () => {
    const tabs = withoutHidden(TAB_NAV, hiddenSections("lean"));
    expect(tabs.map((i) => i.key)).toEqual(["today", "map", "departures", "junction"]);
    expect(withoutHidden(TOP_NAV, hiddenSections("lean")).some((i) => i.key === "arrivals")).toBe(false);
    expect(withoutHidden(MENU_NAV, hiddenSections("lean")).map((i) => i.key)).toEqual(MENU_NAV.map((i) => i.key));
    const leaner = withoutHidden(MENU_NAV, hiddenSections("leaner")).map((i) => i.key);
    for (const key of ["corporate", "network", "inbox", "market", "timetable"]) expect(leaner).not.toContain(key);
  });
});
