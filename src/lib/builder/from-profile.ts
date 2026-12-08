import { builderAnswers, BUILDER_ROWS_MAX, BUILDER_TEXT_MAX, BUILDER_TOOLS_MAX, type BuilderAnswers, type Profile } from "@/lib/schemas";
import { cutText } from "@/lib/cut-text";

/*
 * Edit my resume (docs/plans/edit-resume-plan.md, section 3): a confirmed profile becomes Build your resume's answers,
 * in plain code with no model. Every value is copied from the profile the person confirmed; nothing is guessed. A
 * month the resume didn't give (a year only) is left empty for the person to add, and links and email start empty
 * because an upload keeps neither. The answers are resume text: nothing here logs them.
 */

const PROJECT = "project";
const INTERNSHIP = /\s*\(internship\)\s*$/i;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const YEAR = /(19[5-9]\d|20\d\d)(?!.*(19[5-9]\d|20\d\d))/;

/** Row ids as the builder makes them: short, lower-case letters and digits. */
const rowId = (prefix: string, i: number) => `${prefix}${i + 1}`;

/** The highlights as one answer, a line each, kept whole up to the builder's length. */
function linesAsAnswer(highlights: readonly string[]): string {
  const out: string[] = [];
  let size = 0;
  for (const raw of highlights) {
    const h = raw.trim();
    if (!h) continue;
    const add = (out.length ? 1 : 0) + h.length;
    if (size + add > BUILDER_TEXT_MAX) {
      // The first line alone is too long: keep as much of it as fits rather than an empty answer.
      if (!out.length) out.push(cutText(h, BUILDER_TEXT_MAX));
      break;
    }
    out.push(h);
    size += add;
  }
  return out.join("\n");
}

const month = (v: string | null | undefined) => (v && MONTH.test(v) ? v : "");
const lastYear = (v: string | null | undefined) => (v ? (YEAR.exec(v)?.[1] ?? "") : "");

export type FillCounts = { jobs: number; projects: number; education: number; tools: number; certificates: number };

/**
 * The builder's answers for a confirmed profile. `roleSlug` is the person's destination role when they have one.
 * The result always passes `builderAnswers`; what the profile couldn't fill shows on the builder as what is missing.
 */
export function answersFromProfile(profile: Profile, opts: { roleSlug?: string | null } = {}): { answers: BuilderAnswers; counts: FillCounts } {
  const roles = profile.roles.filter((r) => r.title.trim() && r.employer.trim());
  const projectRows = roles.filter((r) => r.employer.trim().toLowerCase() === PROJECT);
  const jobRows = roles.filter((r) => r.employer.trim().toLowerCase() !== PROJECT);

  const jobs = jobRows.slice(0, BUILDER_ROWS_MAX).map((r, i) => {
    const internship = INTERNSHIP.test(r.title);
    const from = month(r.start);
    // No end on a role with a start is the parser's "present"; a year-only end is left for the person to pick.
    const to = r.end ? month(r.end) : r.start ? "now" : "";
    return {
      id: rowId("j", i),
      kind: internship ? ("internship" as const) : ("job" as const),
      company: cutText(r.employer.trim(), 120),
      title: cutText(r.title.replace(INTERNSHIP, "").trim() || r.title.trim(), 120),
      from,
      to,
      did: linesAsAnswer(r.highlights),
    };
  });

  const projects = projectRows.slice(0, BUILDER_ROWS_MAX).map((r, i) => ({
    id: rowId("p", i),
    name: cutText(r.title.trim(), 120),
    did: linesAsAnswer(r.highlights),
    link: "",
  }));

  const education = profile.education.slice(0, BUILDER_ROWS_MAX).map((e, i) => ({
    id: rowId("e", i),
    degree: cutText(e.qualification.trim(), 120),
    college: cutText(e.institution.trim(), 160),
    start: "",
    end: lastYear(e.year),
    marks: "",
  }));

  const certificates = profile.certifications.slice(0, BUILDER_ROWS_MAX).map((c, i) => ({
    id: rowId("c", i),
    name: cutText(c.name.trim(), 160),
    issuer: "",
    earned: month(c.earned),
    badge: "",
  }));

  // Skills only, never a certificate's name: the builder adds certificates to the profile by themselves. A skill with
  // no line behind it stays a bare tool, so it is still listed-only after the rebuild.
  const certNames = new Set(profile.certifications.map((c) => c.name.trim().toLowerCase()));
  const seen = new Set<string>();
  const tools: string[] = [];
  for (const s of profile.skills) {
    const name = cutText(s.name.trim(), 60);
    const key = name.toLowerCase();
    if (!name || certNames.has(key) || seen.has(key)) continue;
    seen.add(key);
    tools.push(name);
    if (tools.length === BUILDER_TOOLS_MAX) break;
  }

  // Only a job running now says where the person is; otherwise they pick it.
  const stage = jobs.some((j) => j.to === "now") ? ("working" as const) : null;

  const answers = builderAnswers.parse({
    role: { roleSlug: opts.roleSlug ?? null, stage, city: "" },
    education,
    projects,
    worked: jobs.length ? true : null,
    jobs,
    tools,
    noCertificates: false,
    certificates,
  });
  return {
    answers,
    counts: { jobs: jobs.length, projects: projects.length, education: education.length, tools: tools.length, certificates: certificates.length },
  };
}
