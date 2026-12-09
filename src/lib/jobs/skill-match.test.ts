import { describe, expect, it } from "vitest";
import { skillMatchPercent } from "./skill-match";

describe("skillMatchPercent", () => {
  it("is covered over asked, rounded", () => {
    expect(skillMatchPercent(7, 10)).toBe(70);
    expect(skillMatchPercent(1, 3)).toBe(33);
    expect(skillMatchPercent(2, 3)).toBe(67);
    expect(skillMatchPercent(0, 4)).toBe(0);
    expect(skillMatchPercent(5, 5)).toBe(100);
  });

  it("has no figure when the posting asks for nothing we check", () => {
    expect(skillMatchPercent(0, 0)).toBeNull();
  });
});
