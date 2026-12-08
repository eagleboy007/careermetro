"use client";

import { Check, PenLine } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useId, useState } from "react";
import { actionFailed, readApiReply } from "@/lib/api-reply";
import type { StandView } from "@/lib/levels/stand";
import { stepDateText } from "@/lib/levels/step-date";
import { LEVELS, TITLE_LABEL_MAX } from "@/lib/schemas/constants";
import type { LevelId, LevelStep } from "@/lib/schemas/levels";

const ICON = { strokeWidth: 1.75, "aria-hidden": true } as const;
const LABEL = "font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted";
const PILL = "inline-flex min-h-11 items-center rounded-full border border-line-strong bg-surface px-4 text-[0.86rem] font-[550] text-ink hover:bg-surface-2 disabled:opacity-50";
const CHIP = "inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-3 text-[0.82rem] text-ink hover:bg-surface-2 aria-pressed:border-ink aria-pressed:font-[550]";

const levelNumber = (l: LevelId) => LEVELS.indexOf(l);

/**
 * C26 Where you stand (handoff section 4, prototype v55): the level worked out from the resume with the facts behind it,
 * "Not quite right?" (one step, once), strengths, skills and the title picker. Ink and grey only: no cobalt, no gap
 * colours. Without a resume id (the /design example) nothing is saved.
 */
