"use client";

import { PencilLine } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { editInBuilder } from "@/app/(app)/builder/actions";

const ICON = { strokeWidth: 1.75, "aria-hidden": true } as const;
const OFFLINE = "That didn't go through. Check your connection and try again.";
const pill = "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-surface-2 aria-disabled:opacity-60";

/**
 * "Edit in builder" next to Download (docs/plans/edit-resume-plan.md): opens this confirmed resume in Build your
 * resume with every section filled from it. Saved builder answers are never replaced without a press on the inline
 * choice; keeping them is the quiet option. `demo` does nothing (/design).
 */
export function EditInBuilder({ resumeId, demo = false }: { resumeId: string; demo?: boolean }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [focusTick, setFocusTick] = useState(0);
  const choiceRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (focusTick) choiceRef.current?.focus();
  }, [focusTick]);

  const run = (replace: boolean) => {
    if (pending || demo) return;
    setError(null);
    start(async () => {
      // On success the action sends the browser to the builder, so only a refusal comes back.
      const r = await editInBuilder(resumeId, replace).catch(() => ({ error: OFFLINE }));
      if (!r) return;
      if ("hasDraft" in r) {
        setAsking(true);
        setFocusTick((n) => n + 1);
      } else setError(r.error);
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {!asking && (
        <button type="button" className={pill} aria-disabled={pending || undefined} onClick={() => run(false)}>
          <PencilLine {...ICON} size={16} />
          {pending ? "Opening…" : "Edit in builder"}
        </button>
      )}
      {asking && (
        <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface-2 p-3" data-edit-choice>
          <p ref={choiceRef} tabIndex={-1} className="text-sm outline-none">
            You already have answers saved in Build your resume. Fill it from this resume instead?
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={pill} aria-disabled={pending || undefined} onClick={() => run(true)}>
              {pending ? "Opening…" : "Replace your saved answers with this resume"}
            </button>
            <Link href="/builder" prefetch={false} className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted hover:text-ink">
              Keep my saved answers
            </Link>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-bad">
          {error}
        </p>
      )}
    </div>
  );
}
