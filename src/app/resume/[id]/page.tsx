import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { LocalTestNotice } from "@/components/resume/local-test-notice";
import { ProfileEditor } from "@/components/resume/profile-editor";
import { ResumeDownload } from "@/components/resume/resume-download";
import { ResumeNotFound } from "@/components/resume/resume-not-found";
import { ProgressRoute } from "@/components/route/progress-route";
import { SiteHeader } from "@/components/site/site-header";
import { SampleResumeNote } from "@/components/ui/sample-tag";
import { resumeName } from "@/lib/account/name";
import { currentAccount } from "@/lib/auth/server";
import { getResumeForOwner } from "@/lib/resume/store";
import { readOwner } from "@/lib/session";

export const metadata: Metadata = { title: "Check your resume · CareerMetro", robots: { index: false } };

async function Review({ params }: { params: Promise<{ id: string }> }) {
  // Per-request data: the resume lookup reads the clock and the session cookie.
  await connection();
  const { id } = await params;
  const owner = await readOwner();
  const resume = owner ? await getResumeForOwner(id, owner) : null;

  if (!resume) return <ResumeNotFound />;
  const named = Boolean(resumeName(owner?.userId ? await currentAccount() : null));
  // "Edit in builder" needs an account: the builder saves as it goes.
  const editable = Boolean(owner?.userId);
  return (
    <div className="flex flex-col gap-6">
      {resume.sample && <SampleResumeNote />}
      {resume.confirmed && (
        <p className="rounded-lg border border-line bg-surface p-4 text-sm">
          You&apos;ve already confirmed this resume.{" "}
          <Link href={`/resume/${resume.resumeId}/stand`} className="font-medium underline underline-offset-2">
            See where you stand
          </Link>{" "}
          or change anything below and confirm again.
        </p>
      )}
      {resume.confirmed && !resume.sample && <ResumeDownload resumeId={resume.resumeId} named={named} editable={editable} />}
      {/* Not confirmed yet: the download appears as soon as "Looks right" saves (FR-20; the builder's review sends people here for it). */}
      {/* The sample has none: a file of it would put a made-up person's work under the person's name. */}
      <ProfileEditor resumeId={resume.resumeId} initial={resume.profile} download={resume.confirmed || resume.sample ? undefined : { named, editable }} />
    </div>
  );
}

export default function ResumePage({ params }: PageProps<"/resume/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-20">
      <SiteHeader />
      <ProgressRoute current="Resume" />
      <section className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold leading-[1.05]">Check what we found</h1>
        <p className="text-muted">Fix anything we got wrong and remove anything that isn&apos;t yours. Then confirm.</p>
      </section>
      <LocalTestNotice />
      <Suspense fallback={<p className="text-sm text-muted">Loading your profile…</p>}>
        <Review params={params} />
      </Suspense>
    </main>
  );
}
