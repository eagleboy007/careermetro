import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { GRIEVANCE_OFFICER } from "@/lib/grievance";
import { junctionEnabled } from "@/lib/preview";
import { JUNCTION_DELETED_KEEP_DAYS, REMOVAL_KEEP_DAYS } from "@/lib/legal-timings";

export const metadata: Metadata = { title: "Privacy · CareerMetro", robots: { index: false } };

/*
 * The privacy notice (DPDP Act 2023; REQUIREMENTS SEC-1, SEC-3, SEC-4; launch-readiness (b) 8 and (c) 4). Drafted by
 * Development 2026-10-15 from what the app actually stores; every retention period here matches the code that enforces
 * it (src/app/api/cron/cleanup/route.ts). A draft until Milin's legal adviser approves it, so it sits behind the preview
 * gate in src/proxy.ts. Change this page whenever what we store changes.
 *
 * For the legal adviser (launch-readiness (b) 8): confirm Anthropic's commercial terms on training before the line in
 * "Our AI provider" ships; confirm Supabase's encryption at rest and region in its DPA; confirm the minimum age.
 *
 * The Junction section (FR-61, docs/plans/junction-plan.md section 2.8) is a draft for the lawyer, shown only while
 * JUNCTION_ENABLED is "1". Its periods come from src/lib/legal-timings.ts, as the cleanup enforces them.
 */

const a = "underline underline-offset-2";

