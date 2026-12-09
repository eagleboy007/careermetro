import { describe, expect, it } from "vitest";
import { destinationTitle, publicDestinationTitle } from "./destination-title";

const posting = { jobCheckId: "00000000-0000-4000-8000-000000000001", company: "Example Bank", title: "Head of Security" };

describe("destination titles", () => {
  it("names a pasted job with its company in the app, and without it on the public share card", () => {
    expect(destinationTitle({ roleSlug: "security-analyst", posting })).toBe("Head of Security · Example Bank");
    expect(publicDestinationTitle({ roleSlug: "security-analyst", posting })).toBe("Head of Security");
  });

  it("uses the library role's title otherwise", () => {
    expect(publicDestinationTitle({ roleSlug: "no-such-role" })).toBe("no-such-role");
  });
});
