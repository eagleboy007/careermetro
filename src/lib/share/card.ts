import { firstName } from "@/lib/account/name";

/**
 * What a share card shows (docs/plans/linkedin-share-plan.md part 2, approved 2026-12-09). It is built from this short
 * list only, never by copying a profile, so nothing else can leak onto the public page: first name, destination title,
 * level, skills covered out of the destination's required skills, how many of those are proved, and how many current
 * certificates are verified with Credly. Never which skills are missing, resume lines, company, pay, contact details
 * or the handle. Zod-free and server-free.
 */
export type ShareCard = {
  firstName: string;
  destination: string | null;
  /** "L3 · Professional", or null without a resume we can read (or the made-up sample). */
  level: string | null;
  skills: { have: number; total: number; proved: number } | null;
  verifiedCertificates: number;
};

export type ShareCardFacts = {
  name: string | null;
  destination: string | null;
  level: { id: string; name: string } | null;
  /** The destination's required skills: met on the resume, and still gaps (ids only; the page never names them). */
  metSkillIds: readonly string[] | null;
  gapSkillIds: readonly string[] | null;
  provedSkillIds: readonly string[];
  verifiedCertificates: number;
};

export function shareCardFrom(f: ShareCardFacts): ShareCard {
  let skills: ShareCard["skills"] = null;
  if (f.metSkillIds && f.gapSkillIds) {
    const proved = new Set(f.provedSkillIds);
    const required = new Set([...f.metSkillIds, ...f.gapSkillIds]);
    const have = new Set([...f.metSkillIds, ...f.gapSkillIds.filter((id) => proved.has(id))]);
    skills = { have: have.size, total: required.size, proved: [...required].filter((id) => proved.has(id)).length };
  }
  return {
    firstName: firstName(f.name) || "A CareerMetro member",
    destination: f.destination,
    level: f.level ? `${f.level.id} · ${f.level.name}` : null,
    skills: skills && skills.total > 0 ? skills : null,
    verifiedCertificates: Math.max(0, f.verifiedCertificates),
  };
}

/** The card's headline and one line, for the page and for LinkedIn's preview (og:title and og:description). */
export function shareCardWords(card: ShareCard): { title: string; line: string } {
  const title = card.destination ? `${card.firstName} is heading for ${card.destination}` : `${card.firstName} is building their career on CareerMetro`;
  const parts = [
    card.level,
    card.skills && `${card.skills.have} of ${card.skills.total} skills for the role`,
    card.skills && card.skills.proved > 0 && `${card.skills.proved} proved`,
    card.verifiedCertificates > 0 && `${card.verifiedCertificates} verified ${card.verifiedCertificates === 1 ? "certificate" : "certificates"}`,
  ].filter(Boolean);
  return { title, line: parts.length ? parts.join(" · ") : "Mapping the skills for the next role, one pitstop at a time." };
}

/** A share card token: 43 base64url characters (32 random bytes). Anything else is not looked up. */
export const SHARE_TOKEN = /^[A-Za-z0-9_-]{43}$/;

/** The public page's path, and LinkedIn's public share link for a page (no API, no sign-in). */
export const shareCardPath = (token: string) => `/c/${token}`;
export const linkedInShareHref = (pageUrl: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;

/** Where the card's public link points: production's address there, the deployment's own on a preview, else local. */
export function siteOrigin(env: Record<string, string | undefined> = process.env): string {
  if (env.VERCEL_ENV === "production" && env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (env.VERCEL_URL) return `https://${env.VERCEL_URL}`;
  return "http://localhost:3000";
}