const sections: (LegalSection & { junctionOnly?: true })[] = [
  {
    id: "who",
    heading: "Who we are",
    body: (
      <p>
        CareerMetro helps job seekers in India see which skills a target role asks for, which of them their resume shows, and what to learn next. We decide
        why and how your data is used, so under the Digital Personal Data Protection Act, 2023 we are the data fiduciary.
      </p>
    ),
  },
  {
    id: "what",
    heading: "What we keep, and why",
    body: (
      <ul>
        <li>
          <strong>Your account:</strong> your name, email address, the username and headline you choose, and your settings. We use them to sign you in and to
          show your profile.
        </li>
        <li>
          <strong>Your resume:</strong> we read the file while you upload it and keep what we read from it (your jobs, dates, education, skills and the
          lines under each job) so you can check and edit it. We don&apos;t keep the file itself. We keep a one-way code made from the name on the resume, so
          we can check that the resume is yours, but we never keep the name.
        </li>
        <li>
          <strong>Your gaps, goals and path:</strong> the skills a role asks for, how your resume compares, the goals you set, and the proof you add
          (exam results, certificates and Credly badges). A certificate&apos;s credential number is kept only as a one-way code.
        </li>
        <li>
          <strong>Job descriptions you paste:</strong> we keep the skills the posting asks for, to check your resume against them. On the Gaps page we
          don&apos;t keep the posting&apos;s text. In My jobs we keep the job description you add, for you only, with its link, status, dates and your
          private note, so you can read it again later. It is never shown to anyone and is deleted with the job or your account.
        </li>
        <li>
          <strong>Jobs you share from your phone:</strong> only the link and text the app sends. We hold them for up to an hour, until you open them in
          &quot;Add a job you found&quot;, and delete them when you do, or within a day if you never do. Nothing joins My jobs until you save it. We never
          read your clipboard on our own: the Paste button reads it only when you tap it.
        </li>
        <li>
          <strong>The weekly My jobs email:</strong> only if you turn it on in Settings. It names the company and title of jobs waiting on a reply and
          of interviews that week, and a few skills to practise; never a job&apos;s text, your notes or links. We keep only which weeks it went out, and
          every email has a link that turns it off without signing in.
        </li>
        <li>
          <strong>The Monday events email:</strong> only if you turn on &quot;Send me this week&apos;s events&quot; on Timetable or in Settings. It lists
          up to five events in the next seven days that match your goals or interests: each one&apos;s title, organiser, day and time, city or Online,
          and the organiser&apos;s link. It names no other person. We keep only which weeks it went out, and every email has a link that turns it off
          without signing in.
        </li>
        <li>
          <strong>Events you suggest:</strong> what you type in &quot;Suggest an event&quot; on Timetable (the organiser&apos;s link, the event&apos;s
          name, organiser, kind, times, place and cost). We review every suggestion before it appears; until our grievance officer is named, they all
          wait and no other member sees them. Our servers never open the link, and it is in Download your data.
        </li>
        <li>
          <strong>Messages and reports:</strong> your chats and the reports you make. If you report something, we keep your report and any note you wrote
          with it, so we can act on it and keep a record of the complaint.
        </li>
        <li>
          <strong>Applications:</strong> when you apply to a job on CareerMetro, the company sees what the application shows you before you send it. A phone
          number is shared only if you choose to share it for an interview. It is stored encrypted and erased when the application closes.
        </li>
        <li>
          <strong>Work email check:</strong> if you verify your current job, we send a code to your work email. We keep only the email&apos;s domain, the
          company, the start month and the date it was checked, never the address. Profiles show only that the job is verified.
        </li>
        <li>
          <strong>Security records:</strong> one-way codes made from your network address to count limits (they can&apos;t be traced back or linked across
          days), and records of what admins and company members did, which never include message text.
        </li>
      </ul>
    ),
  },
  {
    id: "ai",
    heading: "Our AI provider",
    body: (
      <p>
        To read your resume, we remove your phone number, email address and postal address first. Then we send the rest to Anthropic, our AI provider,
        which may process it outside India. Anthropic doesn&apos;t use it to train models, and neither do we. The model only reads resumes and writes
        explanations. Your skill gaps are worked out by our own code, the same way for everyone.
      </p>
    ),
  },
  {
    id: "where",
    heading: "Where your data is stored",
    body: <p>On servers in Mumbai, India: our database (Supabase) and our app servers (Vercel). Everything is encrypted in transit and at rest.</p>,
  },
  {
    id: "companies",
    heading: "What companies see",
    body: (
      <ul>
        <li>Companies never see your gaps, goals or path, your email address, your phone number (unless you share it), your pay or your notice period.</li>
        <li>
          If you switch on <strong>Let companies find me</strong> in Settings, verified companies can find you from one of their open jobs. They see the
          parts of your profile you chose to show, the role you are aiming at, your city if you gave one in Settings, and how well you match the job. They can search for you by
          name, with the role you aim for or your current job and employer, and narrow a search by your experience (only if your profile shows it), the role you are aiming at, your city and whether you have proved skills. A company never finds people who work there now. Each time a company opens your profile it is
          logged, and you can see which companies viewed you in the last 30 days. You can block a company at any time, and switching it off hides you at once.
        </li>
        <li>
          If a recruiter leaves CareerMetro, the messages they sent you stay in your chat so you keep the record. They then show as &quot;The company
          team&quot; instead of the recruiter&apos;s name.
        </li>
      </ul>
    ),
  },
  {
    // Share cards (docs/plans/linkedin-share-plan.md part 2, 2026-12-09): NEEDS THE LEGAL ADVISER'S READ, like the rest
    // of this draft. It is the one page that shows a member to anyone with its link.
    id: "share-card",
    heading: "Your share card",
    body: (
      <ul>
        <li>
          If you press <strong>Post on LinkedIn</strong> and confirm, we make one public page that anyone with its link can open, including people who are
          not on CareerMetro. It shows your first name, your destination, your level, how many of that role&apos;s skills you have and have proved, and how many
          of your certificates are verified with Credly. It never shows your gaps, resume, company, pay, contact details or @handle.
        </li>
        <li>The link is long and random, and search engines are asked not to list the page. We don&apos;t post anything to LinkedIn for you.</li>
        <li>Stop sharing, on Me or in Settings, deletes the page at once. Sharing again makes a new link, so an old one never works again.</li>
      </ul>
    ),
  },
  {
    id: "how-long",
    heading: "How long we keep it",
    body: (
      <ul>
        <li>A resume checked without an account: deleted after 24 hours.</li>
        <li>A job shared from your phone: deleted when you open it, and within a day if you don&apos;t.</li>
        <li>Which weeks the weekly My jobs email and the Monday events email went out: 90 days.</li>
        <li>Timetable events, with the ones you saved or marked I&apos;m going: deleted 90 days after the event ends.</li>
        <li>Events you suggested: deleted 90 days after the event ends, or with your account.</li>
        <li>
          Your account: until you delete it. Deleting starts a 30-day window in which you can change your mind. After that your data is removed for good,
          except reports you made (kept without your name) and messages a company wrote to you, which stay in the company&apos;s records.
        </li>
        <li>Company profile views: 30 days.</li>
        <li>Notifications in the app: 60 days after you read them, and never more than 90 days.</li>
        <li>What a company can see of an application: up to 180 days after the application closes.</li>
        <li>A phone number shared for an interview: erased when the application closes.</li>
        <li>Reports and their notes: kept as a record of the complaint, without your name once your account is deleted.</li>
      </ul>
    ),
  },
  {
    id: "junction",
    heading: "Junction",
    junctionOnly: true,
    body: (
      <ul>
        <li>
          Your posts and comments on Junction show your name, your @handle if you have one, and your initials to everyone signed in. Your target role shows
          on a post only if you turned on Show target role. Nothing from your resume, gaps or path goes into a post unless you write it.
        </li>
        <li>Upvotes and saves are private: only the counts show. A reshare shows your name only to your connections.</li>
        <li>
          If you delete a post or comment, it disappears at once and is removed for good after {JUNCTION_DELETED_KEEP_DAYS} days. Deleting a post deletes
          the comments others left on it.
        </li>
        <li>
          If we hide a post or comment after a report, or one with an open report is deleted, we keep a copy with who wrote it and why it was removed for{" "}
          {REMOVAL_KEEP_DAYS} days (longer only if a court or government order asks), as India&apos;s IT Rules require. Only our admins and you can see it.
        </li>
        <li>
          When your account is deleted, your posts, comments, votes, saves, reshares and pins go with it. Reports and appeals you made stay as records of the
          complaint, without your name.
        </li>
        <li>Companies don&apos;t see Junction or your posts.</li>
      </ul>
    ),
  },
  {
    id: "rights",
    heading: "Your choices and rights",
    body: (
      <ul>
        <li>See and correct what we read from your resume at any time.</li>
        <li>
          Download all your data, or delete your account, from <Link href="/settings" className={a}>Settings</Link>.
        </li>
        <li>Withdraw your consent by deleting your account. We then stop using your data and remove it as described above.</li>
        <li>
          Complain to our Grievance Officer at{" "}
          <a href={`mailto:${GRIEVANCE_OFFICER.email}`} className={a}>
            {GRIEVANCE_OFFICER.email}
          </a>{" "}
          (see <Link href="/grievances" className={a}>Grievances</Link>). If you aren&apos;t satisfied, you can complain to the Data Protection Board of India.
        </li>
      </ul>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: (
      <p>
        We use only the cookies the app needs: one that keeps you signed in, one that links a resume you check without an account to your browser for
        24 hours, and one that lets only your browser open a job you shared from your phone, for an hour. There are no advertising or tracking cookies.
      </p>
    ),
  },
  {
    id: "breach",
    heading: "If something goes wrong",
    body: <p>If your data is ever exposed, we tell you and the Data Protection Board as the law requires, and say what we are doing about it.</p>,
  },
];

export default function PrivacyPage() {
  // The Junction section shows only while Junction itself is on (src/lib/preview.ts).
  const shown = sections.filter((s) => !s.junctionOnly || junctionEnabled()).map((s) => ({ id: s.id, heading: s.heading, body: s.body }));
  return <LegalPage title="Privacy" intro="What CareerMetro keeps about you, why, for how long, and what you can do about it." updated="31 Oct 2026" draft sections={shown} />;
}
