"use client";

import { ArrowRight, Clock, FileText, Route } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { actionFailed, readApiReply } from "@/lib/api-reply";
import type { NearRole } from "@/lib/levels/near";

const ICON = { strokeWidth: 1.75, "aria-hidden": true } as const;
const CHOICE =
  "flex w-full min-w-0 items-start gap-3 rounded-lg border border-line bg-surface px-4 py-3.5 text-left hover:bg-surface-2 disabled:opacity-60 aria-expanded:border-ink";
const ROLE = "flex w-full min-w-0 items-center justify-between gap-3 rounded-md border border-line bg-surface px-3 py-2.5 text-left hover:bg-surface-2 disabled:opacity-60";

/**
 * C26 Where next? on Where you stand (docs/plans/signup-levels-plan.md section 5): paste a job description, pick from
 * roles near the level (3 at the level, 3 one step up, each with its reason, no percentages), or decide later. Every
 * choice first confirms the profile as it was read, as "Looks right" does. Without a resume id (/design) nothing is saved.
 */
/** `pasteHref`: where "Paste a job description" goes (the destination page from L6 up, C26 part 5); the check otherwise. */
export function WhereNext({ resumeId, atLevel, oneUp, level, pasteHref }: { resumeId?: string; atLevel: NearRole[]; oneUp: NearRole[]; level: string; pasteHref?: string }) {
  const id = useId();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function go(key: string, href: string) {
    if (!resumeId || busy) return;
    setBusy(key);
    setError(null);
    try {
      const res = await fetch(`/api/resume/${resumeId}/confirm`, { method: "POST" });
      const data = await readApiReply(res);
      if (data.ok) {
        router.push(href);
        return;
      }
      setError(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setError(actionFailed());
    }
    setBusy(null);
  }

  const role = (r: NearRole) => (
    <li key={r.slug}>
      <button type="button" className={ROLE} disabled={busy !== null} onClick={() => go(r.slug, `/resume/${resumeId}/gaps/${r.slug}`)}>
        <span className="min-w-0">
          <span className="flex flex-wrap items-baseline gap-2">
            <b className="font-[550] [overflow-wrap:anywhere]">{r.title}</b>
            <span className="font-mono text-[0.68rem] text-muted">{r.level}</span>
          </span>
          <span className="block text-[0.8rem] text-muted">{r.reason}</span>
        </span>
        <ArrowRight size={16} {...ICON} className="shrink-0 text-muted" />
      </button>
    </li>
  );

  return (
    <section aria-labelledby={`${id}-h`} id="where-next" className="flex flex-col gap-3">
      <h2 id={`${id}-h`} className="font-sans text-[1.05rem] font-semibold">
        Where next?
      </h2>
      <button type="button" className={CHOICE} disabled={busy !== null} onClick={() => go("paste", pasteHref ?? `/resume/${resumeId}/role/other`)}>
        <FileText size={18} {...ICON} className="mt-0.5 shrink-0" />
        <span className="min-w-0 flex-1">
          <b className="block font-[550]">Paste a job description</b>
          <span className="text-[0.8rem] text-muted">A role you have your eye on. We read it and draw your line to it.</span>
        </span>
        <ArrowRight size={16} {...ICON} className="mt-0.5 shrink-0 text-muted" />
      </button>
      <button type="button" className={CHOICE} aria-expanded={open} aria-controls={`${id}-roles`} onClick={() => setOpen((o) => !o)}>
        <Route size={18} {...ICON} className="mt-0.5 shrink-0" />
        <span className="min-w-0 flex-1">
          <b className="block font-[550]">Pick from roles near your level</b>
          <span className="text-[0.8rem] text-muted">
            {oneUp.length ? "At your level and one step up, each with the reason it fits." : "At your level, each with the reason it fits."}
          </span>
        </span>
        <ArrowRight size={16} {...ICON} className={`mt-0.5 shrink-0 text-muted ${open ? "rotate-90" : ""}`} />
      </button>
      <div id={`${id}-roles`} hidden={!open} className="flex flex-col gap-3">
        {atLevel.length + oneUp.length === 0 ? (
          <p className="text-[0.84rem] text-muted">We found no roles near {level} that your resume already shows part of. See all roles instead.</p>
        ) : (
          <>
            {atLevel.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">At your level</h3>
                <ul className="flex flex-col gap-1.5">{atLevel.map(role)}</ul>
              </div>
            )}
            {oneUp.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">One step up</h3>
                <ul className="flex flex-col gap-1.5">{oneUp.map(role)}</ul>
              </div>
            )}
          </>
        )}
        <button
          type="button"
          disabled={busy !== null}
          onClick={() => go("all", `/resume/${resumeId}/role`)}
          className="self-start text-[0.84rem] font-[550] text-ink underline underline-offset-2"
        >
          See all roles
        </button>
      </div>
      <button type="button" className={`${CHOICE} border-dashed`} disabled={busy !== null} onClick={() => go("later", "/today")}>
        <Clock size={18} {...ICON} className="mt-0.5 shrink-0" />
        <span className="min-w-0 flex-1">
          <b className="block font-[550]">Decide later</b>
          <span className="text-[0.8rem] text-muted">Everything else works now. Today reminds you until you choose.</span>
        </span>
        <ArrowRight size={16} {...ICON} className="mt-0.5 shrink-0 text-muted" />
      </button>
      {error && (
        <p role="alert" className="text-[0.84rem] text-ink">
          {error}
        </p>
      )}
    </section>
  );
}
