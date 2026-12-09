import { Building2, Download, KeyRound, Lock, Mail, ShieldCheck, Trash2, User } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { SignInMethod } from "@/lib/account/store";
import type { DiscoveryActions, DiscoveryView } from "@/lib/corporate/find-types";
import type { PlanView } from "@/lib/schemas";
import { SettingsJobSearch } from "@/components/job-search/settings-job-search";
import { BlockedPeople, type BlockedPersonLine } from "./blocked-people";
import { CompanyDiscovery } from "./company-discovery";
import { FindMeSwitch } from "./find-me-switch";
import { MapShareSwitch, type MapShareAction } from "./map-share-switch";
import { BasicsForm } from "./basics-form";
import { DeleteAccount } from "./delete-account";
import { PlanCard, type PlanActions } from "./plan-card";
import { ProfileLinkFields } from "./profile-link-fields";
import { SettingsDraft, type SettingsDraftValues } from "./settings-draft";
import { LocationFields, NotificationFields, PayFields, PrivacyFields, WhoSeesWhat } from "./settings-fields";
import { SettingsNav } from "./settings-nav";
import { ShareFromPhone } from "./share-from-phone";

export type SettingsData = {
  firstName: string;
  lastName: string;
  email: string;
  emailVerified: boolean;
  method: SignInMethod | null;
  /** False on example data: nothing can be saved, downloaded or deleted. */
  editable: boolean;
  /** True once the account has a name: it is shown, never edited here (Milin, 2026-10-12). */
  nameLocked: boolean;
  /** Part 2: username, headline, pay (as typed), privacy and notifications, as saved. */
  draft: SettingsDraftValues;
  /** When the username can next change ("12 Nov 2026"), or null when it can change now. */
  usernameLockedUntil: string | null;
  /** Companies that viewed the profile in the last 30 days, and companies blocked (pending item 19). */
  discovery: DiscoveryView;
  /** Network's "Let people find me", saved apart from the draft (handoff 12j). */
  peopleCanFind: boolean;
  /** "Show my pitstop on the map" (On your line, C13), saved apart from the draft, at once. Off by default. */
  showOnMap: boolean;
  /** People this person blocked on Network or in the Inbox, newest first (gap list item 34). */
  blockedPeople: BlockedPersonLine[];
  /** Elite, free in the beta (FR-50): saved apart from the draft, at once. */
  plan: PlanView;
  /** True while gaps are shared with connections only (the default for new accounts). */
};

const ICON = { size: 16, strokeWidth: 1.75, "aria-hidden": true } as const;

export const SETTINGS_SECTIONS = [
  { id: "acc-plan", label: "Your plan" },
  { id: "acc-basics", label: "Profile basics" },
  { id: "acc-signin", label: "Email and sign-in" },
  { id: "acc-pay", label: "Pay and location" },
  { id: "acc-privacy", label: "Privacy" },
  { id: "acc-notif", label: "Notifications" },
  { id: "acc-company", label: "Company" },
  { id: "acc-share", label: "Add from your phone" },
  { id: "acc-data", label: "Your data" },
] as const;

const ghostSm = "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[0.8rem] font-medium text-ink hover:bg-surface-2";

/**
 * Account settings (handoff 12c, prototype v32). Part 1: name, the locked sign-in email, how the person signs in,
 * download and delete. Part 2 (dev/account-settings-plan.md): Your plan (Elite's switch, FR-50), username and headline, private
 * pay, privacy and stored-only notifications, saved together from one sticky bar. Photo, two-step verification and
 * signed-in devices wait on storage and the full sign-in.
 */
