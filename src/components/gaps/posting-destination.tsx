"use client";

import { Target } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { choosePostingDestination } from "@/app/resume/[id]/job/destination/actions";
import { JobPostingForm } from "./job-posting-form";

const ICON = { strokeWidth: 1.75, "aria-hidden": true } as const;
const OFFLINE = "That didn't go through. Check your connection and try again.";

/** C26 part 5: the posting form for a job that may become the destination. Once read, its page opens. `demo`: /design. */
export function PostingDestinationForm({ resumeId, demo = false }: { resumeId: string; demo?: boolean }) {
  const router = useRouter();
  const [opening, startOpening] = useTransition();
  return (
    <JobPostingForm
      resumeId={resumeId}
      roleSlug={null}
      endpoint="/api/job-checks/destination"
      submitLabel="Read this job"
      busy={opening}
      demo={demo}
      doneMessage={() => "Read. Opening your gaps for this job…"}
      onSaved={({ id }) => startOpening(() => router.push(`/resume/${resumeId}/job/destination/${id}`))}
    />
  );
}

/**
 * C26 part 5: "Make this my destination" for a pasted job, with the closest role its jobs, market and practice follow
 * (changeable to any role at the level or one step up). `current`: it is the destination already. `demo`: /design.
 */
export function MakePostingDestination({
  checkId,
  roleSlug,
  choices,
  current,
  demo = false,
}: {
  checkId: string;
  roleSlug: string | null;
  choices: { slug: string; title: string }[];
  current: boolean;
  demo?: boolean;
}) {
  const id = useId();
  const [slug, setSlug] = useState(roleSlug ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const choose = () => {
    if (pending || demo) return;
    if (!slug) return setError("Pick the role your jobs and practice should follow first.");
    setError(null);
    start(async () => {
      // On success the action opens the Map, so only a refusal comes back.
      const r = await choosePostingDestination(checkId, slug === roleSlug ? null : slug).catch(() => ({ error: OFFLINE }));
      if (r) setError(r.error);
    });
  };
  return (
    <section aria-labelledby={`${id}-h`} className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4">
      <h2 id={`${id}-h`} className="flex items-center gap-2 font-sans text-base font-semibold">
        <Target size={18} {...ICON} />
        {current ? "This job is your destination" : "Make this job your destination"}
      </h2>
      <p className="text-sm text-muted">
        Your line runs to this job: its skills that your resume doesn&apos;t show yet become your goals. Jobs, market and practice follow the role
        closest to it.
      </p>
      <label htmlFor={`${id}-role`} className="text-[0.82rem] font-semibold">
        Closest role
      </label>
      <select
        id={`${id}-role`}
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        className="min-h-11 rounded-md border border-line-strong bg-surface px-3 text-sm text-ink"
      >
        {!slug && <option value="">Pick a role</option>}
        {choices.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.title}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={choose}
        aria-disabled={pending || undefined}
        className="inline-flex min-h-11 items-center justify-center self-start rounded-full bg-ink px-4 text-sm font-medium text-bg hover:opacity-90 aria-disabled:opacity-60"
      >
        {pending ? "Drawing your line…" : current ? "Update my destination" : "Make this my destination"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-bad">
          {error}
        </p>
      )}
    </section>
  );
}
