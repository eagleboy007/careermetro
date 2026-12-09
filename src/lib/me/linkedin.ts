/**
 * LinkedIn's public "Add to Profile" link for a certificate (docs/plans/linkedin-share-plan.md part 1). It only opens
 * LinkedIn's own form, filled in; nothing is sent to LinkedIn by us, and there is no LinkedIn API or sign-in. Built on
 * the server for the owner's verified (Credly) certificates only. We never hold the credential id, so certId stays out.
 */
export const LINKEDIN_ADD_BASE = "https://www.linkedin.com/profile/add";

export type LinkedInCert = { name: string; issuer: string; issuedOn: string | null; expiresOn: string | null; certUrl: string | null };

/** Year and month (1-12) from YYYY-MM or YYYY-MM-DD; null when it doesn't read. */
function yearMonth(value: string | null): { year: string; month: string } | null {
  const m = value?.match(/^(\d{4})-(\d{2})/);
  if (!m) return null;
  const month = Number(m[2]);
  return month >= 1 && month <= 12 ? { year: m[1], month: String(month) } : null;
}

export function linkedInAddHref(cert: LinkedInCert): string {
  const params = new URLSearchParams({ startTask: "CERTIFICATION_NAME", name: cert.name, organizationName: cert.issuer });
  const issued = yearMonth(cert.issuedOn);
  if (issued) {
    params.set("issueYear", issued.year);
    params.set("issueMonth", issued.month);
  }
  const expires = yearMonth(cert.expiresOn);
  if (expires) {
    params.set("expirationYear", expires.year);
    params.set("expirationMonth", expires.month);
  }
  if (cert.certUrl?.startsWith("https://")) params.set("certUrl", cert.certUrl);
  return `${LINKEDIN_ADD_BASE}?${params.toString()}`;
}