export function WhereYouStand({
  view,
  name,
  resumeId,
  sample = false,
  levelNames,
  steppedAtText,
  next,
}: {
  view: StandView;
  name: string | null;
  resumeId?: string;
  sample?: boolean;
  /** Every level's name, for the line under the chip after a step ("Moved by you from L3 · Professional"). */
  levelNames: Record<LevelId, { name: string; meaning: string }>;
  /** The step's date as the server wrote it, so the first render matches. */
  steppedAtText: string | null;
  /** What comes after this screen, beside the title picker. */
  next?: ReactNode;
}) {
  const id = useId();
  const [step, setStep] = useState<LevelStep | null>(view.step);
  const [steppedOn, setSteppedOn] = useState<string | null>(steppedAtText);
  const [stepError, setStepError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState(view.titleLabel ?? "");
  const [savedTitle, setSavedTitle] = useState(view.titleLabel ?? "");
  const [titleNote, setTitleNote] = useState<string | null>(null);

  const index = Math.max(0, Math.min(LEVELS.length - 1, levelNumber(view.worked) + (step ?? 0)));
  const level = LEVELS[index];
  const info = levelNames[level];
  const worked = levelNames[view.worked];

  async function move(direction: LevelStep) {
    if (busy) return;
    if (!resumeId) {
      setStep(direction);
      setSteppedOn(stepDateText(new Date().toISOString()));
      return;
    }
    setBusy(true);
    setStepError(null);
    try {
      const res = await fetch(`/api/resume/${resumeId}/level`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ step: direction }) });
      const data = await readApiReply(res);
      if (data.ok && typeof data.steppedAt === "string") {
        setStep(direction);
        setSteppedOn(stepDateText(data.steppedAt));
      } else setStepError(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setStepError(actionFailed());
    } finally {
      setBusy(false);
    }
  }

  async function saveTitle(value: string) {
    const clean = value.replace(/\s+/g, " ").trim();
    setTitle(clean);
    if (!resumeId || sample) {
      setSavedTitle(clean);
      return;
    }
    setTitleNote(null);
    try {
      const res = await fetch(`/api/resume/${resumeId}/title`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: clean }) });
      const data = await readApiReply(res);
      if (data.ok) {
        setSavedTitle(clean);
        setTitleNote(clean ? "Saved." : "Title cleared.");
      } else setTitleNote(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setTitleNote(actionFailed());
    }
  }

  return (
    <section aria-labelledby={`${id}-h`} className="grid min-w-0 gap-8 rounded-lg border border-line bg-surface p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex min-w-0 flex-col gap-7">
        <div className="flex flex-col gap-2">
          <p className={LABEL}>
            Resume read{step !== null ? " · Level changed by you · Noted" : ""}
          </p>
          <h1 id={`${id}-h`} className="text-[clamp(1.8rem,4.5vw,2.4rem)] font-semibold leading-[1.08] [overflow-wrap:anywhere]">
            {name ? `${name}, here is where you stand.` : "Here is where you stand."}
          </h1>
        </div>

        <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface-2 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-baseline gap-2 rounded-xl bg-ink px-4 py-2.5 text-bg">
              <span className="font-sans text-[1.5rem] font-semibold leading-none">{level}</span>
              <span className="text-[1rem] font-[550]">{info.name}</span>
            </span>
            <div className="min-w-[200px] flex-1">
              <p className="text-[1rem] font-[550]">{info.meaning}</p>
              <p className="text-[0.84rem] text-muted">
                {step === null ? "Worked out from your resume. The title you use never changes it." : `Moved by you from ${view.worked} · ${worked.name}. We noted it.`}
              </p>
            </div>
          </div>
          <ol aria-label="Levels L1 to L8" className="grid grid-cols-8 gap-1.5">
            {LEVELS.map((l) => (
              <li key={l} aria-current={l === level ? "step" : undefined} className="flex flex-col items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-full rounded-full ${l === level ? "bg-ink" : l === view.worked && step !== null ? "border border-dashed border-line-strong" : "bg-line"}`}
                />
                <span className={`font-mono text-[0.7rem] ${l === level ? "font-semibold text-ink" : "text-muted"}`}>{l}</span>
              </li>
            ))}
          </ol>
          {step === null ? (
            !sample ? (
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[0.88rem] text-muted">Not quite right?</span>
                  <button type="button" className={PILL} disabled={busy || index === 0} onClick={() => move(-1)}>
                    One step down
                  </button>
                  <button type="button" className={PILL} disabled={busy || index === LEVELS.length - 1} onClick={() => move(1)}>
                    One step up
                  </button>
                </div>
                <p className="text-[0.8rem] text-muted">Moves one step, once. We note the change.</p>
                {stepError && (
                  <p role="alert" className="text-[0.84rem] text-ink">
                    {stepError}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-[0.84rem] text-muted">This is the sample resume, so its level can&apos;t be moved.</p>
            )
          ) : (
            <p role="status" className="text-[0.84rem] text-muted">
              Moved one step {step === 1 ? "up" : "down"}
              {steppedOn ? ` on ${steppedOn}` : ""}. It can&apos;t be moved again for this resume.
            </p>
          )}
        </div>

        <div className="grid min-w-0 gap-8 md:grid-cols-2">
          <section aria-labelledby={`${id}-strengths`} className="flex min-w-0 flex-col gap-3">
            <h2 id={`${id}-strengths`} className="font-sans text-[1.05rem] font-semibold">
              Your strengths
            </h2>
            {view.strengths.length ? (
              <ul className="flex flex-col gap-3.5">
                {view.strengths.map((s) => (
                  <li key={s.skill} className="flex gap-2.5">
                    <Check size={16} {...ICON} className="mt-0.5 shrink-0 text-ink" />
                    <div className="min-w-0">
                      <p className="font-[550] [overflow-wrap:anywhere]">{s.skill}</p>
                      <p className="text-[0.84rem] text-muted [overflow-wrap:anywhere]">{s.line}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[0.88rem] text-muted">We found no resume lines behind your skills yet. Add them on your profile.</p>
            )}
          </section>
          <section aria-labelledby={`${id}-facts`} className="flex min-w-0 flex-col gap-3">
            <h2 id={`${id}-facts`} className="font-sans text-[1.05rem] font-semibold">
              Behind your level
            </h2>
            <dl className="flex flex-col">
              {view.facts.map((f) => (
                <div key={f.key} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 border-b border-line py-2.5 last:border-b-0">
                  <dt className={LABEL}>{f.label}</dt>
                  <dd className="text-[0.88rem] [overflow-wrap:anywhere]">
                    {f.value}
                    {f.quote && <span className="mt-0.5 block text-[0.78rem] text-muted">“{f.quote}”</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-[0.8rem] text-muted">
              Each fact comes from a line in your resume.{" "}
              {resumeId ? (
                <>
                  Fix any of them on{" "}
                  <Link href={`/resume/${resumeId}`} className="underline underline-offset-2">
                    your profile
                  </Link>
                  .
                </>
              ) : (
                "Fix any of them on your profile."
              )}
            </p>
          </section>
        </div>

        <section aria-labelledby={`${id}-skills`} className="flex flex-col gap-3">
          <h2 id={`${id}-skills`} className="flex items-baseline gap-2 font-sans text-[1.05rem] font-semibold">
            Skills we found <span className="font-mono text-[0.74rem] font-normal text-muted">{view.skills.length}</span>
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.86rem]">
            {view.skills.map((s) => (
              <li key={s} className="[overflow-wrap:anywhere]">
                {s}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <aside className="flex min-w-0 flex-col gap-6 lg:border-l lg:border-line lg:pl-7">
        <form
          className="flex flex-col gap-2.5"
          onSubmit={(e) => {
            e.preventDefault();
            void saveTitle(title);
          }}
        >
          <label htmlFor={`${id}-title`} className={LABEL}>
            What do you call your current role?
          </label>
          <div className="flex gap-2">
            <input
              id={`${id}-title`}
              list={`${id}-titles`}
              value={title}
              maxLength={TITLE_LABEL_MAX}
              onChange={(e) => setTitle(e.target.value)}
              disabled={sample}
              placeholder="Type or pick a title"
              className="min-h-11 min-w-0 flex-1 rounded-md border border-line-strong bg-surface px-3 text-[0.88rem] text-ink"
            />
            <button type="submit" disabled={sample || title.trim() === savedTitle} className={PILL} aria-label="Save title">
              <PenLine size={15} {...ICON} />
            </button>
          </div>
          <datalist id={`${id}-titles`}>
            {view.titleOptions.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
          {view.titleChips.length > 0 && !sample && (
            <div className="flex flex-wrap gap-2">
              {view.titleChips.map((t) => (
                <button key={t} type="button" aria-pressed={savedTitle === t} className={CHIP} onClick={() => void saveTitle(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
          <p className="text-[0.8rem] text-muted">A label only. It shows on your profile; it never changes your level.</p>
          <p role="status" className="text-[0.8rem] text-muted">
            {titleNote}
          </p>
        </form>
        {next}
      </aside>
    </section>
  );
}
