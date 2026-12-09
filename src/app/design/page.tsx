import { ShareCardControl } from "@/components/share/share-card-control";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { designGalleryEnabled } from "@/lib/preview";
import { CoveredSkills } from "@/components/gaps/covered-skills";
import { GapRating } from "@/components/gaps/gap-rating";
import { MakeDestination } from "@/components/gaps/make-destination";
import { JobCheck, KeepInMyJobs } from "@/components/gaps/job-check";
import { JobCheckResult } from "@/components/gaps/job-check-result";
import { RolePicker, type RoleOption } from "@/components/gaps/role-picker";
import { ApplyHere } from "@/components/route/apply-here";
import { MakePostingDestination, PostingDestinationForm } from "@/components/gaps/posting-destination";
import { StandInForm } from "@/components/gaps/stand-in-form";
import { StandInNote, UnknownSkills } from "@/components/gaps/stand-in-note";
import { GapCard } from "@/components/route/gap-card";
import { MarkDone } from "@/components/route/mark-done";
import { PathEnd } from "@/components/route/path-end";
import { PathOnward } from "@/components/route/path-onward";
import { PathSteps, type PathStepView } from "@/components/route/path-steps";
import { ProgressRoute } from "@/components/route/progress-route";
import { ReadinessCard } from "@/components/route/readiness-card";
import { SkillCoverageBar } from "@/components/route/skill-coverage-bar";
import { ProfileEditor } from "@/components/resume/profile-editor";
import { LocalTestNotice } from "@/components/resume/local-test-notice";
import { ResumeDownload } from "@/components/resume/resume-download";
import { ScreeningCheck } from "@/components/resume/screening-check";
import {
  exampleScreeningDocx,
  exampleScreeningOld,
  exampleScreeningPasted,
  exampleScreeningPdf,
  exampleScreeningReady,
} from "@/lib/resume/screening-fixtures";
import { UploadForm } from "@/components/resume/upload-form";
import { CertificationList } from "@/components/roles/certification-list";
import { DraftNotice } from "@/components/roles/draft-notice";
import { PostingShareBar } from "@/components/roles/posting-share-bar";
import { RoleCard } from "@/components/roles/role-card";
import { RoleDay } from "@/components/roles/role-day";
import { RoleSkillList } from "@/components/roles/role-skill-list";
import { SiteHeader } from "@/components/site/site-header";
import { Button, ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { OFFLINE_NOTICE, PageNotice } from "@/components/ui/page-notice";
import { ChoiceTag } from "@/components/ui/choice-tag";
import { SampleLineNote, SampleResumeNote, SampleTag } from "@/components/ui/sample-tag";
import { StatusChip } from "@/components/ui/status-chip";
import { GoalsCard } from "@/components/today/goals-card";
import { TrackPanel } from "@/components/today/track-picker";
import { AppShell } from "@/components/app/app-shell";
import { NotificationsBell } from "@/components/app/notifications-bell";
import { exampleNotifications } from "@/lib/notifications/fixtures";
import { PageLoading } from "@/components/app/page-loading";
import { StreakChip } from "@/components/today/streak-chip";
import { CertificateForm } from "@/components/proof/certificate-form";
import { ProfileCertifications } from "@/components/me/certifications";
import { MetroMap } from "@/components/map/metro-map";
import { arrivedRide } from "@/lib/ride/build";
import { exampleLifeLine, exampleLifeLineNoInterests, exampleLifeLineUndatedInterests, exampleMapLine, exampleOwnMapLine, exampleRiders, exampleSwitchedMapLine } from "@/lib/map/fixtures";
import { PitstopPeople } from "@/components/map/pitstop-people";
import { MapShareSwitch } from "@/components/settings/map-share-switch";
import { NotForMe } from "@/components/map/not-for-me";
import { DeparturesView } from "@/components/departures/departures-view";
import { DEPARTURES_LEDE } from "@/lib/departures/filter";
import { JobSearchOffToday, JobSearchPaused, JobSearchProvider, JobSearchStatus, MeSearchSwitches } from "@/components/job-search/job-search";
import { NoticeCard } from "@/components/job-search/notice-card";
import { MeEditGallery } from "@/components/me/me-editors";
import { MeView } from "@/components/me/me-view";
import { NearbyLinesList } from "@/components/nearby/nearby-lines";
import { ExampleDataBadge } from "@/components/market/market-parts";
import { MarketView } from "@/components/market/market-view";
import { marketStates } from "@/content/market/places";
import { exampleMarketData, marketRoles } from "@/lib/market/data";
import { LIVE_FIXTURE_NOW, liveFixture, liveNothing } from "@/lib/market/fixtures";
import { liveMarket } from "@/lib/market/live";
import { MatchView } from "@/components/match/match-view";
import { ConfidenceSpark } from "@/components/practice/confidence-spark";
import { PracticeView } from "@/components/practice/practice-view";
import { LibraryView, ReportLink, SuggestPanel } from "@/components/library/library-view";
import { EventsDigestSwitch } from "@/components/timetable/events-digest-switch";
import { TimetableView } from "@/components/timetable/timetable-view";
import { SuggestEventForm } from "@/components/timetable/suggest-event-form";
import { EventSuggestionQueue } from "@/components/admin/event-suggestion-queue";
import { ManualEventList } from "@/components/admin/manual-event-list";
import { exampleManualEvents, exampleSuggestionQueue, exampleTimetable, exampleTimetableChoices, exampleTimetableEmpty, exampleTimetableNoCity, exampleTimetableWhy } from "@/lib/timetable/fixtures";
import { exampleEliteShelf, exampleLibrary, exampleLibraryNoResume } from "@/lib/library/fixtures";
import { exampleMatch } from "@/lib/match/fixtures";
import { exampleFeedback, examplePractice, examplePracticeForJob, examplePracticeSpent, exampleTrends } from "@/lib/practice/fixtures";
import { exampleNearby } from "@/lib/nearby/fixtures";
import { exampleSettings } from "@/components/settings/fixtures";
import { SettingsView } from "@/components/settings/settings-view";
import { WeeklyPreview } from "@/components/settings/weekly-preview";
import { SettingsDraft } from "@/components/settings/settings-draft";
import { LocationFields, MessageRequestsSwitch } from "@/components/settings/settings-fields";
import { UsuallyFree } from "@/components/inbox/usually-free";
import { InboxView, VerifiedBadge } from "@/components/inbox/inbox-view";
import { NetworkView } from "@/components/network/network-view";
import { ProfileConnect } from "@/components/network/profile-connect";
import { BuilderView } from "@/components/builder/builder-view";
import { EliteBadge } from "@/components/elite/elite-badge";
import { EliteView } from "@/components/elite/elite-view";
import { MePlanCard } from "@/components/elite/me-plan-card";
import { PlanCard } from "@/components/settings/plan-card";
import { MockView } from "@/components/mock/mock-view";
import { WhereNext } from "@/components/levels/where-next";
import { WhereYouStand } from "@/components/levels/where-you-stand";
import { SetDestinationCard } from "@/components/today/no-resume-hero";
import { buildStandView, levelNames } from "@/lib/levels/stand";
import { exampleDeparturesPrep, exampleJobPrep, exampleMockFollowUp, exampleMockPage, exampleMockResult, exampleMockSession, exampleTimedReview, exampleTimedTest } from "@/lib/mock/fixtures";
import { CompanyAudit } from "@/components/corporate/audit-view";
import { CompanyChat, CompanyMessages } from "@/components/corporate/company-messages";
import { OverviewPanel } from "@/components/corporate/overview-panel";
import { CorporateHome, CorporateStart, RecheckPanel } from "@/components/corporate/corporate-home";
import {
  exampleApplications,
  exampleApplyPacket,
  exampleBoard,
  exampleCandidate,
  exampleCompanyChat,
  exampleCompanyInterviews,
  exampleCompanyMessages,
  exampleAudit,
  exampleCorporateHome,
  exampleCriteria,
  exampleFindPeople,
  exampleFoundChat,
  exampleFoundPerson,
  exampleInterviewerOverview,
  exampleOverview,
  exampleInboxAsk,
  exampleInterviewerCandidate,
  exampleJobFormData,
  examplePostedJob,
  exampleScheduler,
  exampleSignupDetails,
  exampleTimesChat,
} from "@/components/corporate/fixtures";
import { InterviewsTab } from "@/components/corporate/interview-parts";
import { CompanyInterviews, Scheduler } from "@/components/corporate/interviews-screens";
import { ArrivalsView } from "@/components/arrivals/arrivals-view";
import { JobBoard } from "@/components/corporate/job-board";
import { FindPeople } from "@/components/corporate/find-people";
import { BlockedPeople } from "@/components/settings/blocked-people";
import { CompanyDiscovery } from "@/components/settings/company-discovery";
import { MatchDots, MatchList } from "@/components/corporate/match-parts";
import { JobForm } from "@/components/corporate/job-form";
import { JobStatusBadge, PostedJobCard } from "@/components/corporate/job-parts";
import { JobReport } from "@/components/corporate/job-report";
import { JobsPanel } from "@/components/corporate/jobs-panel";
import { PostedJobs } from "@/components/departures/posted-jobs";
import { roleOptions, skillOptions } from "@/lib/corporate/job-content";
import { certificateOptions } from "@/lib/corporate/criteria";
import { CriteriaAsked, CriteriaList } from "@/components/corporate/criteria-parts";
import { ApplyPanel } from "@/components/departures/apply-panel";
import { OrgSignupForm } from "@/components/corporate/org-signup-form";
import { AntiScamLine, OrgStatusBadge, SecondAdminBanner, TestCodeBox } from "@/components/corporate/parts";
import { AdminCompanyRow, CompanyReview } from "@/components/admin/company-review";
import { JobCheckReview } from "@/components/admin/job-check-review";
import { BrokenLinkCard, LibraryReview, SuggestionCard } from "@/components/admin/library-review";
import {
  exampleAppeals,
  exampleHeldProofs,
  exampleHiddenJunction,
  exampleInForce,
  exampleJobChecks,
  exampleJunctionReport,
  exampleLibraryQueue,
  exampleOpenMessageReport,
  exampleReports,
  exampleReportsNow,
  exampleReviewCompanies,
} from "@/components/admin/fixtures";
import { AppealRow, IntakeForm, JunctionModeration } from "@/components/admin/junction-moderation";
import { CommentBox, CommentList } from "@/components/junction/comments";
import { JunctionComposer, JunctionRulesGate } from "@/components/junction/composer";
import { EMPTY_TEXT, FeedTabs, PostList } from "@/components/junction/feed";
import {
  exampleComposer,
  exampleComposerNoRoute,
  exampleHeldPost,
  exampleHiddenPost,
  exampleJunctionComments,
  exampleJunctionNow,
  exampleJunctionPosts,
  exampleNotices,
  exampleRail,
} from "@/components/junction/fixtures";
import { MineTabs, RemovalNotices } from "@/components/junction/mine";
import { CatalogCard, GoalLine, JunctionReportPanel, PostCard } from "@/components/junction/post-card";
import { PinnedPosts } from "@/components/junction/profile";
import { JunctionRail } from "@/components/junction/rail";
import { HiddenJunctionRow, HiddenMessageRow, ReportReview, ReportRow, SuspendedAccountRow } from "@/components/admin/report-review";
import { SuspendedNotice } from "@/components/account/suspended-notice";
import { HeldProofRow, ProofReview } from "@/components/admin/proof-review";
import { exampleFoundThreads, exampleThreads } from "@/lib/inbox/fixtures";
import { exampleInCommon, exampleNetwork, exampleSearch } from "@/lib/network/fixtures";
import { exampleBuilder } from "@/lib/builder/fixtures";
import { builderRoleLinks, builderRoles, builderRoleTools } from "@/lib/builder/roles";
import { exampleMe, exampleStoryGoals } from "@/lib/me/fixtures";
import { publicProfile } from "@/lib/me/public";
import { DEFAULT_SETTINGS } from "@/lib/schemas";
import { exampleApplied, exampleJobs, exampleLiveApplied, exampleLiveJobs, exampleLiveSaved, exampleMine, exampleSaved, exampleShared, exampleWeekly } from "@/lib/departures/fixtures";
import { TodayStatePreview, type TodayData } from "@/components/today/today-preview";
import { RideCard } from "@/components/today/ride-card";
import { DeparturesBoard } from "@/components/today/departures-board";
import { NextInterviewCard, OnYourLineCard } from "@/components/today/rail-cards";
import { SignalCheckCard } from "@/components/today/signal-check";
import { boardRows } from "@/lib/today/live-board";
import type { JobCheckView } from "@/lib/jobs/groups";
import type { RoleCertificationView, RoleSkillView, RoleView } from "@/lib/role-view";
import type { EventCard, Gap, GoalsSummary, Profile, TimetableView as TimetableViewData } from "@/lib/schemas";
import {
  exampleDepartures,
  exampleEventDayRide,
  exampleEvents,
  exampleFirstTally,
  exampleFirstTasks,
  exampleGoals,
  exampleGoalsWithTracks,
  exampleName,
  exampleNextInterview,
  exampleOnYourLine,
  exampleRide,
  exampleSignalCheck,
  exampleRole as exampleTargetRole,
  exampleTrackPicker,
  exampleWeek,
} from "@/lib/today/fixtures";

export const metadata: Metadata = { title: "Design system · CareerMetro", robots: { index: false } };

/** Today's live board from the example live posts, grouped the way a signed-in person's board is (static data). */
const exampleLiveBoard = boardRows(exampleLiveJobs, (slug) => (slug === "data-analyst" ? "Data Analyst" : null));

// Example data only: shows every component in a realistic state.
/** Today's goals with "Not for me" offers: a required goal to skip, a "one of these" goal to swap. */
const notForMeToday: GoalsSummary = {
  ...exampleGoals,
  goals: exampleGoals.goals.map((g, i) =>
    i === 0
      ? { ...g, notForMe: { kind: "skip" as const, share: "Asked for in 75% of the job posts we checked for this role." } }
      : i === 1
        ? { ...g, notForMe: { kind: "swap" as const, current: g.name, options: [{ skillId: "tableau", name: "Tableau" }, { skillId: "looker", name: "Looker" }] } }
        : g,
  ),
};

/** A goal from a gap, not proved, for the "Not for me" examples. */
const notForMeGoal = exampleMapLine.goals.find((g) => g.skillId === "power-bi")!;

const exampleRoleOptions: RoleOption[] = [
  { slug: "data-analyst", title: "Data Analyst", experience: "Up to 3 years", topSkills: ["SQL", "Excel", "Power BI"] },
  { slug: "business-analyst", title: "Business Analyst", experience: "1 to 5 years", topSkills: ["Requirements gathering", "SQL", "Agile and Scrum"] },
];
const exampleJobCheck: JobCheckView = {
  id: "example-check",
  company: "Example Analytics Pvt Ltd",
  title: "Data Analyst",
  createdAt: "2026-10-12T09:30:00.000Z",
  covered: [
    { skillId: "sql", skillName: "SQL", by: "resume" },
    { skillId: "excel", skillName: "Excel", by: "resume" },
    { skillId: "python", skillName: "Python", by: "proof" },
  ],
  alsoGoals: [{ skillId: "statistics", skillName: "Statistics", status: "missing" }],
  onlyThisJob: [
    { skillId: "power-bi", skillName: "Power BI", status: "weak" },
    { skillId: "data-orchestration", skillName: "Data pipeline orchestration", status: "missing" },
  ],
  notAsked: [{ skillId: "data-cleaning", skillName: "Data cleaning" }],
  goodToHave: [
    { skillId: "tableau", skillName: "Tableau", status: "missing" },
    { skillId: "version-control", skillName: "Version control", status: "met" },
  ],
  unknown: ["Alteryx", "SAS"],
};
// "Your choice" goals added from the example check: apart from the line, tagged with their job.
const exampleChoice = { company: exampleJobCheck.company };
const exampleChoiceMapLine = {
  ...exampleMapLine,
  choiceGoals: [
    {
      ...exampleMapLine.goals[exampleMapLine.goals.length - 1],
      goalId: null,
      skillId: "data-orchestration",
      name: "Data pipeline orchestration",
      status: "missing" as const,
      learnDone: false,
      proved: false,
      resources: [],
      practice: null,
      certificates: [],
      choice: exampleChoice,
    },
    {
      ...exampleMapLine.goals[0],
      goalId: null,
      skillId: "tableau",
      name: "Tableau",
      status: "missing" as const,
      proved: true,
      choice: { company: null },
    },
  ],
};
const exampleChoiceGoals = {
  ...exampleGoals,
  choiceGoals: [
    {
      id: "example-choice",
      name: "Data pipeline orchestration",
      status: "missing" as const,
      evidence: `You added this goal for a job at ${exampleJobCheck.company}. It doesn't change your match or your gaps.`,
      quote: null,
      pitstops: [
        { number: 1, kind: "learn" as const, title: "Study Data pipeline orchestration on your own", note: "1 task", state: "ahead" as const },
        { number: 2, kind: "prove" as const, title: "Prove: skill check, certificate or work", note: "meets this goal", state: "ahead" as const },
      ],
      suggestion: null,
      choice: exampleChoice,
    },
  ],
};
const exampleGaps: Gap[] = [
  {
    skillId: "sql-window-functions",
    skillName: "SQL window functions",
    status: "missing",
    resumeQuote: "Wrote SQL queries for weekly sales reports",
    requirement: "Window functions and CTEs",
    explanation: "The role asks for window functions and CTEs.",
  },
  {
    skillId: "power-bi",
    skillName: "Power BI dashboards",
    status: "weak",
    resumeQuote: null,
    requirement: "Build and publish dashboards",
    explanation: "Listed under skills, but no project or result shows it.",
  },
  {
    skillId: "pandas",
    skillName: "Python (pandas)",
    status: "outdated",
    resumeQuote: null,
    requirement: "Recent hands-on use",
    explanation: "Last used in your 2021 role. Most listings ask for recent use.",
  },
];

const exampleSteps: PathStepView[] = [
  { key: "pandas", title: "Refresh pandas basics", hours: 4, week: 1, doneOn: "3 Oct", action: <MarkDone stepId="demo-1" title="pandas basics" done demo /> },
  {
    key: "sql",
    title: "SQL window functions",
    hours: 6,
    week: 1,
    closes: "SQL window functions (not on your resume yet)",
    reason: "Analyst roles here rank and compare rows every week, and your resume shows joins but no window functions yet.",
    resources: [
      { title: "Window functions playlist", provider: "YouTube", kind: "video", url: "https://www.youtube.com/" },
      { title: "Advanced SQL", provider: "Kaggle Learn", kind: "course", url: "https://www.kaggle.com/learn/advanced-sql" },
    ],
    proofTask: "rank the top 5 products per month from a sample sales table.",
    action: <MarkDone stepId="demo-2" title="SQL window functions" done={false} demo />,
  },
  { key: "powerbi", title: "One Power BI project", hours: 6, week: 3, closes: "Power BI (weak on your resume)", action: <MarkDone stepId="demo-3" title="Power BI project" done={false} demo /> },
];

/** C26 Where you stand: a made-up IT support and security person with level facts, read on a fixed day. */
const standProfile: Profile = {
  headline: "IT support and security",
  totalYearsExperience: 2.75,
  roles: [
    {
      title: "IT Support and Security Associate",
      employer: "Example Logistics Pvt Ltd",
      start: "2024-02",
      end: null,
      highlights: ["Handled first-line security alerts for 40 users and 3 branches", "Ran monthly vulnerability scans and tracked fixes"],
    },
  ],
  skills: [
    { name: "Vulnerability scans", lastUsed: null, evidence: ["Ran monthly vulnerability scans and tracked fixes", "Wrote the patch report for each scan"] },
    { name: "Incident notes", lastUsed: null, evidence: ["Wrote the incident notes template the IT team still uses"] },
    { name: "Linux", lastUsed: null, evidence: ["Looked after Linux and Windows servers at two branches"] },
    { name: "Active Directory", lastUsed: null, evidence: [] },
    { name: "Ticketing", lastUsed: null, evidence: [] },
  ],
  education: [],
  certifications: [],
  levelFacts: {
    yearsInThisWork: 2.3,
    thisWork: "IT support and security",
    peopleLed: null,
    peopleLedQuote: null,
    managesManagers: false,
    managesManagersQuote: null,
    budget: null,
    reportsTo: "IT manager",
    reportsToQuote: "Reported to the IT manager",
    scope: "Handled first-line security alerts for 40 users and 3 branches",
  },
};
const standDay = new Date("2026-11-18T00:00:00Z");
const standPlain = buildStandView(standProfile, { levelStep: null, levelSteppedAt: null, titleLabel: "IT Support and Security Associate" }, standDay);
const standStepped = buildStandView(standProfile, { levelStep: 1, levelSteppedAt: standDay, titleLabel: null }, standDay);

const exampleProfile: Profile = {
  headline: "Data Analyst",
  totalYearsExperience: 3,
  roles: [
    {
      title: "Data Analyst",
      employer: "Example Retail Pvt Ltd",
      start: "2022-06",
      end: null,
      highlights: ["Wrote SQL queries for weekly sales reports across 40 stores"],
    },
  ],
  skills: [
    { name: "SQL", lastUsed: null, evidence: ["Wrote SQL queries for weekly sales reports across 40 stores"] },
    { name: "Power BI", lastUsed: null, evidence: [] },
  ],
  education: [{ qualification: "B.Com", institution: "Example University", year: "2021" }],
  certifications: [{ name: "Google Data Analytics Professional Certificate", earned: null, expires: null }],
};

const exampleRoleSkills: RoleSkillView[] = [
  { skillId: "sql", name: "SQL", expectation: "Joins, grouping and window functions on real tables", postingShare: 0.91, context: false },
  { skillId: "excel", name: "Excel", expectation: "Pivot tables and lookups", postingShare: 0.48, context: false },
  { skillId: "storytelling", name: "Data storytelling", expectation: "Explain a finding to a non-technical manager", postingShare: null, context: false },
];

const exampleCerts: RoleCertificationView[] = [
  {
    id: "pl-300",
    name: "Power BI Data Analyst Associate (PL-300)",
    issuer: "Microsoft",
    level: "associate",
    cost: "paid",
    importance: "recommended",
    why: "Widely named in Indian analyst postings.",
  },
  {
    id: "google-data-analytics",
    name: "Google Data Analytics Certificate",
    issuer: "Google",
    level: "entry",
    cost: "free",
    importance: "optional",
    why: "A structured start if you are new to data.",
  },
];

const exampleRole: RoleView = {
  slug: "data-analyst",
  title: "Data Analyst",
  summary: "A data analyst turns a company's data into answers for the people who run it, usually in a business or analytics team.",
  dailyDuties: ["Write SQL to pull and join data", "Clean messy spreadsheets", "Build and update dashboards", "Answer questions from sales and finance", "Check the numbers before they go out"],
  experience: "Up to 3 years",
  required: exampleRoleSkills,
  niceToHave: [],
  certifications: exampleCerts,
  postingsAnalysed: 120,
  sources: [{ description: "Example source", url: null }],
  reviewed: false,
  updatedOn: "2026-10-06",
};

const exampleToday: TodayData = {
  name: exampleName,
  role: exampleTargetRole,
  ride: exampleRide,
  week: exampleWeek,
  departures: exampleDepartures,
  goals: exampleGoals,
  tally: exampleFirstTally,
  firstTasks: exampleFirstTasks,
  lineHours: 46,
  signalCheck: exampleSignalCheck,
  events: exampleEvents,
  onYourLine: exampleOnYourLine,
  nextInterview: exampleNextInterview,
  greeting: "Evening",
};

/* Long lists and long text (Testing Run 7, T143-T148): more rows than one page, and values with no spaces. */
const LONG_WORD = "Enterprisedataplatformmodernisationprogrammeworkstreamlead".repeat(2);
const LONG_NOTE = `${"Call the recruiter again on Monday.\n".repeat(10)}${LONG_WORD}`;
const manyMine = Array.from({ length: 24 }, (_, i) => {
  const base = exampleMine[i % exampleMine.length];
  return { ...base, key: `${base.key}-long-${i}`, title: i === 0 ? LONG_WORD : `${base.title} ${i + 1}`, note: i === 0 ? LONG_NOTE : base.note, updatedAt: `2026-10-${String(28 - (i % 28)).padStart(2, "0")}T06:30:00.000Z` };
});
const manyThreads = Array.from({ length: 24 }, (_, i) => {
  const base = exampleThreads[i % exampleThreads.length];
  return { ...base, id: `${base.id}-long-${i}`, name: i === 0 ? LONG_WORD : `${base.name} ${i + 1}` };
});
const manyConnections = Array.from({ length: 24 }, (_, i) => {
  const base = exampleNetwork.connections[i % exampleNetwork.connections.length];
  return { ...base, id: `${base.id}-long-${i}`, name: `${base.name} ${i + 1}` };
});
const manySaved = Array.from({ length: 24 }, (_, i) => {
  const base = exampleLibrary.items[i % exampleLibrary.items.length];
  return { ...base, id: `${base.id}-long-${i}`, title: `${base.title} (${i + 1})` };
});
// Me and /u with long sections (C23): 14 roles, education rows and stories, each section folded to 3 with "Show N more".
const manyMe = {
  ...exampleMe,
  experience: Array.from({ length: 14 }, (_, i) => {
    const base = exampleMe.experience[i % exampleMe.experience.length];
    return { ...base, id: `${base.id}-long-${i}`, added: undefined, employer: i === 0 ? "🚀📈 Rocket Analytics" : base.employer };
  }),
  education: Array.from({ length: 14 }, (_, i) => {
    const base = exampleMe.education[i % exampleMe.education.length];
    return { ...base, added: undefined, qualification: `${base.qualification} (${i + 1})` };
  }),
  stories: Array.from({ length: 14 }, (_, i) => {
    const base = exampleMe.stories[i % exampleMe.stories.length];
    return { ...base, id: `${base.id}-long-${i}`, title: `${base.title} (${i + 1})` };
  }),
};
// The short state (C23): every section at 3 items or fewer, so no fold control shows.
const shortMe = {
  ...exampleMe,
  experience: exampleMe.experience.slice(0, 3),
  education: exampleMe.education.slice(0, 3),
  stories: exampleMe.stories.slice(0, 3),
  interests: exampleMe.interests.slice(0, 3),
  certifications: exampleMe.certifications.slice(0, 3),
  skills: { have: exampleMe.skills.have.slice(0, 3), weak: exampleMe.skills.weak.slice(0, 3), missing: exampleMe.skills.missing.slice(0, 3) },
};

const colors = ["accent", "ink", "muted", "line", "line-strong", "surface-2", "accent-soft", "bad", "warn", "good", "board", "board-ink", "board-dim", "board-line", "heat-1", "heat-2", "heat-3", "heat-4", "heat-5", "elite", "elite-soft", "on-elite"] as const;

// A Timetable card at its caps: a 160-character title, a long area and organiser and five tags, to check wrapping.
const designLongEvent: EventCard = {
  ...exampleTimetable.groups[0].events[0],
  title: `Hunting with a SIEM ${LONG_WORD} and a very long hands-on lab night title that keeps on going until it reaches the cap`.slice(0, 160),
  venue: `Baner ${LONG_WORD}`.slice(0, 120),
  organiser: `Pune Security Meetup ${LONG_WORD}`.slice(0, 120),
  cost: "₹1,500 student pass, ₹2,500 for everyone else",
  tags: ["SIEM and log analysis", "Threat detection and hunting", "Python", "AWS", "Threat intelligence"].map((name, i) => ({ kind: "goal" as const, topic: `topic-${i}`, label: `Goal: ${name}` })),
  rsvp: "going",
};
const designLongTimetable: TimetableViewData = { ...exampleTimetable, groups: [{ key: "week", label: "This week", events: [designLongEvent] }], outsideRadius: 0 };

// Live counts for the Market section, from synthetic reads (src/lib/market/fixtures.ts).
const liveOpts = { now: LIVE_FIXTURE_NOW, roles: marketRoles.map((r) => r.slug), states: marketStates };
const designLive = liveMarket(liveFixture, liveOpts).market;
const designLiveEmpty = liveMarket(liveNothing, liveOpts).market;
const designLiveFailed = liveMarket(liveNothing, { ...liveOpts, failed: true }).market;

// Example data includes content still waiting for review, so production never serves this page (T73).
export default function DesignPage() {
  if (!designGalleryEnabled()) notFound();
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-10">
      <header className="flex items-center justify-between border-b border-line pb-5">
        <Logo />
        <span className="font-mono text-xs uppercase tracking-wider text-muted">Design system</span>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Site header</h2>
        <SiteHeader />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Page notice</h2>
        <p className="text-sm text-muted">Error and not-found pages. Says what happened and gives a way forward. Then an error page while the browser is offline.</p>
        <div className="rounded-lg border border-line bg-surface">
          <PageNotice title="We can't find that page" text="The link may be old, or the page may belong to someone else.">
            <ButtonLink href="/">Go to the home page</ButtonLink>
          </PageNotice>
        </div>
        <div className="rounded-lg border border-line bg-surface">
          <PageNotice title={OFFLINE_NOTICE.title} text={`${OFFLINE_NOTICE.text} Your goals and progress are safe.`}>
            <Button type="button">Try again</Button>
            <ButtonLink href="/today" variant="ghost">
              Go to Today
            </ButtonLink>
          </PageNotice>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Color</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colors.map((c) => (
            <div key={c} className="flex flex-col gap-1.5 text-sm">
              <span className="h-12 rounded-sm border border-line" style={{ background: `var(--${c})` }} />
              <code className="font-mono text-xs text-muted">{c}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Parts</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Upload resume</Button>
          <Button variant="ghost">Paste a job description</Button>
          <Button busy>Reading your resume…</Button>
        </div>
        <p className="text-sm text-muted">A busy button keeps keyboard focus while its work runs; disabled would drop focus to the page.</p>
        <div className="flex flex-wrap gap-2">
          <StatusChip status="missing" />
          <StatusChip status="weak" />
          <StatusChip status="outdated" />
          <StatusChip status="met" />
        </div>
        <p className="text-sm text-muted">A long skill name is cut with an ellipsis; the full name shows on hover (T143).</p>
        <div className="flex max-w-sm flex-wrap gap-2">
          <StatusChip status="weak" label="Microsoft Power Platform administration and governance at enterprise scale" />
          <StatusChip status="missing" label={LONG_WORD} />
        </div>
        <div className="flex flex-wrap gap-2">
          <ChoiceTag company={null} />
          <ChoiceTag company="Example Analytics Pvt Ltd" />
        </div>
        <div className="max-w-md">
          <ProgressRoute current="Path" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Today (signed in)</h2>
        <p className="text-sm text-muted">The signed-in home for each user state. Switch states to see each one.</p>
        <div className="flex flex-wrap items-center gap-3">
          <StreakChip days={0} todayCounted={false} />
          <StreakChip days={11} todayCounted={false} />
          <StreakChip days={12} todayCounted />
        </div>
        <TodayStatePreview data={exampleToday} upload={<UploadForm demo sample />} />
        <p className="text-sm text-muted">
          Live cards for a signed-in person: the signal check is checked on the server (waiting for the answer, and after a try that didn&apos;t go
          through); the board is grouped by role and city from live posts, or says why it is empty; On your line on the first day has no tip until
          Junction, and is hidden below three people.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <SignalCheckCard check={exampleSignalCheck} answered pickedKey="B" reveal={null} label="Signal check, waiting for the answer" />
          <SignalCheckCard
            check={exampleSignalCheck}
            answered={false}
            pickedKey={null}
            reveal={null}
            error="That didn't go through. Please try again."
            label="Signal check, after a failed try"
          />
          <DeparturesBoard rows={exampleLiveBoard} allHref="/departures" label="Departures, live rows" />
          <DeparturesBoard rows={[]} allHref="/departures" label="Departures, no rows yet" />
          <OnYourLineCard line={{ ...exampleOnYourLine, tip: null }} firstDay label="On your line, first day" />
          <NextInterviewCard next={{ ...exampleNextInterview, days: 1 }} />
        </div>
        <p className="text-sm text-muted">
          The day of an event the person made a prep task (Timetable PR 3, docs/plans/timetable-plan.md section 4): one optional task first, with the
          organiser&apos;s page under it and minutes from the event&apos;s length. Ticking it makes a ride day, but it never moves the train or the
          week&apos;s ring, and going never fills a gap.
        </p>
        <RideCard name={exampleName} greeting="Evening" ride={exampleEventDayRide} week={exampleWeek} />
        <p className="text-sm text-muted">Every goal proved: the train is at Match and the ride points to the roles to board.</p>
        <RideCard name={exampleName} greeting="Evening" ride={arrivedRide(10)} week={exampleWeek} />
        <p className="text-sm text-muted">Your goals with a &quot;Your choice&quot; goal, added from a job check: listed apart, its own spur, never moving the train.</p>
        <div className="max-w-xl">
          <GoalsCard summary={exampleChoiceGoals} mapHref="/map" demo />
        </div>
        <p className="text-sm text-muted">
          Your goals with the Track picker (docs/plans/tracks-plan.md): the chip opens it; each track shows its goals, and picking one previews it with Switch track. Draft tracks, local and preview only until reviewed; in production the chip stays plain text.
        </p>
        <div className="max-w-xl">
          <GoalsCard summary={exampleGoalsWithTracks} mapHref="/map" demo />
        </div>
        <p className="text-sm text-muted">The Track panel on its own, open.</p>
        <div className="max-w-xl">
          <TrackPanel id="design-track-panel" open picker={exampleTrackPicker} demo />
        </div>
        <p className="text-sm text-muted">Add a certificate: opens from the prove pitstop. Only certificates that prove the goal are listed.</p>
        <div className="max-w-xl">
          <CertificateForm goalId="example" goalName="SQL window functions" certificates={exampleToday.ride.prove?.certificates ?? []} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Map (signed in)</h2>
        <p className="text-sm text-muted">The line drawn from the gaps and the path, and the Life line. Tap a pitstop or moment for its panel. Below it, the map before a resume.</p>
        <MetroMap line={exampleMapLine} life={exampleLifeLine} />
        <p className="text-sm text-muted">
          Life line, Interests row: interests added on Me have no dates, so they run as one undated row and the panel lists them with a link to edit them.
          With none yet, the row links to the profile to add them.
        </p>
        <MetroMap line={exampleMapLine} life={exampleLifeLineUndatedInterests} initialMode="life" />
        <MetroMap line={exampleMapLine} life={exampleLifeLineNoInterests} initialMode="life" />
        <MetroMap line={null} />
        <p className="text-sm text-muted">From the sample resume: the Sample tag sits beside the title on both lines.</p>
        <MetroMap line={exampleMapLine} life={exampleLifeLine} sample />
        <p className="text-sm text-muted">With &quot;Your choice&quot; goals: off the line, listed under the key, each with its tag and Remove from my goals.</p>
        <MetroMap line={exampleChoiceMapLine} />
        <p className="text-sm text-muted">
          Add a pitstop (FR-58): pitstops the person added hang off their goal&apos;s first pitstop as dashed spurs labelled ADDED BY YOU, in neutral
          colours. They are never numbered, never hold the train and never change the counts, gaps or match. Tap a spur for Edit and Remove; Add a pitstop
          opens the form (goal, a name of up to 40 characters, an optional free course from the catalog). Example data, so nothing is saved.
        </p>
        <MetroMap line={exampleOwnMapLine} />
        <p className="text-sm text-muted">
          Change of destination (C25): after a switch from Business Analyst to Data Analyst the earlier line leaves at Gaps and runs below in muted
          grey to a closed end, one &ldquo;Left here&rdquo; stop per goal left behind. Tap it for what came along, what stayed, Switch back and Hide earlier
          line; hidden, a dotted stub at Gaps shows it again. It never moves the train or counts toward Match. Example data, so nothing is saved.
        </p>
        <MetroMap line={exampleSwitchedMapLine} />
        <p className="text-sm text-muted">
          On your line (C13): people who turned on &ldquo;Show my pitstop on the map&rdquo;, in the side panel only, never on the drawing. The current
          pitstop shows 14 people with three connections by name (a link when they have a profile) and 2 more; Power BI only a count; each Other line
          panel the count at its crossing. Below 3 people nothing shows. Neutral text, never cobalt. Example data.
        </p>
        <MetroMap line={exampleMapLine} riders={exampleRiders} />
        <div className="grid max-w-md gap-4 rounded-[20px] border border-line bg-surface p-4">
          <PitstopPeople riders={exampleRiders[0]} />
          <PitstopPeople riders={exampleRiders[1]} />
        </div>
        <p className="text-sm text-muted">The switch, off by default, as in Settings &gt; Privacy (with its hint) and on Me. Example data, so nothing is saved.</p>
        <div className="grid max-w-xl gap-4">
          <MapShareSwitch initial={false} legend />
          <MapShareSwitch initial />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Departures (signed in)</h2>
        <p className="text-sm text-muted">
          Roles with readiness in words, filters, the All and My jobs tabs, the detail panel with Interview prep for this role (on Free: one question open,
          the rest locked; the MIS, trainer and freelance roles say it is coming), and &quot;Add a job you found&quot;. Then the same on Elite, and the page
          before a resume, whose add box links to the upload.
        </p>
        <DeparturesView
          jobs={exampleJobs}
          initialSaved={exampleSaved}
          initialApplied={exampleApplied}
          initialMine={exampleMine}
          resumeId="example"
          prep={exampleDeparturesPrep(exampleJobs, false)}
          demo
        />
        <p className="text-sm text-muted">
          My jobs (handoff 12m, prototype v48): feed jobs and jobs added from any site in one list, newest change first, with the filter chips, the source
          tag, Open the original, fit (still-open gaps as chips, &quot;Only for this job&quot; in muted words), dates, the private note under a lock, and the
          status chip with its menu. The pen opens the edit sheet. Closed rows are dimmed. Below 760 px (C24) each row folds to two lines: the
          title cut to one line beside the status chip, which still works, then company · the date that matters now · the gap count in muted words,
          with a chevron; tapping the lines opens the rest and tapping again closes it. Narrow the window to see it; phones page at 10. Below it, &quot;Add a job you found&quot;: try a Greenhouse,
          Lever, Ashby or SmartRecruiters link to see the hint turn green, then &quot;Add and check my gaps&quot; for &quot;Check these, then save&quot;.
          Then My jobs with nothing in it.
        </p>
        <DeparturesView
          jobs={exampleJobs}
          initialSaved={exampleSaved}
          initialApplied={exampleApplied}
          initialMine={exampleMine}
          initialTab="mine"
          resumeId="example"
          prep={exampleDeparturesPrep(exampleJobs, false)}
          demo
        />
        <DeparturesView jobs={exampleJobs.slice(1, 3)} initialTab="mine" resumeId="example" demo />
        <p className="text-sm text-muted">
          Shared from the phone (C21): &quot;Add a job you found&quot; opens filled with what the app sent, under the &quot;Shared from your phone&quot;
          banner with Clear, and checks it at once. Nothing is kept until Save. The Paste button in the link field shows where the browser can read
          the clipboard, and reads it only when tapped. Then a share whose hour passed.
        </p>
        <DeparturesView jobs={exampleJobs.slice(1, 2)} initialTab="mine" resumeId="example" shared={exampleShared} demo />
        <DeparturesView
          jobs={exampleJobs.slice(1, 2)}
          initialTab="mine"
          resumeId="example"
          shared={{ job: null, note: "That shared job has gone: we keep a share for an hour until you open it. Share it again, or paste it below." }}
          demo
        />
        <DeparturesView jobs={exampleJobs.slice(1, 3)} resumeId="example" prep={exampleDeparturesPrep(exampleJobs, true)} demo />
        <DeparturesView jobs={exampleJobs.slice(0, 3)} hasResume={false} prep={exampleDeparturesPrep(exampleJobs, false)} />
        <p className="text-sm text-muted">
          Live roles from public company job boards (docs/plans/departures-live-plan.md): &quot;Updated 19:42&quot; in the header, Apply on company site
          opening the post in a new tab and then asking &quot;Did you apply?&quot;, a role that closed on its company&apos;s board (off All; it stays in My jobs
          with its tracker, no Apply), and a post that names too few skills we know (no fit). Then the board before the first feed run.
        </p>
        <DeparturesView
          jobs={exampleLiveJobs}
          initialSaved={exampleLiveSaved}
          initialApplied={exampleLiveApplied}
          updated="Updated 19:42"
          resumeId="example"
          prep={exampleDeparturesPrep(exampleLiveJobs, false)}
          demo
        />
        <DeparturesView jobs={exampleLiveJobs.slice(1, 2)} updated="Updated 18 Oct" resumeId="example" demo />
        <p className="text-sm text-muted">
          &quot;Your places&quot; (FR-55): with places in Settings &gt; Pay and location, the City filter opens on Your places, the roles in those cities and
          remote roles when Remote is picked; Any city still lists every role. Then places with no roles yet: the empty state links to Settings.
        </p>
        <DeparturesView jobs={exampleJobs} places={["Remote", "Bengaluru"]} resumeId="example" demo />
        <DeparturesView jobs={exampleJobs.slice(0, 3)} places={["Kochi"]} resumeId="example" demo />
        <p className="text-sm text-muted">
          No open roles at all: the empty list points to the add box. Filters that hide every role offer Clear filters.
        </p>
        <DeparturesView jobs={[]} updated="Updated 07:00" resumeId="example" demo />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Job search and notice period (signed in)</h2>
        <p className="text-sm text-muted">
          &quot;Looking for a job&quot; off: Departures (and Arrivals, the same card) show the header and the off card only, and Today shows its card in the
          board&apos;s place. Turn on works here, nothing saves. Then the status line on Me, on and off, and Me&apos;s switches.
        </p>
        <JobSearchProvider initialOn={false}>
          <JobSearchPaused title="Departures" lede={DEPARTURES_LEDE} />
          <div className="max-w-md">
            <JobSearchOffToday />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <JobSearchStatus employer="Konkan Co-operative Bank" />
          </div>
        </JobSearchProvider>
        <JobSearchProvider initialOn>
          <div className="flex max-w-xs flex-col gap-3">
            <JobSearchStatus employer="Konkan Co-operative Bank" />
            <MeSearchSwitches />
          </div>
        </JobSearchProvider>
        <p className="text-sm text-muted">
          The notice period card, private: no days yet, 30 days picked (I have resigned asks for the date, then Start countdown), and a countdown
          from 1 Oct with 60 days, seen on 20 Oct (cobalt, since it is progress). Example data, so nothing saves.
        </p>
        <div className="grid max-w-3xl gap-4">
          <NoticeCard initial={{ days: null, resignedOn: null }} today="2026-10-20" />
          <NoticeCard initial={{ days: 30, resignedOn: null }} today="2026-10-20" />
          <NoticeCard initial={{ days: 60, resignedOn: "2026-10-01" }} today="2026-10-20" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Your profile (signed in)</h2>
        <p className="text-sm text-muted">
          The person&apos;s own profile with &quot;View as others&quot;, stories on a Board or List with the SMART check (a full one, &ldquo;Month-end
          reports&rdquo;, and a partial one with its hint, &ldquo;A branch report&rdquo;), and a role and a course marked &ldquo;Added by you&rdquo; with
          Edit and Delete. Example data, so nothing saves.
        </p>
        <MeView
          me={exampleMe}
          others={publicProfile(exampleMe, DEFAULT_SETTINGS)}
          whoSees={{ visibility: "Everyone signed in", link: "priya-n", shown: ["experience", "education", "skills", "certifications"] }}
          practice={exampleTrends}
          planCard={<MePlanCard plan={{ elite: false, badgeShown: false, since: null }} />}
          storyGoals={exampleStoryGoals}
        />
        <h3 className="text-lg font-semibold">Me editing: the forms</h3>
        <p className="text-sm text-muted">
          docs/plans/me-editing-plan.md: &ldquo;+ Add role&rdquo; and Edit on an added role, Education&apos;s &ldquo;+ Add&rdquo;, &ldquo;+ Add
          story&rdquo; and Edit (each part up to 400 characters with a live count, at least one box, an optional goal), the delete question, and the
          interests chips with remove and Add. Each opens inline on the page. Text others read refuses email addresses, phone numbers and links.
        </p>
        <MeEditGallery
          role={exampleMe.experience.find((e) => e.added) ?? exampleMe.experience[0]}
          education={exampleMe.education.find((e) => e.added) ?? exampleMe.education[0]}
          story={exampleMe.stories[2]}
          goals={exampleStoryGoals}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Share card (Post on LinkedIn)</h2>
        <p className="text-sm text-muted">
          LinkedIn share part 2: the first press asks before the card goes public; then Post on LinkedIn (LinkedIn&apos;s public share link), See your share
          card and Stop sharing. Example data, so nothing is shared.
        </p>
        <div className="grid gap-6 min-[760px]:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface p-4">
            <ShareCardControl token={null} origin="https://careermetro.example" />
          </div>
          <div className="rounded-lg border border-line bg-surface p-4">
            <ShareCardControl token={"x".repeat(43)} origin="https://careermetro.example" />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Certifications on a profile</h2>
        <p className="text-sm text-muted">
          Pending item 13: from accepted certificates and the resume. The owner sees every one, the reason a Credly check didn&apos;t verify one, an
          expired one marked, Check with Credly (example data, so nothing is checked) and Add to LinkedIn profile on a current verified one. Others see at most 5 current ones: Verified with Credly
          first, with the public badge link, then Added by the person.
        </p>
        <div className="grid gap-6 min-[760px]:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-4">
            <h3 id="design-certs-own" tabIndex={-1} className="text-[0.95rem] font-semibold">
              Your own profile
            </h3>
            <ProfileCertifications certs={exampleMe.certifications} mode="own" ownerName={exampleMe.name} headingId="design-certs-own" />
          </div>
          <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-4">
            <h3 className="text-[0.95rem] font-semibold">What others see</h3>
            <ProfileCertifications certs={publicProfile(exampleMe, DEFAULT_SETTINGS).certifications} mode="public" ownerName={exampleMe.name} />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Someone&apos;s profile (/u/username)</h2>
        <p className="text-sm text-muted">
          What a signed-in person sees at a profile link, worked out on the server from the owner&apos;s privacy switches: here with the target role
          and gaps turned on. Resume lines, pay, phone, email and notice period never show. Empty parts are left out.
        </p>
        <MeView me={publicProfile({ ...exampleMe, headline: "IT support moving into security operations" }, { ...DEFAULT_SETTINGS, showTargetRole: true, showGaps: true })} mode="public" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Nearby lines (Me and Map)</h2>
        <p className="text-sm text-muted">
          Roles sharing at least half their key skills, worked out by the matcher from a synthetic profile. On the Map each one that shares a goal is an
          interchange station (see the Map above). Below: the empty state, with and without a closest role.
        </p>
        <NearbyLinesList nearby={exampleNearby} changeRoleHref="/design" />
        <NearbyLinesList nearby={{ lines: [], closest: { slug: "data-scientist", title: "Data Scientist", shared: 2, total: 8 } }} />
        <NearbyLinesList nearby={{ lines: [], closest: null }} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Market (signed in)</h2>
        <p className="text-sm text-muted">
          Search, role and place pickers, the tile map in five plum steps with its key and list, the place panel, trend, pay bands, top cities, compare and
          Nearby lines. Every figure is example data; picking something opens /market. Below it, Mizoram picked: a thin place shows &quot;Not enough data&quot;.
        </p>
        <MarketView ids="design-market" params={{ place: "KA" }} nearby={{ nearby: exampleNearby, changeRoleHref: null, example: true }} today={new Date("2026-10-13T00:00:00Z")} market={exampleMarketData} />
        <MarketView ids="design-market-thin" params={{ place: "MZ", map: "pay", role: "soc-lead" }} nearby={{ nearby: null, changeRoleHref: null, example: true }} today={new Date("2026-10-13T00:00:00Z")} market={exampleMarketData} />
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-semibold">Market on live counts (signed in)</h2>
          <ExampleDataBadge />
        </div>
        <p className="text-sm text-muted">
          What signed-in people see (docs/plans/market-trends-plan.md): open roles on public company job boards with the day they were read and the undercount
          note, no pay anywhere (&quot;Pay comes later&quot;, no Median pay map), and the trend saying &quot;Counting since&quot; until it has 12 months. The counts
          here are synthetic: Data Analyst has 15 open in Karnataka (shown) and 14 in Maharashtra (hidden). Below it, an empty database (CI&apos;s, a new
          staging): every figure reads &quot;Not enough data&quot;. Last, the counts couldn&apos;t be read: only that line and Nearby lines show, no figure and no &quot;Not enough data&quot;.
        </p>
        <MarketView ids="design-market-live" params={{ place: "KA" }} nearby={{ nearby: exampleNearby, changeRoleHref: null, example: true }} today={LIVE_FIXTURE_NOW} market={designLive} />
        <MarketView ids="design-market-live-empty" params={{ place: "MH", map: "pay" }} nearby={{ nearby: null, changeRoleHref: null, example: true }} today={LIVE_FIXTURE_NOW} market={designLiveEmpty} />
        <MarketView ids="design-market-live-failed" params={{}} nearby={{ nearby: null, changeRoleHref: null, example: true }} today={LIVE_FIXTURE_NOW} market={designLiveFailed} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Match (signed in)</h2>
        <p className="text-sm text-muted">
          Ready now, then Within N weeks at the hours a week picked (3, 6 or 10). Worked out by the matcher from a synthetic profile with three goals
          proved; the open-job counts are made up. Below it, the empty state with no resume.
        </p>
        <MatchView list={exampleMatch} />
        <MatchView list={null} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Practice (signed in)</h2>
        <p className="text-sm text-muted">
          The skill picker (the person&apos;s goals, tagged current, ahead or met), a bank question with the answer box and word count, then the feedback
          card in words with A stronger answer and the confidence question. Example data, so nothing is saved: Get feedback shows made-up feedback. Below
          it, the feedback card open, a met goal (&quot;keeps it sharp&quot;) at 0 answers left, the empty state, and the confidence sparkline on its own.
        </p>
        <PracticeView view={examplePractice} sampleFeedback={exampleFeedback} />
        <PracticeView view={examplePractice} initial={{ answer: "A list can change and a tuple can't, so I use tuples for fixed records.", feedback: exampleFeedback }} />
        <PracticeView view={{ ...examplePracticeSpent, skills: examplePracticeSpent.skills.filter((s) => s.tag === "met") }} sampleFeedback={exampleFeedback} />
        <PracticeView view={{ skills: [], left: 10, noQuestions: ["Statistics", "Data visualization"], job: null }} />
        <PracticeView view={examplePracticeForJob} sampleFeedback={exampleFeedback} />
        <div className="max-w-[300px] rounded-lg border border-line bg-surface p-4">
          <ConfidenceSpark ratings={[1, 2, 2, 3, 4]} width={260} height={70} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Library (signed in)</h2>
        <p className="text-sm text-muted">
          Handoff 12a, FR-51: For your goals (default) with one card per open goal in map order, each with Learn (or Brush up for a goal that starts
          at proof) and Prove, the courses on today&apos;s ride marked On your ride (progress, so cobalt), and Finished from the person&apos;s own
          ticks. Search, type, length and Hindi filters, the details panel with Open on the source site, How the Library is picked, and the Your
          interests, Saved and Finished tabs. Real catalog links with made-up goals. Below it, the Library with no resume.
        </p>
        <LibraryView view={exampleLibrary} shelf={exampleEliteShelf(false)} />
        <LibraryView view={exampleLibraryNoResume} shelf={exampleEliteShelf(false)} />
        <p className="text-sm text-muted">
          Handoff 12l, Elite part 5: the fifth tab, Elite, holds the Elite shelf. On Free (lock on the tab), every card says what it is and Opens with
          Elite, with the locked panel&apos;s Turn on Elite (violet) to /elite; no link or step is sent. With Elite: paid courses as Coming soon slots (no
          maker, price or link until a licensing deal), playbooks and drills we wrote (Not yet checked until someone in the role checks them;
          production shows only checked ones) and free sources from the catalog, the person&apos;s goals first.
        </p>
        <LibraryView view={exampleLibrary} shelf={exampleEliteShelf(false)} tab="elite" />
        <LibraryView view={exampleLibrary} shelf={exampleEliteShelf(true)} tab="elite" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Timetable (signed in)</h2>
        <p className="text-sm text-muted">
          Handoff 10, FR-57, docs/plans/timetable-plan.md section 7: events picked only from the person&apos;s goals and interests, near the profile
          city or online, grouped as This week, Later this month and by month, 20 at a time with Show more. All, My goals and My interests, Include
          online and Show outside 25 km work on the screen. Each card has the date block, kind, place, time in IST, cost, organiser, at most five tags
          in the neutral style (an event is not progress), Save, I&apos;m going, Add to calendar (a .ics file with a reminder the evening before) and
          the organiser&apos;s page. The rail says why these show and holds the Monday digest switch (Timetable PR 5, shown off here) and Suggest an event (PR 6, below). Made-up events; the cricket
          meetup matches nothing, so it never shows, and the Mumbai summit is beyond 100 km. Then the same with no profile city (online only), with
          a long title and long place to check wrapping, with nothing matching, and with nothing matching where no event source covers the person&apos;s field yet (T181: it offers Suggest an event, Practice and the Map, never Me). I&apos;m going on an event with a goal tag asks once,
          &ldquo;Add it as a prep task for your SIEM goal?&rdquo; (one button a goal when it has several); yes puts one optional task on the ride on
          the event&apos;s day, and the card then says so with Take it off. &ldquo;Python for log analysis&rdquo; shows that state.
        </p>
        <TimetableView view={exampleTimetable} why={exampleTimetableWhy} choices={exampleTimetableChoices} />
        <TimetableView view={exampleTimetableNoCity} why={{ ...exampleTimetableWhy, interests: [] }} choices={exampleTimetableChoices} />
        <TimetableView view={designLongTimetable} why={exampleTimetableWhy} choices={exampleTimetableChoices} />
        <TimetableView view={exampleTimetableEmpty} why={{ goals: [], interests: ["Public speaking"] }} choices={exampleTimetableChoices} />
        <TimetableView view={exampleTimetableEmpty} why={{ goals: ["Financial modelling"], interests: ["Accounting"] }} choices={exampleTimetableChoices} covered={false} />
        <p className="text-sm text-muted">
          &ldquo;Send me this week&apos;s events&rdquo; (EventsDigestSwitch), the same switch on Timetable and in Settings &gt; Notifications, on
          ink like every switch. It saves at once; here it has no action, so it can&apos;t be changed. Off, then on.
        </p>
        <div className="flex max-w-[420px] flex-col gap-2 rounded-lg border border-line p-4">
          <EventsDigestSwitch initial={false} />
          <EventsDigestSwitch initial />
        </div>
        <p className="text-sm text-muted">
          &ldquo;Know an event?&rdquo; (SuggestEventForm, Timetable PR 6): it always says suggestions are reviewed before they appear, and that
          for now they all wait until the grievance officer is named. Suggest an event opens the form: the organiser&apos;s https link, name,
          organiser, kind, start and end in India time, online or a city and area, and the cost in words. Send for review is ink, not cobalt.
          With a count, it says how many of the person&apos;s own wait (other members never see them). Here it has no action, so a send says
          nothing was sent. Closed with two waiting, then open.
        </p>
        <div className="flex max-w-[360px] flex-col gap-4 rounded-lg border border-line p-4">
          <SuggestEventForm pending={2} />
          <SuggestEventForm initialOpen />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Library part 2: Save, I finished this, rides, reports and suggestions</h2>
        <p className="text-sm text-muted">
          docs/plans/library-part-2-plan.md: the bookmark on every row and in the details panel (pressed when saved), the Saved tab newest first with
          its count, &quot;I finished this&quot; (the person&apos;s own tick; it never fills a gap), Add to my rides, which reads On your rides
          once added, with Take it off my rides, and Link broken or out of date? Below, the Saved tab with an item added to the rides, then the report
          menu open, and the suggest panel with goal chips, with no goals (Other only) and with a pasted link. Toasts say what changed. Example data.
        </p>
        <LibraryView view={{ ...exampleLibrary, added: ["r3"], ticked: ["r10"] }} shelf={exampleEliteShelf(false)} tab="saved" initialSelected="r3" />
        <div className="grid gap-4 min-[760px]:grid-cols-3">
          <div className="rounded-lg border border-line p-4">
            <ReportLink title="DAX reference" initialOpen />
          </div>
          <SuggestPanel id="design-suggest-goals" goals={exampleLibrary.goals} />
          <SuggestPanel id="design-suggest-other" goals={[]} initialUrl="https://www.kaggle.com/learn/pandas" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Account settings (signed in)</h2>
        <p className="text-sm text-muted">
          Section list, Your plan (You&apos;re on Free with what Elite adds and See Elite; nothing can be bought), name, username with its
          availability check and headline, the locked email, how the person signs in, private pay, privacy (who can open the profile and what it
          shows, gaps, connection requests from, switches in ink, the Who sees what table and blocked people with Unblock), notifications (with
          Language: English, Hindi coming later, and the Weekly My jobs email switch with &quot;See this week&apos;s&quot;, C22, and the Monday events digest switch), Add from your phone (C21),
          download and delete with its DELETE check. Example data, so nothing saves. Then Blocked people with nobody blocked, and the weekly preview on a
          week when nothing is moving.
        </p>
        <div className="rounded-lg border border-line px-4 pt-6">
          <SettingsView data={exampleSettings} weekly={<WeeklyPreview view={exampleWeekly} name="Priya" />} />
        </div>
        <div className="max-w-[640px] rounded-lg border border-line p-4">
          <WeeklyPreview view={null} name="Priya" />
        </div>
        <div className="max-w-[640px] rounded-lg border border-line p-4">
          <BlockedPeople people={[]} />
        </div>
        <p className="text-sm text-muted">
          Pay and location with no places picked yet (the example above has Remote and Pune), and &quot;Allow message requests from people who aren&apos;t
          connections&quot; switched off (on above). Example data, so nothing saves.
        </p>
        <div className="flex max-w-[820px] flex-col gap-4 rounded-lg border border-line p-4">
          <SettingsDraft
            initial={{ ...exampleSettings.draft, city: "", openToWorkIn: [], settings: { ...exampleSettings.draft.settings, messageRequests: false } }}
            editable={false}
          >
            <LocationFields idPrefix="design-acc" />
            <MessageRequestsSwitch />
          </SettingsDraft>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Inbox (signed in)</h2>
        <p className="text-sm text-muted">
          Applications, people and message requests, the open chat with the interview-times picker, and the private availability panel. Example data, so
          nothing sends.
        </p>
        <InboxView threads={exampleThreads} />
        <p className="text-sm text-muted">
          Signed in, the availability panel has Usually free (FR-55): Monday to Friday by the picker&apos;s times, one row per day, with the summary worked out
          in code; set, then not set. Private: it only pre-ticks open times when a company asks for times. Example data, so nothing saves.
        </p>
        <div className="grid gap-4 min-[760px]:grid-cols-2">
          <div className="max-w-[300px] rounded-[20px] border border-line bg-surface p-4">
            <UsuallyFree initial={["mon 17:00", "mon 18:00", "tue 17:00", "tue 18:00", "wed 17:00", "wed 18:00", "thu 17:00", "thu 18:00", "fri 17:00", "fri 18:00"]} />
          </div>
          <div className="max-w-[300px] rounded-[20px] border border-line bg-surface p-4">
            <UsuallyFree initial={[]} />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Build your resume (signed in)</h2>
        <p className="text-sm text-muted">
          Seven sections one card at a time with the section list (numbered dots on phone) and a cobalt bar for sections done, then the review page:
          each line opens the answer it came from, &ldquo;Skills we found&rdquo; with sources, and the required &ldquo;Everything here is true and
          mine.&rdquo; tick. Example answers, so nothing saves.
        </p>
        <BuilderView data={{ ...exampleBuilder, roles: builderRoles, roleTools: builderRoleTools, roleLinks: builderRoleLinks }} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Elite (signed in)</h2>
        <p className="text-sm text-muted">
          Handoff 12l, FR-50: free in the beta, no billing. The /elite page on Free (the Turn on button in Elite violet, never cobalt), the Free and
          Elite table, the prices after the beta (not charged now, not final) and the verified tick, never for sale. Then the page with Elite on, the
          badge next to a name, the plan card on your own profile (Free, and Elite with the badge switch), and Account settings, Your plan, both ways.
          Violet is for Elite only. Example data, so nothing changes.
        </p>
        <EliteView plan={{ elite: false, badgeShown: false, since: null }} roleTitle="Cyber Security Analyst" />
        <EliteView plan={{ elite: true, badgeShown: true, since: "19 Oct 2026" }} idPrefix="design-elite-on" />
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface p-4">
          <span className="text-[1.2rem] font-semibold">
            Priya Nair
            <EliteBadge className="ml-2.5" />
          </span>
        </div>
        <MePlanCard plan={{ elite: false, badgeShown: false, since: null }} />
        <MePlanCard plan={{ elite: true, badgeShown: false, since: "19 Oct 2026" }} />
        <div className="grid gap-4 min-[760px]:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface p-4">
            <PlanCard plan={{ elite: false, badgeShown: false, since: null }} />
          </div>
          <div className="rounded-lg border border-line bg-surface p-4">
            <PlanCard plan={{ elite: true, badgeShown: true, since: "19 Oct 2026" }} />
          </div>
        </div>
        <p className="text-sm text-muted">Practice with Elite on: no daily cap of 10.</p>
        <PracticeView view={{ ...examplePractice, left: null }} sampleFeedback={exampleFeedback} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Where you stand (C26)</h2>
        <p className="text-sm text-muted">
          Handoff section 4, prototype v55: the level worked out from resume facts (never a title), the L1 to L8 ladder, Not quite right? with one
          step once, Your strengths with their resume lines, Behind your level, Skills we found and the title picker (a label only). Ink and grey
          only. Then the same screen after One step up: the move, its date and no more buttons. Example data, so nothing saves.
        </p>
        <WhereYouStand
          view={standPlain}
          name="Priya"
          levelNames={levelNames()}
          steppedAtText={null}
          next={
            <WhereNext
              level="L3"
              atLevel={[
                { slug: "security-analyst", title: "Security Analyst", level: "L3", reason: "Uses your Vulnerability scans and Linux" },
                { slug: "it-support-engineer", title: "IT Support Engineer", level: "L3", reason: "Uses your Active Directory and Ticketing" },
              ]}
              oneUp={[{ slug: "soc-lead", title: "SOC Lead", level: "L4", reason: "Uses your Incident notes and Vulnerability scans" }]}
            />
          }
        />
        <WhereYouStand view={standStepped} name="Priya" levelNames={levelNames()} steppedAtText="18 Nov 2026" />
        <p className="text-sm text-muted">
          Today after Decide later (Returning, no destination): Set your destination with the level and title, See roles near your level and
          Paste a job description; While you decide and the Timetable sit beside it, and the ride, goals and departures wait for a destination.
        </p>
        <SetDestinationCard destination={{ level: "L3", levelName: "Professional", titleLabel: "IT Support and Security Associate", resumeId: "example" }} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Interview prep (signed in)</h2>
        <p className="text-sm text-muted">
          Handoff 12l, FR-50 part 2: /mock with its three tabs. On Free, the locked panel with Turn on Elite (violet) over the question bank, 5
          questions open and the rest locked. With Elite: a timed test running (the clock turns ink in the last minute; cobalt is only the progress
          bar), then its review with the count right, the only number. The mock interview (part 3): locked on Free; the set-up (role, Quick or
          Full, focus, the AI note; Speaking shows only where the browser turns speech to text on the device); a quick round running with the
          countdown and the cobalt progress bar; the feedback in words with What worked and Add next time, a skipped question linking to the bank;
          and the screen when feedback isn&apos;t available today. No score anywhere. Example data from the real bank for Data Analyst, so nothing
          saves. Follow-ups (docs/plans/mock-followups-plan.md): the set-up note says the interviewer asks them; the round running on a follow-up
          from the bank (&quot;Follow-up · topic&quot;, Skip follow-up, the count and progress bar unchanged); the Elite bank listing each open
          question&apos;s follow-ups to study; the set-up for one job from My jobs (&quot;Practise for Example Analytics&quot;, the job&apos;s skills first, a skill with no questions skipped); a feedback item with the follow-up and its reply, and one with &quot;Follow-up skipped.&quot;
        </p>
        <MockView view={exampleMockPage("data-analyst", false)} tab="bank" />
        {exampleTimedTest && <MockView view={exampleMockPage("data-analyst", true, exampleTimedTest)} tab="test" />}
        {exampleTimedReview && <MockView view={exampleMockPage("data-analyst", true)} tab="test" initialReview={exampleTimedReview} />}
        <MockView view={exampleMockPage("grc-manager", true)} tab="test" />
        <MockView view={exampleMockPage("data-analyst", false)} tab="interview" />
        <MockView view={exampleMockPage("data-analyst", true)} tab="interview" />
        <MockView view={exampleMockPage("data-analyst", true, null, null, undefined, exampleJobPrep)} tab="interview" />
        <MockView view={exampleMockPage("data-analyst", true, null, exampleMockSession)} tab="interview" />
        <MockView view={exampleMockPage("data-analyst", true, null, exampleMockSession)} tab="interview" initialInterviewFollowUp={exampleMockFollowUp} />
        <MockView view={exampleMockPage("data-analyst", true)} tab="bank" />
        <MockView view={exampleMockPage("data-analyst", true)} tab="interview" initialInterviewResult={exampleMockResult} />
        <MockView
          view={exampleMockPage("data-analyst", true)}
          tab="interview"
          initialInterviewResult={{
            ...exampleMockResult,
            feedback: "unavailable_today",
            summary: null,
            items: exampleMockResult.items.map((i) => ({ ...i, whatWorked: null, addNextTime: null, followUp: i.followUp ? { ...i.followUp, answer: null } : null })),
          }}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Long lists and long text (Testing Run 7)</h2>
        <p className="text-sm text-muted">
          Lists that can grow show 20 rows, then &ldquo;Show more&rdquo; adds 20 at a time, with how many are left (T147); focus moves to the first new
          row. Below: My jobs with 24 jobs, whose first has a title with no spaces and a long note cut to three lines with Show more (T148); the Inbox
          with 24 chats, the first with a name too long for the list; Network with 24 connections; and the Library&apos;s Saved tab with 24 items. Long
          words wrap instead of pushing the page sideways (T143 to T145). Example data, so nothing saves.
        </p>
        <DeparturesView jobs={exampleJobs} initialMine={manyMine} initialTab="mine" resumeId="example" demo />
        <InboxView threads={manyThreads} />
        <NetworkView data={{ ...exampleNetwork, connections: manyConnections }} example={exampleSearch} />
        <LibraryView view={{ ...exampleLibrary, items: [...exampleLibrary.items, ...manySaved], saved: manySaved.map((i) => i.id) }} shelf={exampleEliteShelf(false)} tab="saved" />
        <p className="text-sm text-muted">
          Folded sections (C23, handoff section 11): a profile (Me, &ldquo;View as others&rdquo; and /u) with 14 roles, 14 education rows and 14
          stories. Every list section shows its first 3, newest first, then an outlined ink pill &ldquo;Show N more&rdquo; with a chevron
          (aria-expanded; focus stays on it); opened, it reads &ldquo;Show less&rdquo; and the section stays open until pressed again. Each story box
          folds on its own, in Board and List alike, and its count is the whole box&apos;s. The first role&apos;s company starts with an emoji, whose
          initial stays whole.
        </p>
        <MeView me={manyMe} mode="public" />
        <p className="text-sm text-muted">The short state: every section at 3 items or fewer shows them all, with no control.</p>
        <MeView me={shortMe} mode="public" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Network (signed in)</h2>
        <p className="text-sm text-muted">
          The &ldquo;Let people find me&rdquo; bar, then Connections, Requests, Sent and Find people with counts. Rows show the verified tick, handle,
          target role only when shown, skills in common and the date (never a city: only companies see it); Connect opens the how-you-know pick inline, Remove and Block confirm inline,
          and Report opens a reason pick inline (the Inbox&rsquo;s review queue). Find people has the optional filters Aiming for my role and Verified (matched on the
          server; no city filter, since only companies see a member&rsquo;s city). Below: &ldquo;On your line&rdquo; (Later) and the Mentors teaser (after the beta). Example data, so nothing sends; Find people shows
          example results.
        </p>
        <NetworkView data={exampleNetwork} example={exampleSearch} />
        <p className="text-sm text-muted">
          Empty Network: no connections (Find someone you know, Copy your profile link), and on the Requests and Sent tabs a next step each (Copy your
          profile link, Find someone you know).
        </p>
        <NetworkView data={{ ...exampleNetwork, connections: [], requests: [], sent: [], profileLink: "/u/arjun-m" }} example={exampleSearch} />
        <h3 className="text-lg font-semibold">On a profile: connect, shared counts and In common with you</h3>
        <p className="text-sm text-muted">
          The strip of shared counts, then interests both list, skills, &ldquo;Gaps and path&rdquo; (only when the viewer may see the owner&rsquo;s gaps
          and both aim at the role the owner shows) and mutual connections (only people both know). Then with nothing in common: no gaps shown and no
          mutual connections.
        </p>
        <ProfileConnect personId="ex-am" name="Arjun Mehta" initial="connected" inCommon={exampleInCommon} />
        <ProfileConnect personId="ex-ak" name="Aditi Kulkarni" initial="none" inCommon={{ skills: [], role: null, path: null, mutual: [] }} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Corporate (signed in)</h2>
        <p className="text-sm text-muted">
          Company sign-up (handoff 12f): Company, Verify, Company page, Review. Status badges, the test-mode code box, the anti-scam line and the
          second-admin banner. Example data, so nothing sends.
        </p>
        <div className="flex flex-wrap gap-2">
          <OrgStatusBadge status="pending" />
          <OrgStatusBadge status="verified" />
          <OrgStatusBadge status="suspended" />
        </div>
        <TestCodeBox code="042917" />
        <AntiScamLine />
        <SecondAdminBanner daysLeft={12} />
        <SecondAdminBanner daysLeft={0} />
        <div className="rounded-lg border border-line p-4">
          <OrgSignupForm />
        </div>
        <div className="rounded-lg border border-line p-4">
          <OrgSignupForm initial={exampleSignupDetails} startAt={1} />
        </div>
        <p className="text-sm text-muted">Corporate home for a Recruiter admin, with Team and access (people, access waiting for a code, a request).</p>
        <div className="rounded-lg border border-line p-4">
          <CorporateHome view={exampleCorporateHome} />
        </div>
        <p className="text-sm text-muted">Corporate for someone with no company role: set up a company, or confirm a role they were given.</p>
        <div className="rounded-lg border border-line p-4">
          <CorporateStart open />
        </div>
        <p className="text-sm text-muted">Corporate when a role&apos;s 180-day work-email re-check is due: access is paused until the person confirms the email again.</p>
        <div className="rounded-lg border border-line p-4">
          <RecheckPanel company="Example Labs" domain="example-labs.in" open />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Company review (admins only)</h2>
        <p className="text-sm text-muted">
          /admin/companies: one row per company waiting for review, suspended, or left with no Recruiter admin. Flags for no admin and a website on
          another domain; Verify, Suspend with a confirm step, and Verify again. Example data, so the buttons are off.
        </p>
        <AdminCompanyRow company={{ ...exampleReviewCompanies[0]!, id: "design-row-verify" }} pending={false} confirming={false} />
        <p className="text-sm text-muted">Suspend asks first.</p>
        <AdminCompanyRow company={{ ...exampleReviewCompanies[1]!, id: "design-row-confirm" }} pending={false} confirming />
        <p className="text-sm text-muted">The whole page, and the list with nothing left to review.</p>
        <div className="rounded-lg border border-line p-4">
          <CompanyReview companies={exampleReviewCompanies} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <CompanyReview companies={[]} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Current job checked by work email</h2>
        <p className="text-sm text-muted">
          FR-47: the profile above shows &quot;Verified with work email&quot; on the current job. Before a check, the owner sees Not verified and Verify
          with your work email (example data, so nothing is sent). Below, /admin/companies lists checks whose domain isn&apos;t that of a company
          CareerMetro verified under the employer&apos;s name: the company, the domain and the day, never the person.
        </p>
        <MeView
          me={{ ...exampleMe, experience: exampleMe.experience.map((e, i) => (i === 0 ? { ...e, check: { state: "not_verified" as const, month: null } } : e)) }}
          jobCheck={{ open: true }}
        />
        <div className="rounded-lg border border-line p-4">
          <JobCheckReview checks={exampleJobChecks} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <JobCheckReview checks={[]} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Not for me</h2>
        <p className="text-sm text-muted">
          FR-48: at the foot of a goal&apos;s pitstops on the Map. A required goal can be skipped anyway (it stays a gap, and the train passes it); a
          &quot;one of these&quot; goal can be swapped to another skill of its group; a skipped goal can be brought back. Example data, so nothing
          changes.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <NotForMe demo goal={{ ...notForMeGoal, notForMe: { kind: "skip", share: "Asked for in 75% of the job posts we checked for this role." } }} />
          <NotForMe
            demo
            goal={{
              ...notForMeGoal,
              skillId: "aws",
              name: "AWS",
              notForMe: { kind: "swap", current: "AWS", options: [{ skillId: "azure", name: "Microsoft Azure" }, { skillId: "gcp", name: "Google Cloud" }] },
            }}
          />
          <NotForMe demo goal={{ ...notForMeGoal, skipped: true }} />
        </div>
        <p className="text-sm text-muted">On Today, in an open goal: the same choices. A skipped goal leaves the list and comes back from the Map.</p>
        <div className="max-w-xl">
          <GoalsCard summary={notForMeToday} mapHref="/map" demo />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Held proofs (admins only)</h2>
        <p className="text-sm text-muted">
          /admin/proofs: certificates held because their credential id or Credly badge is already on another account. One row per claim with the person
          as first name and last initial, the reason in words, the date, how many other accounts hold it and the Credly badge page. Accept for this person
          and Reject. Example data, so the buttons do nothing.
        </p>
        <HeldProofRow proof={{ ...exampleHeldProofs[0]!, id: "5f4e3d2c-1b0a-4f9e-8d7c-6b5a4f3e2d1c" }} pending={false} />
        <p className="text-sm text-muted">The whole page, and the list with nothing left to review.</p>
        <div className="rounded-lg border border-line p-4">
          <ProofReview proofs={exampleHeldProofs} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <ProofReview proofs={[]} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Library review (admins only)</h2>
        <p className="text-sm text-muted">
          /admin/library: Broken links, one row per link with open reports (counts by reason, first report, the link check&apos;s last result) and
          links already hidden, with Hide link, Show again and Dismiss reports; Suggestions with the link (opened by the admin in a new tab, no
          referrer), the host, the goal chip and the date, with Accept, Already in the Library and Decline with its reason. No reporter or suggester
          is shown. Example data, so the buttons do nothing.
        </p>
        {/* Their own ids, so the rows below don't repeat the whole page's. */}
        <BrokenLinkCard row={{ ...exampleLibraryQueue.broken[0]!, id: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d" }} pending={false} />
        <BrokenLinkCard row={{ ...exampleLibraryQueue.broken[1]!, id: "6b7c8d9e-0f1a-4b2c-9d3e-4f5a6b7c8d9e" }} pending={false} />
        <SuggestionCard row={{ ...exampleLibraryQueue.suggestions[0]!, id: "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f" }} pending={false} />
        <p className="text-sm text-muted">The whole page, and the page with nothing waiting.</p>
        <div className="rounded-lg border border-line p-4">
          <LibraryReview queue={exampleLibraryQueue} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <LibraryReview queue={{ broken: [], suggestions: [] }} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Reports (admins only)</h2>
        <p className="text-sm text-muted">
          /admin/reports: open reports from chats and job pages, oldest first. The reason, what was reported with the message or job title, who reported
          it as first name and last initial, their note, and the deadlines; a passed one reads Overdue in words, not colour. Acknowledge, Action taken and
          Dismiss. Example data, so the buttons do nothing.
        </p>
        <ReportRow report={{ ...exampleReports[1]!, id: "7b6a5f4e-3d2c-4b1a-8f9e-8d7c6b5a4f3f" }} now={exampleReportsNow} pending={false} />
        <p className="text-sm text-muted">
          The removal tools (FR-46): a report about a message offers Hide message, and one that points at a person&apos;s account offers Suspend
          account. Each opens a small form in the row with a required reason and confirms; what is in force reads in words, never in a status colour.
          Below, the hidden messages and suspended accounts in force, each with its undo.
        </p>
        <ReportRow report={exampleOpenMessageReport} now={exampleReportsNow} pending={false} />
        <HiddenMessageRow message={{ ...exampleInForce.messages[0]!, id: "4c3b2a1f-0e9d-4c8b-9a7f-6e5d4c3b2a17" }} off={false} />
        <SuspendedAccountRow account={{ ...exampleInForce.accounts[0]!, id: "5d4c3b2a-1f0e-4d9c-8b8a-7f6e5d4c3b28" }} off={false} />
        <p className="text-sm text-muted">
          Junction (FR-61): a reported post held for review after reports. It says so in words and comes first; Hide post asks for the reason (admins
          only) and the rule it broke (the author&apos;s notice names the rule, and they can appeal). Below it, a hidden comment in force with Unhide and
          the removal record&apos;s legal hold.
        </p>
        <ReportRow report={{ ...exampleJunctionReport, id: "5e4d3c2b-1a0f-4e9d-8c7b-6a5f4e3d2c1c" }} now={exampleReportsNow} pending={false} />
        <HiddenJunctionRow item={{ ...exampleHiddenJunction[0]!, id: "6f5e4d3c-2b1a-4f0e-9d8c-7b6a5f4e3d2d" }} off={false} />
        <p className="text-sm text-muted">
          An open appeal with the removed text, the author&apos;s note and its 15-day deadline (Keep hidden or Show again, with a reason; a line says
          when the admin looking hid it), and &quot;Log a complaint or order&quot;, which puts an emailed complaint, a court order or a government notice
          into the queue with its clock from when it reached us.
        </p>
        <AppealRow appeal={{ ...exampleAppeals[0]!, id: "4d3c2b1a-0f9e-4d8c-9b7a-6f5e4d3c2b1a" }} now={exampleReportsNow} off={false} />
        <IntakeForm off={false} />
        <p className="text-sm text-muted">The whole page, and the list with nothing open.</p>
        <div className="rounded-lg border border-line p-4">
          <ReportReview reports={[exampleJunctionReport, ...exampleReports]} now={exampleReportsNow} inForce={{ ...exampleInForce, junction: exampleHiddenJunction }} />
          <JunctionModeration appeals={exampleAppeals} now={exampleReportsNow} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <ReportReview reports={[]} now={exampleReportsNow} inForce={{ messages: [], accounts: [] }} />
        </div>
        <p className="text-sm text-muted">
          Event suggestions (Timetable PR 6), below the reports on /admin/reports: the pending queue, oldest first, read only. Members&apos;
          suggestions stay pending until a grievance officer is named, so there is no button that publishes or declines one. Each row shows what
          was sent and when, with the link&apos;s host opening in a new tab, never who sent it. Made-up events; then the empty queue.
        </p>
        <EventSuggestionQueue queue={exampleSuggestionQueue} />
        <EventSuggestionQueue queue={{ total: 0, rows: [] }} />
        <p className="text-sm text-muted">
          Hand-entered events, last on /admin/reports: each event the team typed into src/content/manual-events.json from the organiser&apos;s own
          page, with its link, the day its date was checked and whether it is live, read only (they change only in a PR). Made-up events; then
          the empty list.
        </p>
        <ManualEventList rows={exampleManualEvents} />
        <ManualEventList rows={[]} />
        <p className="text-sm text-muted">
          /account/suspended: what a suspended person sees instead of any signed-in page, with the admin&apos;s reason and the grievance officer.
        </p>
        <div className="rounded-lg border border-line p-4">
          <SuspendedNotice reason="Asked people for money to book interviews." />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Corporate jobs (signed in)</h2>
        <p className="text-sm text-muted">
          Build step 3: job status badges, the Jobs list with counts (C7), the Post a job form with its Departures preview (C9), and the card candidates
          see on Departures with Report this job. Example data, so nothing saves.
        </p>
        <div className="flex flex-wrap gap-2">
          <JobStatusBadge status="draft" />
          <JobStatusBadge status="open" />
          <JobStatusBadge status="paused" />
          <JobStatusBadge status="closed" />
        </div>
        <div className="rounded-lg border border-line p-4">
          <JobsPanel jobs={exampleCorporateHome.jobs} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <JobsPanel jobs={{ counts: { draft: 0, open: 0, paused: 0, closed: 0 }, items: [], canPost: true, blocked: null }} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <JobForm data={{ ...exampleJobFormData, roles: roleOptions(), skills: skillOptions(), certificates: certificateOptions() }} initial={null} today="2026-10-13" />
        </div>
        <div className="max-w-[560px]">
          <PostedJobCard job={examplePostedJob} report={<JobReport jobId={examplePostedJob.id} title={examplePostedJob.title} />} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <PostedJobs jobs={[examplePostedJob, { ...examplePostedJob, id: "example-job-2", title: "Freelance QA tester", workType: "freelance", city: "Remote", oneOf: [], nice: [] }]} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Applications and the board (signed in)</h2>
        <p className="text-sm text-muted">
          Build step 4: Express apply (its preview and consent) on Departures (one card per state: can apply, applied, no resume, signed out), Match to this job in
          words, a job&apos;s six-lane board with the candidate drawer (open a card), and Arrivals: Moving forward, Offers (empty: where offers will
          land), Waiting to hear with the &quot;more applied&quot; count, Not this time with the line to the goal on the person&apos;s line, and Add to calendar on
          an accepted interview (a calendar file download). Then Arrivals with no applications. Example data, so nothing saves or moves.
        </p>
        <div className="rounded-lg border border-line p-4">
          <PostedJobs
            jobs={[
              examplePostedJob,
              { ...examplePostedJob, id: "example-job-3", title: "Weekend SOC analyst L1", workType: "part_time" },
              { ...examplePostedJob, id: "example-job-4", title: "Cloud security engineer", city: "Remote" },
              { ...examplePostedJob, id: "example-job-5", title: "Security engineer", city: "Hyderabad" },
            ]}
            states={{
              "example-job": { kind: "can_apply" },
              "example-job-3": { kind: "applied", stage: "shortlisted", withdrawn: false },
              "example-job-4": { kind: "no_resume" },
              "example-job-5": { kind: "signed_out" },
            }}
          />
        </div>
        <div className="flex flex-wrap gap-6">
          <div className="flex flex-col gap-2">
            <MatchDots match={exampleBoard.cards[0].match} />
            <MatchDots match={exampleBoard.cards[2].match} />
          </div>
          <div className="max-w-[520px] flex-1 rounded-lg border border-line p-4">
            <MatchList match={exampleCandidate.match} />
          </div>
        </div>
        <div className="rounded-lg border border-line p-4">
          <JobBoard board={exampleBoard} example={exampleCandidate} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <JobBoard board={{ ...exampleBoard, canMove: false, assignedOnly: true, cards: [], withdrawn: 0 }} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <ArrivalsView applications={exampleApplications} today="2026-10-12" goalLinks={{ a5: { name: "SIEM", pitstop: 3 } }} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <ArrivalsView applications={[]} today="2026-10-12" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Express apply (signed in)</h2>
        <p className="text-sm text-muted">
          Pending item 16: a posted job&apos;s Express apply criteria by name (signed out) and as met or not yet (signed in), neutral with icons since they
          aren&apos;t gaps; Express apply opens the preview dialog with exactly what the company receives, the note (300 characters, no email or phone) and
          the consent tick. Unmet criteria warn and never block. The company reads the note on the drawer&apos;s Profile tab and the criteria on Match to this
          job (open a card above). Example data, so nothing is sent.
        </p>
        <div className="grid gap-4 min-[900px]:grid-cols-2">
          <PostedJobCard
            job={examplePostedJob}
            criteria={exampleCriteria}
            apply={<ApplyPanel jobId={examplePostedJob.id} company={examplePostedJob.company} title={examplePostedJob.title} state={{ kind: "can_apply" }} example={exampleApplyPacket} />}
          />
          <PostedJobCard job={{ ...examplePostedJob, id: "example-job-signed-out", title: "SOC Analyst L1 (signed out)" }} />
        </div>
        <div className="grid gap-4 min-[900px]:grid-cols-2">
          <div className="rounded-lg border border-line p-4">
            <CriteriaList criteria={exampleCriteria} warn />
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-line p-4">
            <CriteriaList criteria={{ ...exampleCriteria, lines: exampleCriteria.lines.map((l) => ({ ...l, met: true })), met: 2 }} title="All met" />
            <CriteriaList criteria={exampleCriteria} compact />
            <CriteriaAsked names={examplePostedJob.criteria} />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Company chats (signed in)</h2>
        <p className="text-sm text-muted">
          Build step 5: Corporate Messages with the list and one application&apos;s chat (shared-with line, anti-scam line, Ask a question), a closed chat, the
          Interviewer&apos;s read-only view, and the candidate&apos;s side in the Inbox with the verified badge. Example data, so nothing sends.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <VerifiedBadge />
        </div>
        <div className="rounded-lg border border-line p-4">
          <CompanyMessages view={exampleCompanyMessages} chat={exampleCompanyChat} />
        </div>
        <div className="max-w-[720px]">
          <CompanyChat chat={{ ...exampleCompanyChat, applicationId: "a4", state: "closed" }} company="Example Labs" />
        </div>
        <div className="max-w-[720px]">
          <CompanyChat chat={{ ...exampleCompanyChat, applicationId: "a5", state: "suspended" }} company="Example Labs" />
        </div>
        <div className="rounded-lg border border-line p-4">
          <CompanyMessages view={{ ...exampleCompanyMessages, role: "interviewer", items: [] }} chat={null} />
        </div>
        <InboxView threads={exampleThreads.filter((t) => t.kind === "application")} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Find people (signed in)</h2>
        <p className="text-sm text-muted">
          Pending item 19: a verified company&apos;s Recruiter admins and Hiring HR search from one of their open jobs for people who turned on &ldquo;Let companies find
          me&rdquo;, ranked by Match, proven skills first, filtered by experience, target role and verified profile, one or several together (T44), each card showing
          the target role; the drawer shows the public profile parts and Match, and sends one message request. Then the refused page an
          Interviewer sees, the person&apos;s side in Settings (companies that viewed them, blocked companies), the request and accepted chat in their Inbox, and the
          company&apos;s found chat. Example data, so nothing sends.
        </p>
        <div className="rounded-lg border border-line p-4">
          <FindPeople view={exampleFindPeople} example={exampleFoundPerson} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <FindPeople view={{ ...exampleFindPeople, role: "interviewer", refusal: "interviewer", jobs: [], search: null, results: null, sent: [] }} />
        </div>
        <div className="max-w-[640px] rounded-lg border border-line p-4">
          <CompanyDiscovery data={exampleSettings.discovery} />
        </div>
        <InboxView threads={exampleFoundThreads} />
        {/* An accepted found chat while the person's job search is off (FR-52): it goes on, with one line saying so, and End chat. */}
        <InboxView threads={exampleFoundThreads.filter((t) => t.kind === "application").map((t) => ({ ...t, jobSearchOff: true }))} />
        {/* The same chat after End chat (FR-52): closed for both sides, with no report and no company block. End chat above opens its confirm. */}
        <InboxView threads={exampleFoundThreads.filter((t) => t.kind === "application").map((t) => ({ ...t, state: "closed" as const }))} />
        <div className="max-w-[720px]">
          <CompanyChat chat={exampleFoundChat} company="Example Labs" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Interviews (signed in)</h2>
        <p className="text-sm text-muted">
          Build step 6: Ask for times in a chat and the times offered, the candidate&apos;s slot picker in the Inbox, the drawer&apos;s Interviews tab for the job team
          and for an Interviewer (feedback form), Corporate Interviews, the scheduler (offered times, length, interviewers with busy times), and Arrivals with Next up,
          the 10-day strip and Accept or Decline (see the Arrivals examples above). Example data, so nothing changes.
        </p>
        <div className="max-w-[720px]">
          <CompanyChat chat={exampleTimesChat} company="Example Labs" />
        </div>
        <InboxView
          threads={exampleThreads
            .filter((t) => t.kind === "application")
            .slice(0, 1)
            .map((t) => ({ ...t, messages: [...t.messages.filter((m) => m.type !== "times"), exampleInboxAsk] }))}
        />
        <div className="grid gap-4 min-[900px]:grid-cols-2">
          <div className="rounded-lg border border-line p-4">
            <InterviewsTab applicationId="a1" data={exampleCandidate.interviews} />
          </div>
          <div className="rounded-lg border border-line p-4">
            <InterviewsTab applicationId="a1" data={exampleInterviewerCandidate.interviews} />
          </div>
        </div>
        <div className="rounded-lg border border-line p-4">
          <JobBoard board={exampleBoard} example={exampleCandidate} startTab="interviews" />
        </div>
        <div className="rounded-lg border border-line p-4">
          <CompanyInterviews view={exampleCompanyInterviews} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <Scheduler view={exampleScheduler} />
        </div>
        <div className="rounded-lg border border-line p-4">
          <Scheduler view={{ ...exampleScheduler, slots: [], days: [], interviews: [], teamWeek: [], waitingForTimes: true, refusal: "Your company can't arrange interviews until CareerMetro has verified it." }} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Overview and audit (signed in)</h2>
        <p className="text-sm text-muted">
          Build step 7: the Overview on Corporate for a Recruiter admin (counts only), for an Interviewer (only the candidates they interview) and with no open
          job, an ended &quot;Ask for times&quot; card, and the company&apos;s audit, Recruiter admins only. Example data.
        </p>
        <div className="flex flex-col gap-4">
          <OverviewPanel view={exampleOverview} />
          <OverviewPanel view={exampleInterviewerOverview} />
          <OverviewPanel view={{ ...exampleOverview, openJobs: 0, newApplications: 0, interviewsToday: 0, interviewsThisWeek: 0, unreadChats: 0, jobs: [] }} />
        </div>
        <div className="max-w-[720px]">
          <CompanyChat
            chat={{
              ...exampleTimesChat,
              messages: exampleTimesChat.messages.map((m) => (m.times ? { ...m, times: { offered: null, ended: "unanswered" as const } } : m)),
              canAskTimes: false,
            }}
            company="Example Labs"
          />
        </div>
        <div className="rounded-lg border border-line p-4">
          <CompanyAudit view={exampleAudit} olderHref="#older" />
        </div>
        <div className="rounded-lg border border-line p-4">
          <CompanyAudit view={{ ...exampleAudit, lines: [] }} olderHref={null} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">App shell (signed in)</h2>
        <p className="text-sm text-muted">
          Top bar on desktop, tab bar under 760 px, avatar menu with the @handle under the name (Admin shows only for admins). Sections not built yet show as Soon. The
          first frame has the Arrivals count, which hides with no resume and on the first day, and the notifications bell with its dot; Network and Library leave the top bar under
          1240 px and Market under 1000 px, as all three are in the menu. The second frame
          has Elite on: the violet award mark on the avatar, and &ldquo;Elite · beta&rdquo; and &ldquo;Elite is on&rdquo; in its menu.
        </p>
        <div className="h-96 rounded-lg border border-line">
          <AppShell embedded user={{ name: "Priya Nair", handle: "priya-n", initials: "PN", streakDays: 11, todayCounted: false, showStreak: true, canSignOut: false, inboxUnread: 2, isAdmin: true, arrivalsCount: 3, notificationsNew: 2 }}>
            <p className="text-sm text-muted">Page content goes here.</p>
          </AppShell>
        </div>
        <div className="h-96 rounded-lg border border-line">
          <AppShell embedded user={{ name: "Priya Nair", initials: "PN", streakDays: 11, todayCounted: false, showStreak: true, canSignOut: false, inboxUnread: 0, elite: true }}>
            <p className="text-sm text-muted">Page content goes here.</p>
          </AppShell>
        </div>
        <h3 className="text-lg font-semibold">Notifications bell</h3>
        <p className="text-sm text-muted">
          Between the streak and the Inbox (docs/plans/notifications-plan.md). With something new its label is &ldquo;Notifications, 2 new&rdquo; and a small
          ink dot shows (never cobalt, which means progress); with nothing new, no dot. Opening it marks everything read and the dot clears; rows that were
          new stay bold until it closes. Under 760 px the panel fills the screen under the top bar. Below: the bell with and without the dot (open either for
          the examples), the panel with each kind, and the empty panel.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2 text-sm text-muted">
            <NotificationsBell count={2} />2 new
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            <NotificationsBell count={0} />
            Nothing new
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <NotificationsBell count={0} startItems={exampleNotifications} />
          <NotificationsBell count={0} startItems={[]} />
        </div>
        <p className="text-sm text-muted">While a screen loads: the frame with an empty avatar and quiet blocks, never a blank page.</p>
        <div className="h-96 overflow-hidden rounded-lg border border-line">
          <AppShell embedded user={null}>
            <PageLoading />
          </AppShell>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-5">
          <h2 className="text-xl font-semibold">Your gaps</h2>
          <ProgressRoute current="Gaps" />
          <ReadinessCard
            readiness={{
              headline: "You're close: 3 gaps to close",
              explanation: "About 4 weeks at 5 hours a week. You already meet 7 of the 10 core skills.",
              estimatedHours: 19,
            }}
          />
          {/* "Asked in N of 10 postings" only where the role was measured on postings; the last example has no data. */}
          {exampleGaps.map((g, i) => (
            <GapCard key={g.skillId} gap={g} askedIn={["Asked in 7 of 10 postings", "Asked in fewer than 1 of 10 postings"][i] ?? null} />
          ))}
        </div>
        <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-5">
          <h2 className="text-xl font-semibold">Your path</h2>
          <ProgressRoute current="Path" />
          <PathSteps steps={exampleSteps} />
          <p className="text-sm text-muted">
            Below the steps, the way on is always there: signed in, Continue to Today (when Today shows this path, when it follows
            the same role on another resume, and when it follows another role); signed out, sign in or the waitlist. Once every step
            is done, the card after these takes its place.
          </p>
          <PathOnward next={{ kind: "today", ride: { is: "this-path" } }} />
          <PathOnward next={{ kind: "today", ride: { is: "other-resume" } }} />
          <PathOnward next={{ kind: "today", ride: { is: "other-check", roleTitle: "Data Engineer" } }} />
          <PathOnward next={{ kind: "sign-in", href: "/sign-in" }} />
          <PathEnd next={{ kind: "waitlist" }} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Team coverage</h2>
        <div className="grid max-w-xl gap-3">
          <SkillCoverageBar met={3} total={14} />
          <SkillCoverageBar met={9} total={14} />
          <SkillCoverageBar met={11} total={14} />
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Roles</h2>
        <DraftNotice />
        <div className="grid gap-4 sm:grid-cols-2">
          <RoleCard role={exampleRole} />
        </div>
        <div className="grid max-w-md gap-3">
          <PostingShareBar share={0.91} />
          <PostingShareBar share={0.2} />
          <PostingShareBar share={null} />
        </div>
        <RoleDay duties={exampleRole.dailyDuties} />
        <RoleSkillList skills={exampleRoleSkills} />
        <CertificationList certifications={exampleCerts} />
        <CertificationList certifications={[]} />
      </section>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Role picker</h2>
          <RolePicker
            resumeId="example"
            roles={exampleRoleOptions}
            suggestions={[
              { slug: "full-stack-developer", title: "Full Stack Developer (MERN)", experience: "1 to 5 years", met: 5, total: 10, shown: ["JavaScript", "Node.js", "SQL"], fits: true },
              { slug: "senior-backend-engineer", title: "Senior Backend Engineer", experience: "5 to 10 years", met: 4, total: 9, shown: ["Node.js", "SQL"], fits: false },
            ]}
            standIns={[{ id: "example-stand-in", title: "Fleet Planning Analyst", company: "Example Freight Pvt Ltd" }]}
            demo
          />
          <p className="text-sm text-muted">With a target role picked on Today before the upload: it shows first.</p>
          <RolePicker resumeId="example" roles={exampleRoleOptions} picked="data-analyst" demo />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Covered skills and rating</h2>
          <CoveredSkills
            title="Skills your resume already shows"
            open
            skills={[
              { skillId: "sql", skillName: "SQL", status: "met" },
              { skillId: "excel", skillName: "Excel", status: "met" },
            ]}
          />
          <CoveredSkills title="Good to have" skills={[{ skillId: "python", skillName: "Python", status: "missing" }]} />
          <GapRating analysisId="example" initial={null} demo />
          <p className="text-sm text-muted">
            &ldquo;Make this your destination?&rdquo; (C25), at the foot of a role&apos;s Gaps page: opening the page never switches the destination, only the
            button does. On the destination&apos;s own page the card says so instead. Example data, so nothing is saved.
          </p>
          <MakeDestination analysisId="example" roleTitle="Cloud Engineer" currentTitle="Data Analyst" choosable />
          <MakeDestination analysisId="example" roleTitle="Data Analyst" currentTitle={null} choosable={false} />
        </div>
      </section>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Job check form</h2>
          <JobCheck resumeId="example" roleSlug="data-analyst" roleTitle="Data Analyst" checks={[]} goals={{ skills: [], here: "/design" }} demo />
          <KeepInMyJobs demo />
          <h2 className="text-2xl font-semibold">To apply here (Path page)</h2>
          <p className="text-sm text-muted">&quot;Plan for this job&quot; opens the path with this section on top. The path below it stays as it is.</p>
          <ApplyHere
            checkId={exampleJobCheck.id}
            company={exampleJobCheck.company}
            title={exampleJobCheck.title}
            alsoGoals={exampleJobCheck.alsoGoals}
            onlyThisJob={exampleJobCheck.onlyThisJob}
            goals={{ skills: ["power-bi"], here: "/design" }}
            demo
          />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Job check result</h2>
          <p className="text-sm text-muted">Signed in: Power BI is a Your choice goal already, so it can be removed; the other skill can be added.</p>
          <JobCheckResult check={exampleJobCheck} resumeId="example" profileVersion={2} roleTitle="Data Analyst" planHref="/design" goals={{ skills: ["power-bi"], chosen: { "power-bi": "example-goal" }, here: "/design" }} demo />
          <p className="text-sm text-muted">Not signed in: goals are kept for an account.</p>
          <JobCheckResult
            resumeId="example"
            profileVersion={2}
            check={{ ...exampleJobCheck, id: "example-anonymous", alsoGoals: [], notAsked: [], covered: [], goodToHave: [], unknown: [] }}
            roleTitle="Data Analyst"
            planHref="/design"
            goals={{ skills: null, here: "/design" }}
            demo
          />
          <JobCheckResult
            resumeId="example"
            profileVersion={2}
            check={{ ...exampleJobCheck, id: "example-empty", company: "Sample Retail LLP", title: "MIS Executive", covered: [], alsoGoals: [], onlyThisJob: [], goodToHave: [], unknown: ["Tally"] }}
            roleTitle="Data Analyst"
            planHref="/design"
            goals={{ skills: [], here: "/design" }}
            demo
          />
        </div>
      </section>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Paste the job you want (L6 and up)</h2>
          <PostingDestinationForm resumeId="example" demo />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Make this job your destination</h2>
          <MakePostingDestination
            checkId="example"
            roleSlug="ciso"
            choices={[
              { slug: "ciso", title: "Chief Information Security Officer" },
              { slug: "director-information-security", title: "Director of Information Security" },
            ]}
            current={false}
            demo
          />
        </div>
      </section>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">My role isn&apos;t listed</h2>
          <StandInForm resumeId="example" initialTitle="Fleet Planning Analyst" demo />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">A job standing in for the role</h2>
          <StandInNote title="Fleet Planning Analyst" />
          <ReadinessCard
            readiness={{
              headline: "You cover 2 of the 5 skills this job asks for.",
              explanation: "As a rough estimate, about 28 hours of focused work closes the remaining gaps.",
              estimatedHours: 28,
            }}
          />
          <GapCard
            gap={{
              skillId: "statistics",
              skillName: "Statistics",
              status: "missing",
              resumeQuote: null,
              requirement: "Asked for in this job posting",
              explanation: "This job posting asks for Statistics.",
            }}
          />
          <UnknownSkills names={["Demand forecasting", "SAP WM"]} />
        </div>
      </section>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Resume upload</h2>
          <p className="text-sm text-muted">Local test notice: shown only while the stand-in Claude API is in use, never on production.</p>
          <LocalTestNotice demo />
          <UploadForm demo />
          <p className="text-sm text-muted">Press Read my resume with the box ticked to see the four reading steps (they never upload here).</p>
          <h3 className="text-lg font-semibold">Upload states</h3>
          <p className="text-sm text-muted">A slow reading (after 40 seconds), a file we can&rsquo;t read, and today&rsquo;s reading budget spent, signed in.</p>
          <UploadForm demo example="slow" />
          <UploadForm demo example={{ message: "Please upload a PDF or Word (.docx) file, or paste your resume as text.", code: "unsupported_type" }} />
          <UploadForm demo builder example={{ message: "We've reached today's capacity for the beta. Please try again tomorrow.", code: "busy", signedIn: true }} />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Resume check</h2>
          <p className="text-sm text-muted">
            Folded by section (C23): one section open at a time, starting with About you; the others show their heading and a one-line summary
            (&ldquo;1 role&rdquo;, &ldquo;2 degrees&rdquo;). The heading is the button (aria-expanded). A save that stops opens the section to fix.
          </p>
          <ProfileEditor resumeId="example" initial={exampleProfile} demo />
          <p className="text-sm text-muted">Shown above the check once the resume is confirmed.</p>
          <ResumeDownload resumeId="example" named={false} editable demo />
          <p className="text-sm text-muted">
            The sample resume (&ldquo;Try a sample resume&rdquo; on Today): this note tops the check, and the tag also marks the Resume card on Me
            (&ldquo;Sample resume&rdquo;).
          </p>
          <SampleResumeNote />
          <div className="flex items-center gap-2 text-sm">
            Sample resume <SampleTag />
          </div>
          <p className="text-sm text-muted">On Today while the sample is the current resume; the Map&rsquo;s header (Role line and Life line) carries the tag too.</p>
          <SampleLineNote />
        </div>
      </section>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <h2 className="text-2xl font-semibold">Screening check</h2>
          <p className="text-sm text-muted">On the Gaps page, against the target role: a two-column PDF with a photo and renamed headings.</p>
          <ScreeningCheck view={exampleScreeningPdf} resumeId="example" demo />
          <p className="text-sm text-muted">A Word file with a table, text boxes and header text, against a role with a &ldquo;one of these&rdquo; group.</p>
          <ScreeningCheck view={exampleScreeningDocx} resumeId="example" demo />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <p className="text-sm text-muted">Against a pasted job the resume fully covers, from a clean Word file.</p>
          <ScreeningCheck view={exampleScreeningReady} resumeId="example" demo />
          <p className="text-sm text-muted">Pasted resume text: no layout to check.</p>
          <ScreeningCheck view={exampleScreeningPasted} resumeId="example" demo />
          <p className="text-sm text-muted">Uploaded before the check: no flags, so it asks for the file again and never guesses.</p>
          <ScreeningCheck view={exampleScreeningOld} resumeId="example" demo />
          <p className="text-sm text-muted">The sample resume: no download, since it is a made-up person&apos;s.</p>
          <ScreeningCheck view={{ ...exampleScreeningPasted, sample: true }} resumeId="example" demo />
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Junction (signed in)</h2>
        <p className="text-sm text-muted">
          The community board (FR-61), behind JUNCTION_ENABLED. The composer: four kinds, a title and an optional body with their counts, one link (a
          Library link shows its card), Post to My route and up to 3 interests, and &ldquo;Show where I am on my line&rdquo;, off by default and
          drawn live from the goal. Post is ink, not cobalt. Then the composer without a resume (My route can&apos;t be picked) and the house rules
          asked once before the first post. Example data, so nothing is sent.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <JunctionComposer data={exampleComposer} />
          <div className="flex flex-col gap-4">
            <JunctionComposer data={exampleComposerNoRoute} />
            <JunctionRulesGate />
          </div>
        </div>
        <p className="text-sm text-muted">
          The feed tabs as links (the open one says so), and My interests with its chip row. Then a page of posts: a Win with the goal line, a
          Resource with its Library card that a connection reshared (Following), and your own Question inside its 30-minute edit window (Edit,
          Delete). Upvote, Reshare and Save are toggles that say their state in words.
        </p>
        <FeedTabs feed="top" />
        <FeedTabs feed="interests" interests={exampleComposer.interests} interestId={exampleComposer.interests[0]!.id} />
        <PostList page={{ posts: exampleJunctionPosts, nextCursor: null }} now={exampleJunctionNow} empty={EMPTY_TEXT.top} />
        <p className="text-sm text-muted">Your own posts as only you see them: held for review after reports, and hidden with the way to appeal (Your posts offers Pin to profile).</p>
        <PostList page={{ posts: [exampleHeldPost, exampleHiddenPost], nextCursor: null }} now={exampleJunctionNow} empty="" pins={{ [exampleHeldPost.id]: 1 }} />
        <p className="text-sm text-muted">Each tab&apos;s empty state, and the Library card and goal line on their own.</p>
        <div className="grid gap-3 md:grid-cols-2">
          <PostList page={{ posts: [], nextCursor: null }} now={exampleJunctionNow} empty={EMPTY_TEXT.route} />
          <PostList page={{ posts: [], nextCursor: null }} now={exampleJunctionNow} empty={EMPTY_TEXT.following} />
          <CatalogCard item={exampleJunctionPosts[1]!.catalog!} href={exampleJunctionPosts[1]!.link!.url} />
          <GoalLine goal={exampleJunctionPosts[0]!.goal!} />
        </div>
        <p className="text-sm text-muted">
          A post&apos;s page: the post, its comments (upvote someone else&apos;s, Report it inline, Delete your own) and the comment box. Below it,
          the report panel open, with Junction&apos;s reasons; sending shows the reference and the time we act by.
        </p>
        <div className="flex max-w-[760px] flex-col gap-3">
          <PostCard post={exampleJunctionPosts[0]!} now={exampleJunctionNow} detail />
          <section aria-label="Comments, example" className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-4">
            <CommentList comments={exampleJunctionComments} now={exampleJunctionNow} />
            <CommentBox postId={exampleJunctionPosts[0]!.id} />
            <CommentList comments={[]} now={exampleJunctionNow} />
          </section>
          <JunctionReportPanel target="post" targetId={exampleJunctionPosts[0]!.id} focusOnOpen={false} />
        </div>
        <p className="text-sm text-muted">
          Your Junction (/junction/mine): notices on your hidden post and comment, one with Appeal (30 days) and one already appealed, then the tabs.
        </p>
        <div className="flex max-w-[760px] flex-col gap-3">
          <RemovalNotices notices={exampleNotices} />
          <MineTabs tab="posts" />
        </div>
        <p className="text-sm text-muted">
          The rail: Your posts, Your interests (the same rows as Me, through Me&apos;s editor), On your route this week, and the house rules with
          the Grievances page.
        </p>
        <div className="max-w-[340px]">
          <JunctionRail data={exampleRail} />
        </div>
        <p className="text-sm text-muted">
          On Junction on a profile: pinned posts (up to 3) for someone who may open it, and on your own Me with the &ldquo;Junction posts&rdquo;
          switch. Then Today&apos;s On your line card with a tip from a Junction post and &ldquo;Ask on Junction&rdquo; as a link.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <PinnedPosts name="Arjun" posts={exampleJunctionPosts.slice(0, 2)} total={7} now={exampleJunctionNow} />
          <PinnedPosts name="Priya" posts={[exampleJunctionPosts[2]!]} total={3} now={exampleJunctionNow} own />
          <OnYourLineCard line={exampleOnYourLine} junction label="On your line, with Junction on" />
        </div>
      </section>
      <p className="font-mono text-xs text-muted">All names, numbers and dates on this page are examples.</p>
    </div>
  );
}
