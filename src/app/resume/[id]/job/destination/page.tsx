import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { PostingDestinationForm } from "@/components/gaps/posting-destination";
import { ResumeNotFound } from "@/components/resume/resume-not-found";
import { ProgressRoute } from "@/components/route/progress-route";
import { SiteHeader } from "@/components/site/site-header";
import { allowsPostingDestination } from "@/lib/jobs/posting-destination";
import { shownLevelOf } from "@/lib/jobs/posting-store";
import { getResumeForOwner } from "@/lib/resume/store";
import { readOwner } from "@/lib/session";

export const metadata: Metadata = { title: "Paste a job description · CareerMetro", robots: { index: false } };

async function Form({ params }: { params: Promise<{ id: string }> }) {
  // Per-request data: the resume lookup reads the clock and the session cookie.
  await connection();
  const { id } = await params;
  const owner = await readOwner();
  const resume = owner ? await getResumeForOwner(id, owner) : null;
  if (!owner || !resume) return <ResumeNotFound />;
  const level = await shownLevelOf(resume, owner);
  if (!owner.userId || resume.sample || !allowsPostingDestination(level)) {
    return (
      <p className="rounded-lg border border-line bg-surface p-5 text-sm">
        A job posting becomes your destination from L6 up, on your own resume.{" "}
        <Link href={`/resume/${id}/role/other`} className="font-medium underline underline-offset-2">
          Check a job posting against a role instead
        </Link>
      </p>
    );
  }
  return <PostingDestinationForm resumeId={id} />;
}

/**
 * C26 part 5 (docs/plans/signup-levels-plan.md section 7): "Paste a job description" on Where next? at L6 and up. The
 * posting is read like any job check, then its page offers "Make this my destination".
 */
export default function PostingDestinationPage({ params }: PageProps<"/resume/[id]/job/destination">) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-20">
      <SiteHeader />
      <ProgressRoute current="Gaps" />
      <section className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold leading-[1.05]">Paste the job you want</h1>
        <p className="text-muted">
          At your level, a real job can be your destination. We read the skills it asks for and draw your line to it. We keep the company, the job
          title and the skills, never the posting itself.
        </p>
      </section>
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <Form params={params} />
      </Suspense>
    </main>
  );
}
