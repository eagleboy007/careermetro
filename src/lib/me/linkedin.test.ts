import { describe, expect, it } from "vitest";
import { linkedInAddHref } from "./linkedin";

describe("linkedInAddHref", () => {
  it("fills LinkedIn's Add to Profile form with the certificate, its months and the badge link", () => {
    const href = linkedInAddHref({
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      issuedOn: "2025-03-14",
      expiresOn: "2028-03-14",
      certUrl: "https://www.credly.com/badges/c4ed1100-0000-4000-8000-000000000001",
    });
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://www.linkedin.com/profile/add");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      startTask: "CERTIFICATION_NAME",
      name: "AWS Certified Cloud Practitioner",
      organizationName: "Amazon Web Services",
      issueYear: "2025",
      issueMonth: "3",
      expirationYear: "2028",
      expirationMonth: "3",
      certUrl: "https://www.credly.com/badges/c4ed1100-0000-4000-8000-000000000001",
    });
  });

  it("leaves out dates it can't read and a link that isn't https", () => {
    const url = new URL(linkedInAddHref({ name: "CompTIA Security+", issuer: "CompTIA", issuedOn: null, expiresOn: "2025-13-01", certUrl: "http://x.test" }));
    expect([...url.searchParams.keys()]).toEqual(["startTask", "name", "organizationName"]);
  });
});
