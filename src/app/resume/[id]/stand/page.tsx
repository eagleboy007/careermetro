import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { WhereYouStand } from "@/components/levels/where-you-stand";
import { ResumeNotFound } from "@/components/resume/resume-not-found";
import { SiteHeader } from "@/components/site/site-header";
import { SampleResumeNote } from "@/components/ui/sample-tag";
import { resumeName } from "@/lib/account/name";
import { currentAccount } from "@/lib/auth/server";
import { buildStandView, levelNames } from "@/lib/levels/stand";
import { stepDateText } from "@/lib/levels/step-date";
import { getStandState } from "@/lib/levels/store";
import { getResumeForOwner } from "@/lib/resume/store";
import { readOwner } from "@/lib/session";

export const metadata: Metadata = { title: "Where you stand · CareerMetro", robots: { index: false } };

async function Stand({ params }: { params: Promise<{ id: string }> }) {
  // Per-request data: the resume lookup reads the clock and the session cookie.
  await connection();
  const { id } = await params;
  const owner = await readOwner();
  const [resume, state] = owner ? await Promise.all([getResumeForOwner(id, owner), getStandState(id, owner)]) : [null, null];
  if (!resume || !state) return <ResumeNotFound />;
  const name = owner?.userId ? resumeName(await currentAccount()) : null;
  const view = buildStandView(resume.profile, state, new Date());
  // Until Where next arrives (C26 part 4), the next step is the existing check and role steps.
  const next = (
    <div className="flex flex-col gap-2">
      <h2 className="font-sans text-[1.05rem] font-semibold">Where next?</h2>
      <Link
        href={resume.confirmed ? `/resume/${id}/role` : `/resume/${id}`}
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-4 text-[0.88rem] font-[550] text-bg hover:opacity-90"
      >
        {resume.confirmed ? "Pick a role" : "Check your resume"}
      </Link>
    </div>
  );
  return (
    <div className="flex flex-col gap-4">
      {resume.sample && <SampleResumeNote />}
      <WhereYouStand
        view={view}
        name={name}
        resumeId={id}
        sample={resume.sample}
        levelNames={levelNames()}
        steppedAtText={view.steppedAt ? stepDateText(view.steppedAt) : null}
        next={next}
      />
    </div>
  );
}

/** C26 Where you stand (docs/plans/signup-levels-plan.md section 5): the level from the resume, before any target role. */
export default function StandPage({ params }: PageProps<"/resume/[id]/stand">) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-20">
      <SiteHeader />
      <Suspense fallback={<p className="text-sm text-muted">Working out where you stand…</p>}>
        <Stand params={params} />
      </Suspense>
    </main>
  );
}
