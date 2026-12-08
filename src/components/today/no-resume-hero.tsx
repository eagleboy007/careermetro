import { ArrowRight, BriefcaseBusiness, Map as MapIcon, MessagesSquare, Route, Target, User } from "lucide-react";
import Link from "next/link";
import { pasteJobHref } from "@/lib/jobs/posting-level";
import type { ReactNode } from "react";

/** Before the resume: what is open without one. Junction comes in a later build step, so it has no link yet. */
export function WhileYouDecide() {
  const items: { Icon: typeof User; title: string; detail: string; href?: string }[] = [
    { Icon: MessagesSquare, title: "Read Junction", detail: "Questions and wins from people on the same roles." },
    { Icon: MapIcon, title: "Explore role lines", detail: "See the goals other roles take, before you pick yours.", href: "/roles" },
    { Icon: User, title: "Set up your profile", detail: "Status and interests now; skills fill in from your resume.", href: "/me" },
  ];
  return (
    <section
      aria-label="While you decide"
      className="flex min-w-0 flex-col gap-3.5 rounded-[18px] border border-line bg-surface p-4 md:rounded-[20px] md:px-[22px] md:py-5"
    >
      <h3 className="text-[1.08rem] font-semibold tracking-[-0.01em]">While you decide</h3>
      <p className="text-[0.9rem] text-muted">Everything except your own line works without a resume.</p>
      <ul className="flex flex-col gap-3 text-[0.86rem]">
        {items.map(({ Icon, title, detail, href }) => (
          <li key={title} className="flex items-start gap-2.5">
            <Icon size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
            <span>
              <b className="block font-semibold">
                {href ? (
                  <Link href={href} className="underline underline-offset-2 hover:text-muted">
                    {title}
                  </Link>
                ) : (
                  <>
                    {title} <span className="font-mono text-[0.62rem] font-normal uppercase text-muted">· soon</span>
                  </>
                )}
              </b>
              <small className="text-[0.8rem] text-muted">{detail}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Signed up, no resume yet: the line starts with the resume. `upload` is the upload form for the page it sits on. */
export function NoResumeHero({ name, upload, unfinishedHref }: { name: string; upload: ReactNode; unfinishedHref?: string | null }) {
  return (
    <section aria-label="Add your resume" className="grid gap-7 overflow-hidden rounded-[24px] border border-line bg-surface px-4 py-5 md:grid-cols-[minmax(0,1fr)_300px] md:px-7 md:py-6">
      <div className="flex min-w-0 flex-col gap-4">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-muted">Signed up · one step left</span>
        <h2 className="text-[clamp(1.6rem,3.2vw,2.3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {name ? `Hi ${name}.` : "Hi."} Your line starts with <em className="not-italic text-accent">your resume.</em>
        </h2>
        <p className="max-w-[54ch] text-[0.95rem] text-muted">
          Upload it and in under a minute you see which skills you already have for the role, which are missing, and a goal for each
          gap, with pitstops to fill it.
        </p>
        {unfinishedHref && (
          <Link href={unfinishedHref} className="inline-flex items-center gap-1 text-[0.9rem] font-semibold underline-offset-2 hover:underline">
            You already uploaded one. Finish checking it
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        )}
        {upload}
      </div>
      <div className="flex min-w-0 flex-col gap-3.5 border-t border-line pt-4 md:border-l md:border-t-0 md:pl-7 md:pt-0">
        <h3 className="text-base font-semibold">Help in your journey to reach your destination</h3>
        <ul className="flex flex-col gap-3 text-[0.86rem]">
          <Get Icon={Target} title="Gaps with evidence" detail="Each gap quotes the line in your resume it came from." />
          <Get Icon={Route} title="A goal for each gap" detail="Free courses get you ready; proof fills the gap." />
          <Get Icon={BriefcaseBusiness} title="Roles you are getting closer to" detail="From public job boards and posts you paste." />
        </ul>
      </div>
    </section>
  );
}

function Get({ Icon, title, detail }: { Icon: typeof Route; title: string; detail: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <Icon size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
      <span>
        <b className="block font-semibold">{title}</b>
        <small className="text-[0.8rem] text-muted">{detail}</small>
      </span>
    </li>
  );
}

/** What Today knows when the person chose "Decide later" on Where you stand (C26). */
export type DestinationPrompt = { level: string; levelName: string; titleLabel: string | null; resumeId: string };

/**
 * C26 Returning, no destination (handoff section 4): the resume is read but no line is drawn yet. The level and title
 * label, and the two ways to choose: roles near the level or a pasted job description, both on Where you stand.
 */
export function SetDestinationCard({ destination }: { destination: DestinationPrompt }) {
  const stand = `/resume/${destination.resumeId}/stand`;
  return (
    <section aria-labelledby="set-destination" className="flex min-w-0 flex-col gap-3.5 rounded-[18px] border border-line bg-surface p-4 md:rounded-[20px] md:px-[22px] md:py-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="set-destination" className="flex items-center gap-2 text-[1.08rem] font-semibold tracking-[-0.01em]">
          <Target size={18} strokeWidth={1.75} aria-hidden="true" />
          Set your destination
        </h2>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-muted">No line yet</span>
      </div>
      <p className="text-[0.92rem] text-muted">
        You stand at{" "}
        <b className="font-semibold text-ink">
          {destination.level} · {destination.levelName}
        </b>
        {destination.titleLabel ? `, ${destination.titleLabel}` : ""}. Your line, goals and departures appear once you pick where to go.
      </p>
      <div className="flex flex-wrap gap-2">
        <Link href={`${stand}#where-next`} className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-[0.86rem] font-[550] text-on-accent hover:opacity-90">
          See roles near your level
        </Link>
        <Link href={pasteJobHref(destination.resumeId, destination.level)} className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-surface px-4 text-[0.86rem] font-[550] text-ink hover:bg-surface-2">
          Paste a job description
        </Link>
      </div>
    </section>
  );
}
