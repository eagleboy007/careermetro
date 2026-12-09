import { describe, expect, it } from "vitest";
import { linkedInShareHref, SHARE_TOKEN, shareCardFrom, shareCardWords } from "./card";

const facts = {
  name: "Priya Sharma",
  destination: "Security Analyst",
  level: { id: "L3", name: "Professional" },
  metSkillIds: ["siem", "networking", "linux"],
  gapSkillIds: ["incident-response", "threat-hunting"],
  provedSkillIds: ["linux", "incident-response", "excel"],
  verifiedCertificates: 1,
};

describe("shareCardFrom", () => {
  it("keeps only the first name, destination, level and counts", () => {
    const card = shareCardFrom(facts);
    expect(card).toEqual({
      firstName: "Priya",
      destination: "Security Analyst",
      level: "L3 · Professional",
      skills: { have: 4, total: 5, proved: 2 },
      verifiedCertificates: 1,
    });
    const text = JSON.stringify(card);
    for (const hidden of ["Sharma", "incident-response", "threat-hunting", "siem"]) expect(text).not.toContain(hidden);
  });

  it("leaves the counts out without an analysis and never shows a blank name", () => {
    const card = shareCardFrom({ ...facts, name: null, destination: null, level: null, metSkillIds: null, gapSkillIds: null });
    expect(card).toMatchObject({ firstName: "A CareerMetro member", destination: null, level: null, skills: null });
  });
});

describe("shareCardWords", () => {
  it("says where they are heading and the counts in one line", () => {
    expect(shareCardWords(shareCardFrom(facts))).toEqual({
      title: "Priya is heading for Security Analyst",
      line: "L3 · Professional · 4 of 5 skills for the role · 2 proved · 1 verified certificate",
    });
  });

  it("has words even with nothing to count", () => {
    const words = shareCardWords(shareCardFrom({ ...facts, destination: null, level: null, metSkillIds: null, gapSkillIds: null, verifiedCertificates: 0 }));
    expect(words.title).toBe("Priya is building their career on CareerMetro");
    expect(words.line).toMatch(/pitstop/);
  });
});

describe("tokens and links", () => {
  it("accepts only 43 base64url characters", () => {
    expect(SHARE_TOKEN.test("a".repeat(43))).toBe(true);
    expect(SHARE_TOKEN.test("a".repeat(42))).toBe(false);
    expect(SHARE_TOKEN.test(`${"a".repeat(42)}/`)).toBe(false);
  });

  it("builds LinkedIn's public share link for the page", () => {
    expect(linkedInShareHref("https://careermetro.vercel.app/c/abc")).toBe(
      "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fcareermetro.vercel.app%2Fc%2Fabc",
    );
  });
});