export function SettingsView({
  data,
  discoveryActions,
  findMe,
  mapShare,
  unblockPerson,
  planActions,
  jobSearch,
  weekly,
  digest,
  shareCard,
}: {
  data: SettingsData;
  discoveryActions?: DiscoveryActions;
  findMe?: (on: boolean) => Promise<string | null>;
  /** Saves "Show my pitstop on the map"; example data without it. */
  mapShare?: MapShareAction;
  unblockPerson?: (id: string) => Promise<string | null>;
  planActions?: PlanActions;
  /** "Looking for a job" and the notice period (SettingsJobSearch); example data without it. */
  jobSearch?: ReactNode;
  /** The weekly My jobs email's "See this week's" preview (WeeklyPreview), under its switch. */
  weekly?: ReactNode;
  /** "Send me this week's events" (EventsDigestSwitch, Timetable PR 5), saved apart from the draft; example data without it. */
  digest?: ReactNode;
  /** The share card for "Post on LinkedIn" (ShareCardControl), with Stop sharing; left out on example data. */
  shareCard?: ReactNode;
}) {
  return (
    <div className="-mx-4 -mt-6 grid min-[760px]:grid-cols-[220px_minmax(0,1fr)]">
      <SettingsNav sections={SETTINGS_SECTIONS} />
      <div className="flex min-w-0 max-w-[820px] flex-col gap-[18px] px-[14px] pb-24 pt-4 min-[760px]:px-7 min-[760px]:pt-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-[1.7rem] font-semibold leading-[1.1]">Account settings</h1>
            <p className="mt-1 text-[0.92rem] text-muted">Your details, sign-in and privacy. Only you see this page.</p>
          </div>
          <Link href="/me" className={ghostSm}>
            <User {...ICON} />
            Your profile
          </Link>
        </div>

        {!data.editable && (
          <p className="rounded-md bg-surface-2 px-3.5 py-2 text-[0.8rem] text-muted">Preview with example data. Sign in to change your own settings.</p>
        )}

        <SettingsDraft initial={data.draft} editable={data.editable}>
        <Section id="acc-plan" title="Your plan" chip={data.plan.elite ? "Elite · free in the beta" : "Free · beta"}>
          <PlanCard plan={data.plan} actions={data.editable ? planActions : undefined} />
        </Section>

        <Section id="acc-basics" title="Profile basics" tag="shown on your profile">
          <BasicsForm firstName={data.firstName} lastName={data.lastName} editable={data.editable && !data.nameLocked} locked={data.nameLocked} />
          <div className="grid gap-x-4 gap-y-3.5 min-[760px]:grid-cols-2">
            <ProfileLinkFields lockedUntil={data.usernameLockedUntil} />
          </div>
        </Section>

        <Section id="acc-signin" title="Email and sign-in" tag="private">
          <div className="flex flex-col gap-1.5">
            <span className="text-[0.82rem] font-semibold">Email</span>
            <div className="flex flex-wrap items-center gap-2.5 rounded-md border border-dashed border-line bg-surface-2 px-3 py-[9px] text-[0.9rem]">
              <Lock {...ICON} className="text-muted" />
              <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{data.email}</span>
              {data.emailVerified && <Chip>Verified</Chip>}
            </div>
            <small className="text-[0.78rem] text-muted">This is how you sign in, so it can&apos;t be changed. It is never shown to other people or companies.</small>
          </div>
          <List>
            <Item icon={data.method === "google" ? <User {...ICON} /> : data.method === "test" ? <KeyRound {...ICON} /> : <Mail {...ICON} />} {...signInRow(data)} action={<Chip>Connected</Chip>} />
            <Item
              icon={<ShieldCheck {...ICON} />}
              title="Two-step verification and signed-in devices"
              detail="Come with the full sign-in. Until then there is nothing to set up here."
              action={<Chip>Soon</Chip>}
            />
          </List>
        </Section>

        {/* Handoff 12c, v44 gap item 36: pay, Current city (moved here from Profile basics) and Open to work in. */}
        <Section id="acc-pay" title="Pay and location" tag="pay is private">
          <PayFields />
          <LocationFields />
          <div id="acc-job-search" className="scroll-mt-20">
            {jobSearch ?? <SettingsJobSearch view={{ on: true, noticeDays: 30, resignedOn: null }} today="2026-10-20" />}
          </div>
        </Section>

        <Section id="acc-privacy" title="Privacy">
          <PrivacyFields />
          <FindMeSwitch initial={data.peopleCanFind} action={data.editable ? findMe : undefined} />
          <MapShareSwitch initial={data.showOnMap} action={data.editable ? mapShare : undefined} legend />
          {shareCard && (
            <div className="flex flex-col gap-1">
              <p className="text-[0.9rem] font-semibold">Share card</p>
              <p className="text-[0.8rem] text-muted">One public page for posting on LinkedIn. Stop sharing deletes it, and sharing again makes a new link.</p>
              {shareCard}
            </div>
          )}
          <WhoSeesWhat />
          <BlockedPeople people={data.blockedPeople} unblock={data.editable ? unblockPerson : undefined} />
          <CompanyDiscovery data={data.discovery} actions={data.editable ? discoveryActions : undefined} />
        </Section>

        <Section id="acc-notif" title="Notifications">
          <NotificationFields weekly={weekly} digest={digest} />
        </Section>

        <Section id="acc-company" title="Company" tag="for employers">
          <List>
            <Item
              icon={<Building2 {...ICON} />}
              title="Set up your company"
              detail="Hire on CareerMetro with your work email. You become the company's first Recruiter admin; your own account stays private."
              action={
                <Link href="/corporate/new" className={ghostSm}>
                  Set up
                </Link>
              }
            />
            <Item
              icon={<KeyRound {...ICON} />}
              title="Corporate"
              detail="Your company role, or confirm one a Recruiter admin gave you."
              action={
                <Link href="/corporate" className={ghostSm}>
                  Open
                </Link>
              }
            />
          </List>
        </Section>

        <Section id="acc-share" title="Add from your phone">
          <ShareFromPhone />
        </Section>

        <Section id="acc-data" title="Your data">
          <List>
            <Item
              icon={<Download {...ICON} />}
              title="Download your data"
              detail="Your account, resume profiles, gap results, paths, goals, proofs, ride days, messages, company roles, settings and pay in one file. Your original resume file is never kept, so it isn't included."
              action={
                data.editable ? (
                  <a href="/api/account/export" download className={ghostSm}>
                    Download
                  </a>
                ) : (
                  <button type="button" disabled className={`${ghostSm} disabled:opacity-60`}>
                    Download
                  </button>
                )
              }
            />
            <DeleteAccount editable={data.editable} icon={<Trash2 {...ICON} />} />
          </List>
        </Section>
        </SettingsDraft>
      </div>
    </div>
  );
}

