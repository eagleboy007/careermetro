import { BadgeCheck, Route, TrainFront } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { Logo } from "@/components/ui/logo";
import { shareCardWords } from "@/lib/share/card";
import { shareCardForPage } from "@/lib/share/card-store";

/*
 * A share card (docs/plans/linkedin-share-plan.md part 2, approved by PM 2 for Milin 2026-12-09): the one public page
 * that shows a member, opt-in, reached only by its 256-bit token. It shows the card's short list and nothing else, is
 * kept out of search (noindex), and answers not-found once the person stops sharing.
 */

const ICON = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

export async function generateMetadata({ params }: PageProps<"/c/[token]">): Promise<Metadata> {
  // Per request: the card is read from the database, and LinkedIn's preview needs its words in the page head.
  await connection();
  const { token } = await params;
  const card = await shareCardForPage(token);
  if (!card) return { title: "Page not found · CareerMetro", robots: { index: false, follow: false } };
  const { title, line } = shareCardWords(card);
  return {
    title: `${title} · CareerMetro`,
    description: line,
    robots: { index: false, follow: false },
    openGraph: { title, description: line, type: "profile", siteName: "CareerMetro" },
  };
}

export default function ShareCardPage({ params }: PageProps<"/c/[token]">) {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-2xl flex-col gap-8 px-4 py-10">
      <Link href="/" aria-label="CareerMetro home" className="w-fit">
        <Logo />
      </Link>
      <Suspense fallback={<p role="status" className="text-sm text-muted">Loading…</p>}>
        <Card params={params} />
      </Suspense>
    </main>
  );
}

async function Card({ params }: { params: PageProps<"/c/[token]">["params"] }) {
  await connection();
  const { token } = await params;
  const card = await shareCardForPage(token);
  if (!card) notFound();
  const { title } = shareCardWords(card);
  return (
    <>
      <section className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">Share card</p>
        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
        <ul className="flex flex-col gap-3 text-[0.95rem]">
          {card.level && (
            <li className="flex items-center gap-2.5">
              <TrainFront {...ICON} className="shrink-0 text-muted" />
              <span>
                Level <b className="font-semibold">{card.level}</b>
              </span>
            </li>
          )}
          {card.skills && (
            <li className="flex items-center gap-2.5">
              <Route {...ICON} className="shrink-0 text-muted" />
              <span>
                Has <b className="font-semibold">{card.skills.have}</b> of the {card.skills.total} skills the role asks for
                {card.skills.proved > 0 && (
                  <>
                    , <b className="font-semibold">{card.skills.proved}</b> proved
                  </>
                )}
              </span>
            </li>
          )}
          {card.verifiedCertificates > 0 && (
            <li className="flex items-center gap-2.5">
              <BadgeCheck {...ICON} className="shrink-0 text-ink" />
              <span>
                <b className="font-semibold">{card.verifiedCertificates}</b> {card.verifiedCertificates === 1 ? "certificate" : "certificates"} verified with Credly
              </span>
            </li>
          )}
        </ul>
        <p className="text-xs text-muted">Proved means the person sent proof that CareerMetro accepted. Shared by {card.firstName}, who can stop sharing at any time.</p>
      </section>
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Map your own next role</h2>
        <p className="text-sm text-muted">Upload your resume to see where you stand, the skills you are missing and a short, free path to close them.</p>
        <Link href="/" className="w-fit text-sm font-medium text-ink underline underline-offset-2">
          Start on CareerMetro
        </Link>
      </section>
    </>
  );
}
