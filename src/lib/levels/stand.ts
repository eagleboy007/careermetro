import type { LevelId, LevelStep, Profile } from "@/lib/schemas";
import { levels } from "./data";
import { readLevel, shownLevel } from "./level";

/**
 * C26 Where you stand (docs/plans/signup-levels-plan.md section 5, handoff section 4): what the screen shows, worked out
 * each time from the latest profile version and the resume's one step. Plain code; nothing here reads a title.
 */

export type StandFact = {
  key: "work_so_far" | "this_work" | "people_led" | "budget" | "reports_to" | "scope";
  label: string;
  value: string;
  /** The resume line behind the fact, when there is one. */
  quote: string | null;
};

export type StandView = {
  /** The level worked out from the resume, before the person's step. */
  worked: LevelId;
  /** The level shown: the worked-out level plus the step. */
  level: LevelId;
  name: string;
  meaning: string;
  step: LevelStep | null;
  /** ISO time of the step, when there is one. */
  steppedAt: string | null;
  /** Up to 3 skills with the most resume lines behind them, each with its first line. */
  strengths: { skill: string; line: string }[];
  facts: StandFact[];
  skills: string[];
  /** Common titles at the shown level, for the title picker's chips. */
  titleChips: string[];
  /** Every title the picker suggests as the person types, with its India variants. */
  titleOptions: string[];
  titleLabel: string | null;
};

const NOT_IN_RESUME = "Not in your resume";

/** "2 years 9 months", "1 year", "8 months", from years with a fraction. */
export function yearsText(years: number): string {
  const months = Math.round(years * 12);
  const y = Math.floor(months / 12);
  const m = months % 12;
  const part = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
  if (!y && !m) return "Under a month";
  return [y ? part(y, "year") : null, m ? part(m, "month") : null].filter(Boolean).join(" ");
}

export function levelInfo(level: LevelId) {
  const found = levels.levels.find((l) => l.level === level)!;
  return { name: found.name, meaning: found.meaning };
}

export function buildStandView(
  profile: Profile,
  state: { levelStep: LevelStep | null; levelSteppedAt: Date | null; titleLabel: string | null },
  now: Date,
): StandView {
  const reading = readLevel(profile, now);
  const level = shownLevel(reading.level, state.levelStep);
  const f = reading.facts;
  const facts: StandFact[] = [
    { key: "work_so_far", label: "Work so far", value: reading.years === null ? NOT_IN_RESUME : yearsText(reading.years), quote: null },
    {
      key: "this_work",
      label: "In this kind of work",
      value: f && f.yearsInThisWork !== null ? [yearsText(f.yearsInThisWork), f.thisWork].filter(Boolean).join(" · ") : NOT_IN_RESUME,
      quote: null,
    },
    {
      key: "people_led",
      label: "People led",
      value: !f ? NOT_IN_RESUME : f.peopleLed ? `${f.peopleLed} ${f.peopleLed === 1 ? "person" : "people"}${f.managesManagers ? ", including managers" : ""}` : f.managesManagers ? "Managers" : "None yet",
      quote: f ? (f.peopleLedQuote ?? f.managesManagersQuote) : null,
    },
    { key: "budget", label: "Budget or P&L", value: !f ? NOT_IN_RESUME : (f.budget ?? "None"), quote: null },
    { key: "reports_to", label: "Reports to", value: f?.reportsTo ?? NOT_IN_RESUME, quote: f?.reportsToQuote ?? null },
    { key: "scope", label: "Scope", value: f?.scope ?? NOT_IN_RESUME, quote: null },
  ];
  const strengths = profile.skills
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => s.evidence.length > 0)
    .sort((a, b) => b.s.evidence.length - a.s.evidence.length || a.i - b.i)
    .slice(0, 3)
    .map(({ s }) => ({ skill: s.name, line: s.evidence[0] }));
  const { name, meaning } = levelInfo(level);
  return {
    worked: reading.level,
    level,
    name,
    meaning,
    step: state.levelStep,
    steppedAt: state.levelSteppedAt ? state.levelSteppedAt.toISOString() : null,
    strengths,
    facts,
    skills: profile.skills.map((s) => s.name),
    titleChips: levels.titles.filter((t) => t.level === level).map((t) => t.title),
    titleOptions: [...new Set(levels.titles.flatMap((t) => [t.title, ...t.variants]))],
    titleLabel: state.titleLabel,
  };
}

/** Every level's name and line, for the screen to say where a step moved from. */
export function levelNames(): Record<LevelId, { name: string; meaning: string }> {
  return Object.fromEntries(levels.levels.map((l) => [l.level, { name: l.name, meaning: l.meaning }])) as Record<LevelId, { name: string; meaning: string }>;
}
