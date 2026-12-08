import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { CoveredSkills } from "@/components/gaps/covered-skills";
import { MakePostingDestination } from "@/components/gaps/posting-destination";
import { UnknownSkills } from "@/components/gaps/stand-in-note";
import { GapCard } from "@/components/route/gap-card";
import { ProgressRoute } from "@/components/route/progress-route";
import { ReadinessCard } from "@/components/route/readiness-card";
import { SiteHeader } from "@/components/site/site-header";
import { SHOWN_GAPS } from "@/lib/gaps/analysis";
import { postingForPage } from "@/lib/jobs/posting-store";
import { errorFields, logEvent } from "@/lib/log";
import { readOwner } from "@/lib/session";

export const metadata: Metadata = { title: "Your gaps for this job · CareerMetro", robots: { index: false } };

async function PostingGaps({ params }: { params: Promise<{ id: string; checkId: string }> }) {
  // Per-request data: the lookup reads the clock and the session cookie.
  await connection();
  const { id, checkId } = await params;
  const owner = await readOwner();
  let page: Awaited<ReturnType<typeof postingForPage>>;
  try {
    page = owner ? await postingForPage(id, checkId, owner) : null;
  } catch (error) {
    logEvent("error", "posting_page_failed", { route: "/resume/[id]/job/destination/[checkId]", ...errorFields(error) });
    return (
      <p role="alert" className="rounded-lg border border-line bg-surface p-5 text-sm">
        We couldn&apos;t work out your gaps for this job just now. Please reload the page in a minute.
      </p>
    );
  }
  if (!page) {
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
        <p className="font-semibold">We couldn&apos;t find this job.</p>
        <Link href={`/resume/${id}/stand`} className="text-sm font-medium underline underline-offset-2">
          Back to where you stand
        </Link>
      </div>
    );
  }
  const { view } = page;
  const top = view.gaps.slice(0, SHOWN_GAPS);
  const rest = view.gaps.slice(SHOWN_GAPS);
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <p className="break-words font-mono text-xs uppercase tracking-wider text-muted">
          {view.title} at {view.company}
        </p>
        <h1 className="text-4xl font-semibold leading-[1.05]">Your gaps for this job</h1>
      </section>
      {page.allowed ? (
        <MakePostingDestination checkId={view.id} roleSlug={page.roleSlug} choices={page.choices} current={page.current} />
      ) : (
        <p className="rounded-lg border border-line bg-surface p-4 text-sm text-muted">A job posting becomes your destination from L6 up, on your own resume.</p>
      )}
      <ReadinessCard readiness={view.readiness} />
      {view.gaps.length > 0 && (
        <section className="flex flex-col gap-3" aria-label="Your gaps">
          <h2 className="font-sans text-lg font-semibold tracking-normal">
            {top.length === 1 ? "The gap to close" : `The ${top.length} gaps that matter most`}
          </h2>
          {top.map((g) => (
            <GapCard key={g.skillId} gap={g} />
          ))}
          {rest.length > 0 && (
            <details className="group rounded-lg border border-line bg-surface">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {rest.length === 1 ? "1 more gap" : `${rest.length} more gaps`}
                <ChevronDown size={18} strokeWidth={1.75} className="shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="flex flex-col gap-3 px-4 pb-4">
                {rest.map((g) => (
                  <GapCard key={g.skillId} gap={g} />
                ))}
              </div>
            </details>
          )}
        </section>
      )}
      <CoveredSkills title="Skills your resume already shows" skills={view.met} />
      <CoveredSkills title="Good to have" skills={view.goodToHave} />
      <UnknownSkills names={view.unknown} />
    </div>
  );
}

/** C26 part 5: a pasted job's gaps, with "Make this my destination" from L6 up (docs/plans/signup-levels-plan.md section 7). */
export default function PostingGapsPage({ params }: PageProps<"/resume/[id]/job/destination/[checkId]">) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-20">
      <SiteHeader />
      <ProgressRoute current="Gaps" />
      <Suspense fallback={<p className="text-sm text-muted">Working out your gaps…</p>}>
        <PostingGaps params={params} />
      </Suspense>
    </main>
  );
}