function signInRow(data: SettingsData): { title: string; detail: string } {
  if (data.method === "google") return { title: "Google", detail: `Signed in with Google as ${data.email}` };
  if (data.method === "test") return { title: "Test sign-in", detail: "A stand-in sign-in on preview links, until the real one is set up." };
  return { title: "Emailed code", detail: `We email a 6-digit code to ${data.email} each time you sign in. There is no password to remember.` };
}

function Section({ id, title, tag, chip, children }: { id: string; title: string; tag?: string; chip?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="flex scroll-mt-20 flex-col gap-4 rounded-lg border border-line bg-surface p-4 min-[760px]:p-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <h2 id={`${id}-h`} className="mr-auto text-[1.1rem] font-semibold">
          {title}
        </h2>
        {tag && <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-muted">{tag}</span>}
        {chip && <Chip>{chip}</Chip>}
      </div>
      {children}
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-[14px] border border-line">{children}</ul>;
}

function Item({ icon, title, detail, action }: { icon: ReactNode; title: string; detail: string; action: ReactNode }) {
  return (
    <li className="grid grid-cols-[30px_minmax(0,1fr)] items-center gap-3 px-3.5 py-3 min-[760px]:grid-cols-[34px_minmax(0,1fr)_auto]">
      <span className="grid size-[30px] place-items-center rounded-[10px] bg-surface-2 min-[760px]:size-[34px]">{icon}</span>
      <div className="min-w-0">
        <b className="text-[0.9rem] font-semibold">{title}</b>
        <small className="block text-[0.78rem] text-muted">{detail}</small>
      </div>
      <div className="col-start-2 justify-self-start min-[760px]:col-start-3">{action}</div>
    </li>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-medium text-muted">{children}</span>;
}
