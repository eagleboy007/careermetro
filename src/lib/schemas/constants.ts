/**
 * Constants the browser needs, kept apart from the Zod schemas so client components can import them without
 * shipping Zod and every schema to phones. The schema files re-export them.
 */
export const WORK_TYPES = ["Full time", "Part time", "Freelance"] as const;
export const APPLY_STAGES = ["Applied", "Heard back", "Interview", "Offer"] as const;
export const STORY_BOXES = ["Ownership", "Problem solving", "Delivering results", "Learning", "Working with others", "Speaking up"] as const;
export const SMART = ["S", "M", "A", "R", "T"] as const;
export const LIFE_ROWS = ["journey", "education", "work", "certificates", "interests"] as const;
/** FR-15: the weekly hours a user can pick, and the default. */
export const WEEKLY_HOURS = [3, 5, 8, 10] as const;
export const DEFAULT_WEEKLY_HOURS = 5;
/** Match (handoff 12i): the hours a week its select offers, the default, and how many weeks ahead a role may be and still show. */
export const MATCH_HOURS = [3, 6, 10] as const;
export const DEFAULT_MATCH_HOURS = 6;
export const MATCH_MAX_WEEKS = 26;
export const USER_STATES = ["no_resume", "first", "returning"] as const;
/** "Check against a job" (role-suggest-plan.md part B): how long a pasted posting and its labels may be. */
export const JOB_TEXT_MIN = 200;
export const JOB_TEXT_MAX = 12_000;
export const JOB_COMPANY_MAX = 100;
export const JOB_TITLE_MAX = 120;
/**
 * The one display limit for a job's title and company on Practice, the mock round and Today (T140): the builders clip
 * to it with "…" (jobName in src/lib/my-jobs/store.ts), so a long feed or board title is shortened, never rejected.
 * The feed stores titles up to the same 160 (feed-rules.mjs).
 */
export const JOB_TITLE_SHOWN = 160;
export const JOB_COMPANY_SHOWN = 120;

/* My jobs (handoff 12m, docs/plans/application-tracker-plan.md) ------------------------------------------------------ */

/** A job's status, in the status menu's order. Its stage in job_saves is its place here: Saved has none, Applied is 1. */
export const MY_JOB_STATUSES = ["saved", "applied", "heard", "interview", "offer", "no", "withdrawn"] as const;
export const MY_JOB_STATUS_LABELS: Record<(typeof MY_JOB_STATUSES)[number], string> = {
  saved: "Saved",
  applied: "Applied",
  heard: "Heard back",
  interview: "Interview",
  offer: "Offer",
  no: "Not this time",
  withdrawn: "Withdrawn",
};
/** The list's filter chips: Applied takes Heard back too, Interview takes Offer, Closed takes Not this time and Withdrawn. */
export const MY_JOB_FILTERS = ["all", "saved", "applied", "interview", "closed"] as const;
export const MY_JOB_FILTER_LABELS: Record<(typeof MY_JOB_FILTERS)[number], string> = {
  all: "All",
  saved: "Saved",
  applied: "Applied",
  interview: "Interview",
  closed: "Closed",
};
/** Jobs in My jobs a person, feed jobs and added ones together. A new one past it is refused. */
export const MY_JOBS_MAX = 300;
export const MY_JOB_NOTE_MAX = 2000;
export const MY_JOB_URL_MAX = 2000;
export const MY_JOB_CITY_MAX = 60;
/** The person's own copy of an added job's description (Milin, 2026-10-28). */
export const MY_JOB_DESCRIPTION_MAX = 20_000;

/* Library (FR-51, handoff 12a) --------------------------------------------------------------------------------------- */

export const LIBRARY_TABS = ["goals", "interests", "saved", "finished", "elite"] as const;
export const LIBRARY_TAB_LABELS: Record<(typeof LIBRARY_TABS)[number], string> = {
  goals: "For your goals",
  interests: "Your interests",
  saved: "Saved",
  finished: "Finished",
  elite: "Elite",
};
/** The Elite shelf's groups (handoff 12l, Elite part 5), in the order the shelf shows them. */
export const ELITE_SHELF_GROUPS = ["course", "playbook", "drill"] as const;
export const ELITE_SHELF_GROUP_LABELS: Record<(typeof ELITE_SHELF_GROUPS)[number], string> = {
  course: "Paid courses",
  playbook: "Playbooks and walkthroughs",
  drill: "Drills and labs",
};
/** The catalog's resource kinds (FR-17), the Library's type filter. */
export const LIBRARY_KINDS = ["course", "video", "docs", "practice"] as const;
export const LIBRARY_KIND_LABELS: Record<(typeof LIBRARY_KINDS)[number], string> = { course: "Course", video: "Video", docs: "Docs", practice: "Practice" };
/** The language a resource is taught in; a catalog entry without one is English. */
export const LIBRARY_LANGUAGES = ["English", "Hindi"] as const;
/** The length filter: under 1 hour, under 5 hours (prototype v44). */
export const LIBRARY_LENGTHS = [60, 300] as const;

/* Library part 2 (docs/plans/library-part-2-plan.md): the person's own Saved, finished and on-ride marks, reports
 * of a broken link and suggested free resources. */

/** The three marks a person sets on a resource (user_resources): the bookmark, "I finished this" and Add to my rides. */
export const LIBRARY_MARKS = ["saved", "finished", "onRide"] as const;
/** Save, finish and ride changes one person makes a day, each try counted. */
export const LIBRARY_CHANGES_PER_DAY = 300;
/** Items one person can have on their rides at once. */
export const ON_RIDE_MAX = 5;
/** The Library's whole catalog (about 680 resources on 29 Oct, 2,162 on 31 Oct), and each list of marks that points into it, with room to grow. */
export const LIBRARY_ITEMS_MAX = 20_000;
/** Items longer than this are split into daily parts on the ride. */
export const RIDE_SPLIT_OVER_MINUTES = 60;
/** One daily part of a long item. */
export const RIDE_PART_MINUTES = 25;
/** Why someone reports a link (resource_reports.reason). There is no note, so nothing typed is kept. */
export const RESOURCE_REPORT_REASONS = ["broken", "not_free", "outdated", "other"] as const;
export const RESOURCE_REPORT_REASON_LABELS: Record<(typeof RESOURCE_REPORT_REASONS)[number], string> = {
  broken: "Link is broken",
  not_free: "Not free any more",
  outdated: "Out of date",
  other: "Something else",
};
export const RESOURCE_REPORT_STATUSES = ["open", "hidden", "dismissed"] as const;
/** Reports one person files a day. */
export const RESOURCE_REPORTS_PER_DAY = 10;
export const SUGGESTION_STATUSES = ["open", "accepted", "duplicate", "declined"] as const;
export const SUGGESTION_DECLINE_REASONS = ["not_free", "paywall", "affiliate", "off_topic", "other"] as const;
export const SUGGESTION_DECLINE_LABELS: Record<(typeof SUGGESTION_DECLINE_REASONS)[number], string> = {
  not_free: "Not free",
  paywall: "Paid wall",
  affiliate: "Affiliate",
  off_topic: "Off topic",
  other: "Other",
};
/** Suggestions one person sends a day, and how many can wait for a reviewer at once. */
export const SUGGESTIONS_PER_DAY = 5;
export const SUGGESTIONS_OPEN_MAX = 30;
/** The longest link a suggestion keeps. */
export const SUGGESTION_URL_MAX = 500;

/* Me editing (docs/plans/me-editing-plan.md, v44 gap item 23): roles and education added by hand, stories and interests. */

/** Rows one person can keep: added roles, added education, stories and interests. */
export const ME_ROLES_MAX = 20;
export const ME_EDUCATION_MAX = 12;
export const STORIES_MAX = 50;
export const INTERESTS_MAX = 30;
/** Adds, edits and deletes on Me one person makes a day, each try counted. */
export const ME_EDITS_PER_DAY = 100;
export const ME_ROLE_TEXT_MAX = 120;
export const ME_EDUCATION_TEXT_MAX = 160;
export const ME_EDUCATION_YEAR_MAX = 40;
export const STORY_TITLE_MAX = 120;
export const STORY_WHERE_MAX = 120;
/** Each of Situation, Task, Action and Result. */
export const STORY_PART_MAX = 400;
export const INTEREST_MAX = 40;
/** Where a story came from. Only "user" is written in v1; the others are kept for drafting later (plan choice 1). */
export const STORY_SOURCES = ["user", "resume", "goal", "college"] as const;
/** What Me shows when text others read carries contact details or a link (plan choice 8). */
export const ME_CONTACT_TEXT = "Leave out email addresses, phone numbers and links.";

/* Corporate (dev/corporate-plan.md, handoff 12e and 12f) ------------------------------------------------------------ */

export const ORG_TYPES = ["company", "college", "training_partner"] as const;
export const ORG_TYPE_LABELS: Record<(typeof ORG_TYPES)[number], string> = { company: "Company", college: "College", training_partner: "Training partner" };
/** pending until CareerMetro checks the company by hand; suspended stops it until it is reviewed again. */
export const ORG_REVIEW_STATUSES = ["pending", "verified", "suspended"] as const;
export const ORG_STATUS_LABELS: Record<(typeof ORG_REVIEW_STATUSES)[number], string> = {
  pending: "Waiting for verification",
  verified: "Verified company",
  suspended: "Suspended",
};
/** What the company review page (/admin/companies) can do to a company. */
export const REVIEW_DECISIONS = ["verify", "suspend"] as const;
export const ORG_ROLES = ["admin", "hiring", "interviewer"] as const;
export const ORG_ROLE_LABELS: Record<(typeof ORG_ROLES)[number], string> = { admin: "Recruiter admin", hiring: "Hiring HR", interviewer: "Interviewer" };
/** One code check serves both: joining a company, and later the verified current job (handoff 12d). */
export const WORK_EMAIL_PURPOSES = ["org_member", "current_job"] as const;
/** A work-email check of the current job (FR-47): matched the company, waiting for an admin, or refused by one. */
export const JOB_EMAIL_CHECK_STATUSES = ["verified", "review", "refused"] as const;
export type JobEmailCheckStatus = (typeof JOB_EMAIL_CHECK_STATUSES)[number];
/** The side of the profile a work-email check was made on (T95): a resume role or a role added on Me. */
export const JOB_CHECK_SOURCES = ["resume", "added"] as const;
export const ORG_INVITE_KINDS = ["invite", "request"] as const;
export const ORG_SIZES = ["1 to 10", "11 to 50", "51 to 200", "201 to 1,000", "More than 1,000"] as const;
export const ORG_INDUSTRIES = ["Financial services and fintech", "IT services", "Cybersecurity", "Software product", "Education", "Other"] as const;
export const ORG_ABOUT_MAX_CHARS = 400;
/** On every company screen, job and application chat (dev/corporate-plan.md, Abuse and compliance). */
export const ANTI_SCAM_LINE = "Companies never ask for money, OTPs or bank details. Report anyone who does.";
/** What a person sees when someone tries to set up a company whose domain is taken. Never names its admins. */
export const DOMAIN_TAKEN_TEXT = "This company is already on CareerMetro. Ask one of its Recruiter admins to add you.";
/** Re-checking a work email (every 180 days) while no email sender exists (production before pending item 21). */
export const RECHECK_CLOSED_TEXT =
  "We can't send work-email codes yet, so your company access stays paused until we can. Your personal CareerMetro account isn't affected.";

export const SIGNUP_CLOSED_TEXT = "Company sign-up opens soon.";
/** "Your choice" goals one person may have: goals they add themselves, such as from a job check's "Only for this job". */
export const MAX_CHOICE_GOALS = 20;
/** Certificates on our list that fill one goal, all of them (178 certificates in all on 30 Oct, 120 of them filling a goal), with room to grow. */
export const GOAL_CERTIFICATES_MAX = 400;
/** A role someone looked for and we don't have (role_requests): its title is cut to this many characters. */
export const ROLE_REQUEST_TITLE_MAX = 80;

/* Corporate jobs (dev/corporate-plan.md build step 3; handoff 12g, C9) ---------------------------------------------- */

export const JOB_STATUSES = ["draft", "open", "paused", "closed"] as const;
export const JOB_STATUS_LABELS: Record<(typeof JOB_STATUSES)[number], string> = { draft: "Draft", open: "Open", paused: "Paused", closed: "Closed" };
export const JOB_WORK_TYPES = ["full_time", "part_time", "freelance"] as const;
/** As Departures shows work type (WORK_TYPES). */
export const JOB_WORK_TYPE_LABELS: Record<(typeof JOB_WORK_TYPES)[number], (typeof WORK_TYPES)[number]> = {
  full_time: "Full time",
  part_time: "Part time",
  freelance: "Freelance",
};
export const JOB_TEAM_ROLES = ["owner", "hiring", "interviewer"] as const;
export const JOB_TEAM_ROLE_LABELS: Record<(typeof JOB_TEAM_ROLES)[number], string> = { owner: "Owner", hiring: "Hiring HR", interviewer: "Interviewer" };
/** Handoff 12g: Required at most 8. One-of groups and nice-to-have are capped so a job stays readable. */
export const JOB_REQUIRED_MAX = 8;
export const JOB_ONE_OF_GROUPS_MAX = 4;
export const JOB_ONE_OF_SIZE_MIN = 2;
export const JOB_ONE_OF_SIZE_MAX = 6;
export const JOB_NICE_MAX = 10;
export const JOB_CITY_MAX = 60;
/** People on one job's team besides its owner. */
export const JOB_TEAM_MAX = 20;
/** The three ticks before a job opens (handoff 12g). */
export const JOB_HONESTY_CHECKS = [
  { key: "real", text: "This job is real and open now." },
  { key: "noFee", text: "We never ask candidates for a fee, deposit or paid training." },
  { key: "fair", text: "The requirements don't screen people out by gender, religion, caste, age, disability or marital status." },
] as const;
/** Why a company can't open jobs now, in words (jobsBlocked in src/lib/corporate/rules.ts). */
export const JOBS_BLOCKED_TEXT = {
  pending: "Jobs can open once we've verified your company, usually within one working day. You can save drafts meanwhile.",
  suspended: "This company is suspended while we review it, so its jobs can't open and open jobs are hidden from candidates.",
  second_admin: "Add a second Recruiter admin to open jobs. Every company keeps two, so it is never locked out.",
} as const;
/** On a posted job when applying isn't possible from here: signed out, or the /design page. */
export const APPLY_SOON_TEXT = "Sign in to apply on CareerMetro.";

/* Applications and the board (dev/corporate-plan.md build step 4; handoff 12e and section 9) ------------------------- */

/** The six lanes, in board order. Candidates see the same stages on Arrivals. */
export const APPLICATION_STAGES = ["applied", "shortlisted", "ai", "team", "offer", "not_this_time"] as const;
export const APPLICATION_STAGE_LABELS: Record<(typeof APPLICATION_STAGES)[number], string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  ai: "Level 1 AI interview",
  team: "Level 2 team",
  offer: "Offer",
  not_this_time: "Not this time",
};
/** One line under each lane's name on the board. */
export const APPLICATION_STAGE_HINTS: Record<(typeof APPLICATION_STAGES)[number], string> = {
  applied: "New, not reviewed",
  shortlisted: "Picked for interview",
  ai: "Off until the AI interviewer exists",
  team: "With your interviewers",
  offer: "Sent, waiting on reply",
  not_this_time: "Closed with a note",
};
/** "Can join" (never the notice period itself), as the candidate picks it on applying. */
export const CAN_JOIN = ["now", "30", "60", "90"] as const;
export const CAN_JOIN_LABELS: Record<(typeof CAN_JOIN)[number], string> = {
  now: "Immediately",
  "30": "Within 30 days",
  "60": "30 to 60 days",
  "90": "60 to 90 days",
};
/** What an application event records: the application, a move between lanes, or the candidate withdrawing. */
export const APPLICATION_EVENT_KINDS = ["applied", "moved", "withdrawn"] as const;
/** "Not this time" needs a note the candidate reads on Arrivals. */
export const NOT_THIS_TIME_NOTE_MIN = 10;
export const NOT_THIS_TIME_NOTE_MAX = 500;
/** How a job's requirement reads for a company: worked out by the deterministic matcher, never by the model. */
export const MATCH_WORDS = { proved: "Proved", on_resume: "On resume, not proved", not_on_resume: "Not on resume" } as const;
/** The consent screen on applying (DPDP Act): what the company sees, and what it never sees. */
export const APPLY_SHARES = [
  "Your name, and your experience and education as job titles, employers and dates",
  "Certifications on your resume",
  "How your skills match this job, in words: Proved, On resume, or Not on resume",
  "Which of this job's Express apply criteria your accepted proof meets",
  "When you can join, and your note if you write one",
] as const;
export const APPLY_NEVER = "Never sent: your gaps, path, goals, pay, phone, email, notice period, resume lines, streak or other applications.";

/**
 * The preview is a snapshot, but the company's drawer reads the profile and proof live (T51, decision in
 * dev/express-apply-plan.md), so the preview says so.
 */
export const PREVIEW_LIVE_NOTE = "If you update your profile or add proof later, the company sees the latest.";

/* Express apply (pending item 16; dev/express-apply-plan.md) --------------------------------------------------------- */

/** The note sent with an application, after trimming. */
export const APPLICATION_NOTE_MAX = 300;
/** Why a note was refused: same rule as the headline, since a company reads it. */
export const APPLICATION_NOTE_CONTACT_TEXT = "Leave out email addresses and phone numbers. The company writes to you in the application's chat.";
export const APPLICATION_NOTE_LONG_TEXT = `Keep the note to ${APPLICATION_NOTE_MAX} characters.`;
/** Certificates a job can ask for as Express apply criteria. Verified skills come from its Required skills (8 at most). */
export const JOB_CRITERIA_CERTIFICATES_MAX = 3;
/** How one Express apply criterion reads: met by current accepted proof, or not yet. Neutral words, never a gap colour. */
export const CRITERIA_WORDS = { met: "Met", not_met: "Not yet" } as const;
/** Unmet criteria warn and never block (dev/express-apply-plan.md). */
export const CRITERIA_WARN_TEXT = "Not met yet doesn't stop you. You can still apply, and proof you add later shows to the company once it is accepted.";

/* Interviews (dev/corporate-plan.md build step 6; handoff 12b, 12e and section 9) ---------------------------------- */

/** The rounds a company books. Level 2 team for now; the L1 AI round waits for the AI interviewer (FR-33). */
export const INTERVIEW_ROUNDS = ["team"] as const;
export const INTERVIEW_ROUND_LABELS: Record<(typeof INTERVIEW_ROUNDS)[number], string> = { team: "Level 2 team" };
/** An interview's state. `done` is read from the clock: an accepted interview whose time has passed. */
export const INTERVIEW_STATUSES = ["proposed", "accepted", "declined", "done", "cancelled"] as const;
export const INTERVIEW_STATUS_LABELS: Record<(typeof INTERVIEW_STATUSES)[number], string> = {
  proposed: "Waiting for an answer",
  accepted: "Accepted",
  declined: "Declined",
  done: "Done",
  cancelled: "Cancelled",
};
/** What an interviewer recommends with their feedback. People write feedback; the model never does. */
export const INTERVIEW_RECOMMENDATIONS = ["yes", "not_sure", "no"] as const;
export const INTERVIEW_RECOMMENDATION_LABELS: Record<(typeof INTERVIEW_RECOMMENDATIONS)[number], string> = {
  yes: "Move forward",
  not_sure: "Not sure",
  no: "Don't move forward",
};
/** How long a booked interview runs, in minutes. Each offered slot is an hour, so all of these fit in one. */
export const INTERVIEW_MINUTES = [30, 45, 60] as const;
/** The start times on the slot picker, India time. Each slot is an hour long. */
export const SLOT_TIMES = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"] as const;
export const SLOT_MINUTES = 60;
/** "Ask for times" offers this many weekdays, starting the day after the ask. */
export const SLOT_DAYS = 5;
/** The most times a candidate offers in one answer. */
export const SLOTS_MAX = 12;
/** A slot can be offered or booked only this many hours ahead. */
export const SLOT_LEAD_HOURS = 2;
/** Interviewers on one interview. */
export const INTERVIEWERS_MAX = 5;
/** Feedback length. */
export const FEEDBACK_MIN = 20;
export const FEEDBACK_MAX = 2000;

/* Overview, audit and clean-up (dev/corporate-plan.md build step 7) ------------------------------------------------- */

/**
 * What a company's audit line can record: an action on the company, its team, a job or an application. Ids and these
 * names only, never words someone typed. Moves between lanes are `moved_<stage>`.
 */
export const COMPANY_AUDIT_ACTIONS = [
  "company_created",
  "company_page_saved",
  "role_invited",
  "invite_cancelled",
  "request_approved",
  "request_declined",
  "member_joined",
  "member_removed",
  "job_opened",
  "job_paused",
  "job_closed",
  "job_edited",
  "candidate_viewed",
  ...APPLICATION_STAGES.map((s) => `moved_${s}` as const),
  "times_asked",
  "interview_booked",
  "interview_cancelled",
  "interview_accepted",
  "interview_declined",
  "feedback_saved",
  // Let companies find me (dev/companies-find-me-plan.md): each with the job searched from as its target.
  "people_searched",
  "found_profile_viewed",
  "found_request_sent",
  // Reads and sends the security review (2026-10-13) found unaudited: ids only, never what was read or written.
  "board_viewed",
  "chat_read",
  "found_chat_read",
  "message_sent",
  "found_message_sent",
  "access_rechecked",
  "access_requested",
] as const;
export type CompanyAuditAction = (typeof COMPANY_AUDIT_ACTIONS)[number];
export const COMPANY_AUDIT_LABELS: Record<CompanyAuditAction, string> = {
  company_created: "Set up the company",
  company_page_saved: "Saved the company page",
  role_invited: "Gave a role by work email",
  invite_cancelled: "Cancelled a role waiting for its code",
  request_approved: "Approved an access request",
  request_declined: "Declined an access request",
  member_joined: "Confirmed their work email and joined",
  member_removed: "Removed a role",
  job_opened: "Opened a job",
  job_paused: "Paused a job",
  job_closed: "Closed a job",
  job_edited: "Edited a live job",
  candidate_viewed: "Opened a candidate",
  moved_applied: "Moved to Applied",
  moved_shortlisted: "Moved to Shortlisted",
  moved_ai: "Moved to Level 1 AI interview",
  moved_team: "Moved to Level 2 team",
  moved_offer: "Moved to Offer",
  moved_not_this_time: "Moved to Not this time",
  times_asked: "Asked for interview times",
  interview_booked: "Booked an interview",
  interview_cancelled: "Cancelled an interview",
  interview_accepted: "Accepted an interview",
  interview_declined: "Declined an interview",
  feedback_saved: "Saved interview feedback",
  people_searched: "Searched for people from a job",
  found_profile_viewed: "Opened a profile found in a search",
  found_request_sent: "Sent a message request to someone found in a search",
  board_viewed: "Opened a job's board",
  chat_read: "Read a candidate's chat",
  found_chat_read: "Read a chat with someone found in a search",
  message_sent: "Sent a message to a candidate",
  found_message_sent: "Sent a message to someone found in a search",
  access_rechecked: "Confirmed their work email again",
  access_requested: "Asked for access",
};
/** Audit lines on one page of the company's audit view. */
export const AUDIT_PAGE_SIZE = 50;
/** The daily clean-up works in batches of this many rows, and at most this many batches per job per run. */
export const CLEANUP_BATCH = 500;
export const CLEANUP_MAX_BATCHES = 20;
/** Offered times that were never booked are deleted this many days after they passed. */
export const OFFERED_TIMES_KEEP_DAYS = 7;

/* Account settings, part 2 (dev/account-settings-plan.md, handoff 12c) ----------------------------------------------- */

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 30;
/** After a username is saved, the next change waits this long; the old link redirects for USERNAME_REDIRECT_DAYS. */
export const USERNAME_CHANGE_DAYS = 30;
export const USERNAME_REDIRECT_DAYS = 14;
export const HEADLINE_MAX = 80;
/** Pay is kept in lakh a year, two decimals. */
export const PAY_MAX_LAKH = 999;
/** Who can open the person's profile at /u/<username>. Nobody else can until they choose (decided 2026-10-13). */
export const PROFILE_VISIBILITIES = ["signed_in", "line", "connections", "only_me"] as const;
export const PROFILE_VISIBILITY_LABELS: Record<(typeof PROFILE_VISIBILITIES)[number], string> = {
  signed_in: "Everyone signed in",
  line: "People on your line",
  connections: "Your connections",
  only_me: "Only you",
};
/** When the ride reminder would go out, India time, once email is on (pending item 21). */
export const RIDE_REMINDERS = ["18:30", "19:30", "20:30", "21:30", "off"] as const;

/* Network (FR-49, docs/plans/network-plan.md, handoff 12j) ---------------------------------------------------------- */

/** How the sender knows the person they ask to connect (handoff 12j): picked from these, never typed, so a request can't carry abuse. */
export const CONNECTION_HOWS = ["same_line", "worked_together", "studied_together", "event", "other"] as const;
export const CONNECTION_HOW_LABELS: Record<(typeof CONNECTION_HOWS)[number], string> = {
  same_line: "On the same line",
  worked_together: "Worked together",
  studied_together: "Studied together",
  event: "Met at an event",
  other: "Other",
};
/** A connection request's state. "pending" past CONNECTION_REQUEST_DAYS reads as expired, and is marked so when the pair next asks. */
export const CONNECTION_REQUEST_STATUSES = ["pending", "accepted", "ignored", "withdrawn", "expired"] as const;
/** A request nobody answered ends after this many days. After an ignore or an expiry, the sender waits as long again to ask. */
export const CONNECTION_REQUEST_DAYS = 30;
/** Requests one person may have waiting on others at once. */
export const CONNECTION_PENDING_MAX = 100;
/** "Your gaps show to" (handoff 12j): nobody, connections, or everyone who can open the profile. */
export const GAPS_VISIBLE_TO = ["nobody", "connections", "profile"] as const;
export const GAPS_VISIBLE_TO_LABELS: Record<(typeof GAPS_VISIBLE_TO)[number], string> = {
  nobody: "Nobody",
  connections: "Your connections",
  profile: "Everyone who can open your profile",
};
/** "Connection requests from" (handoff 12j). */
export const REQUESTS_FROM = ["anyone", "nobody"] as const;
export const REQUESTS_FROM_LABELS: Record<(typeof REQUESTS_FROM)[number], string> = {
  anyone: "Anyone who can reach you",
  nobody: "Nobody",
};
/** People a network search shows: connections first, then by name, ranked best first within that. A longer name narrows it; there is no paging in v1. */
export const NETWORK_RESULTS_MAX = 20;
/** The longest Inbox message. Here, not in schemas/inbox, so client components can read it without Zod. */
export const MESSAGE_MAX_CHARS = 2000;
/** The longest note on a report (Inbox or Network). Here, so the report form can read it without Zod. */
export const REPORT_NOTE_MAX_CHARS = 500;
/** The longest network search typed. */
export const NETWORK_QUERY_MAX = 80;

/* Let companies find me (pending item 19, dev/companies-find-me-plan.md) ------------------------------------------------ */

/**
 * The cities a person may give (T44, Milin 2026-10-15: optional city, nothing more of an address): the cities the
 * Market map knows (src/content/market/places.ts), alphabetical. Companies that can find a person filter by these.
 */
export const PERSON_CITIES = [
  "Agartala",
  "Ahmedabad",
  "Aizawl",
  "Bengaluru",
  "Bhopal",
  "Bhubaneswar",
  "Chandigarh",
  "Chennai",
  "Coimbatore",
  "Dehradun",
  "Faridabad",
  "Gandhinagar",
  "Gangtok",
  "Gurugram",
  "Guwahati",
  "Hyderabad",
  "Imphal",
  "Indore",
  "Itanagar",
  "Jaipur",
  "Jammu",
  "Kavaratti",
  "Kochi",
  "Kohima",
  "Kolkata",
  "Leh",
  "Lucknow",
  "Ludhiana",
  "Mangaluru",
  "Mohali",
  "Mumbai",
  "Mysuru",
  "Nagpur",
  "New Delhi",
  "Noida",
  "Panaji",
  "Patna",
  "Port Blair",
  "Puducherry",
  "Pune",
  "Raipur",
  "Ranchi",
  "Shillong",
  "Shimla",
  "Silvassa",
  "Srinagar",
  "Thiruvananthapuram",
  "Udaipur",
  "Vadodara",
  "Vijayawada",
  "Visakhapatnam",
] as const;
export type PersonCity = (typeof PERSON_CITIES)[number];
/** At most this many cities in one Find people search. */
export const FIND_CITIES_MAX = 10;

/** Longest name, role or company a company can type into Find people. */
export const FIND_TEXT_MAX = 80;

/** At most this many target roles in one Find people search (T44). */
export const FIND_ROLES_MAX = 10;

/** Experience bands a company can filter a search by, in years, from the confirmed profile. */
export const FIND_BANDS = ["0-2", "2-5", "5-10", "10+"] as const;
export const FIND_BAND_LABELS: Record<(typeof FIND_BANDS)[number], string> = {
  "0-2": "Up to 2 years",
  "2-5": "2 to 5 years",
  "5-10": "5 to 10 years",
  "10+": "10 years or more",
};
/** People on one page of results. */
export const FIND_PAGE_SIZE = 20;
/** Pages a search can reach: 50 pages of 20, enough for the beta. */
export const FIND_PAGES_MAX = 50;
/** Opted-in people read per search, before ranking (a database-side ranking replaces this before the beta outgrows it). */
export const FIND_SCAN_MAX = 2000;
/** How long the person sees which companies opened their profile; older views are deleted by the daily clean-up. */
export const FIND_VIEWS_KEEP_DAYS = 30;
/** The consent row's purpose while the switch is on (withdrawn when it goes off). */
export const FIND_CONSENT_PURPOSE = "company_discovery";
/** The wording the "Let companies find me" consent was given under (Settings > Privacy). */
export const FIND_POLICY_VERSION = "2026-10-draft";
/** Practice (handoff 12h): answers with feedback one person gets a day (an India day), the fewest words "Get feedback" takes, and how long answers are kept. */
export const PRACTICE_DAILY_ANSWERS = 10;
export const PRACTICE_MIN_WORDS = 5;
export const PRACTICE_MAX_CHARS = 4000;
export const PRACTICE_KEEP_DAYS = 30;
/** The self-rating after feedback, 1 to 4 (FR-23). It is the person's own word, never a score. */
export const PRACTICE_CONFIDENCE_WORDS = ["Not yet", "A little", "Fairly", "Very"] as const;
/** The longest reason an admin may give for hiding a message or suspending an account (FR-46). */
export const REMOVAL_REASON_MAX = 500;

/* Build your resume (FR-36, handoff 12k): the sections, choices and caps the builder's screens need. */

export const BUILDER_SECTIONS = ["role", "education", "projects", "jobs", "tools", "certificates", "links"] as const;
export type BuilderSection = (typeof BUILDER_SECTIONS)[number];
export const BUILDER_SECTION_LABELS: Record<BuilderSection, string> = {
  role: "Role",
  education: "Education",
  projects: "Projects",
  jobs: "Internships and jobs",
  tools: "Tools",
  certificates: "Certificates",
  links: "Links",
};

export const BUILDER_STAGES = ["studying", "graduated", "working", "break"] as const;
export const BUILDER_STAGE_LABELS: Record<(typeof BUILDER_STAGES)[number], string> = {
  studying: "Studying",
  graduated: "Just graduated",
  working: "Working",
  break: "On a break",
};
export const BUILDER_JOB_KINDS = ["internship", "job", "freelance", "volunteer"] as const;
export const BUILDER_JOB_KIND_LABELS: Record<(typeof BUILDER_JOB_KINDS)[number], string> = {
  internship: "Internship",
  job: "Job",
  freelance: "Freelance",
  volunteer: "Volunteer",
};

/*
 * Long lists (Testing Run 7, T147): a list that can grow shows this many rows, then "Show more" adds this many at a
 * time (src/components/ui/show-more.tsx). The stores still return every row up to their own cap.
 */
export const LIST_PAGE_SIZE = 20;
/** My jobs shows this many rows at a time below 760 px, where its rows fold to two lines (T167/C24). */
export const PHONE_PAGE_SIZE = 10;
/** Inbox chats one person's Inbox loads, newest first. */
export const INBOX_THREADS_MAX = 500;
/** Rows each Network list (connections, requests waiting, requests sent) loads, newest first. */
export const NETWORK_LIST_MAX = 500;

/*
 * Resume profile caps (Testing Run 7, T146): what one parsed or edited profile may hold. Text matches Me's cuts; the
 * lists are roomier than what Me shows, because the gap matcher and the resume download read every skill, role and
 * line, and the builder makes up to 20 jobs plus 20 projects. A longer value from the parser or an older save is cut
 * to fit (clampProfile in profile.ts), never refused.
 */
export const PROFILE_TEXT_MAX = 120;
export const PROFILE_HIGHLIGHT_MAX = 300;
export const PROFILE_HIGHLIGHTS_MAX = 15;
export const PROFILE_EVIDENCE_MAX = 5;
export const PROFILE_SKILL_NAME_MAX = 80;
export const PROFILE_CERTIFICATION_NAME_MAX = 160;
export const PROFILE_ROLES_MAX = 40;
export const PROFILE_SKILLS_MAX = 100;
export const PROFILE_EDUCATION_MAX = 20;
export const PROFILE_CERTIFICATIONS_MAX = 30;
/** C26 level facts: the short labels "this kind of work" and "reports to". Quotes use PROFILE_HIGHLIGHT_MAX. */
export const LEVEL_FACT_TEXT_MAX = 60;
/** C26: the title picked or typed on Where you stand, a label only (resumes.title_label CHECK). */
export const TITLE_LABEL_MAX = 80;
/** C26 career levels L1 to L8 (docs/plans/signup-levels-plan.md). Here so a screen can draw the ladder without Zod. */
export const LEVELS = ["L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8"] as const;

/** Caps from the plan, section 4. */
export const BUILDER_ROWS_MAX = 20;
export const BUILDER_TEXT_MAX = 600;
export const BUILDER_TOOLS_MAX = 30;
/** The model returns at most this many resume lines for one free-text answer. */
export const BUILDER_LINES_MAX = 4;

/*
 * Elite, free in the beta (FR-50, handoff 12l, docs/plans/elite-plan.md). No billing: prices are copy only.
 */
/** Turning Elite on or off: at most this many changes a day per person, so it can't be scripted. */
export const ELITE_CHANGES_PER_DAY = 10;
/** What a Free person gets from an Elite action, instead of an error. */
export const ELITE_NEEDED_MESSAGE = "Turn on Elite to use this.";

/*
 * Interview prep (`/mock`, FR-50 part 2, handoff 12l): the question bank and the timed test. No model here.
 */
/** Questions a Free person can open in the bank for a role; the rest show locked. */
export const MOCK_BANK_FREE_OPEN = 5;
/** A timed test: this many multiple-choice questions in this many minutes, like company screening tests. */
export const TIMED_TEST_QUESTIONS = 12;
export const TIMED_TEST_MINUTES = 15;
/** Timed tests one person can start a day (each start counts), so the bank can't be read out by script. */
export const TIMED_TESTS_PER_DAY = 10;
/** "Interview prep for this role" on a Departures role: this many bank questions, this many of them open on Free. */
export const ROLE_PREP_QUESTIONS = 5;
export const ROLE_PREP_FREE_OPEN = 1;
/** The tabs of /mock, in order. */
export const MOCK_TABS = ["interview", "test", "bank"] as const;

/*
 * Mock interview (`/mock`, FR-50 part 3, handoff 12l): questions from the bank, picked by code; one model call for
 * feedback in words when the session ends. No score anywhere.
 */
export const MOCK_LENGTHS = ["quick", "full"] as const;
/** `job` is "This job's skills", for one job in My jobs (handoff 12m); it shows only when the round is for a job. */
export const MOCK_FOCUSES = ["mix", "gaps", "technical", "about", "job"] as const;
/** Quick is 4 questions in 10 minutes, Full 8 in 20. */
export const MOCK_LENGTH_QUESTIONS = { quick: 4, full: 8 } as const;
export const MOCK_LENGTH_MINUTES = { quick: 10, full: 20 } as const;
export const MOCK_MAX_QUESTIONS = 8;
/** One answer, as Practice: at most 4,000 characters. */
export const MOCK_ANSWER_MAX_CHARS = 4000;
/** Mock interviews one person starts a day, and sessions they get feedback on a day. */
export const MOCK_SESSIONS_PER_DAY = 5;
export const MOCK_FEEDBACK_PER_DAY = 5;
/** What the feedback screen says: feedback in words, nothing answered, not today (budget or limit), or not just now. */
export const MOCK_FEEDBACK_STATES = ["ready", "none_answered", "unavailable_today", "unavailable"] as const;
/*
 * Mock interview follow-ups (docs/plans/mock-followups-plan.md): from the bank, picked by code, never by the model. At
 * most one per question, only after an answer of 20 words or more, and at most 2 a Quick round and 4 a Full one.
 */
export const MOCK_FOLLOW_UP_MIN_WORDS = 20;
export const MOCK_FOLLOW_UPS_PER_ROUND = { quick: 2, full: 4 } as const;
/** A bank question has at most this many follow-ups; the first whose skip words are not in the answer is asked. */
export const MOCK_FOLLOW_UPS_PER_QUESTION = 2;
export const MOCK_FOLLOW_UP_MAX_CHARS = 200;
/** Words or phrases that mean the answer already covers a follow-up's point. */
export const MOCK_FOLLOW_UP_SKIP_WORDS = 8;
/** Whether a role's rounds can ask follow-ups: none, ones still waiting for review (never in production), or checked ones. */
export const MOCK_FOLLOW_UP_STATES = ["none", "draft", "checked"] as const;

/*
 * Job search switch and notice period (handoff 6, docs/plans/job-search-plan.md). Off pauses Departures and Arrivals:
 * no Express apply, out of company search, no Today board. The notice period is private: never on a profile, never sent
 * to a company (companies see only Can join).
 */
export const NOTICE_DAYS = [15, 30, 60, 90] as const;
export type NoticeDays = (typeof NOTICE_DAYS)[number];
/** Switch and notice changes one person makes a day, each try counted. */
export const JOB_SEARCH_CHANGES_PER_DAY = 20;
/** Save and stage changes on Departures one person makes a day (docs/plans/departures-live-plan.md). */
export const DEPARTURE_CHANGES_PER_DAY = 200;
/** What Express apply says while job search is off. */
export const JOB_SEARCH_OFF_MESSAGE = "Turn on job search to apply.";

/*
 * Notifications, in-app (docs/plans/notifications-plan.md, v44 gap item 15). A row per event holds ids only; the
 * sentence is built from the live rows when the panel opens. Chat messages stay on the Inbox badge.
 */
export const NOTIFICATION_KINDS = [
  "connection_request",
  "connection_accepted",
  "application_moved",
  "application_closed",
  "interview_scheduled",
  "interview_cancelled",
  // Junction and reports (docs/plans/junction-plan.md section 4, migration 0059). Only junction_comment has an actor;
  // the rest come from CareerMetro, so no admin or reporter is ever named.
  "junction_comment",
  "junction_post_hidden",
  "junction_comment_hidden",
  "junction_appeal_decided",
  "report_decided",
  "report_filed",
] as const;
/** The kinds that come from CareerMetro itself: no actor, so the row never names an admin or a reporter. */
export const SYSTEM_NOTIFICATION_KINDS = ["junction_post_hidden", "junction_comment_hidden", "junction_appeal_decided", "report_decided", "report_filed"] as const;
export type NotificationKind = (typeof NOTIFICATION_KINDS)[number];
/** The panel lists at most this many, from the last NOTIFICATION_SHOWN_DAYS days. */
export const NOTIFICATIONS_SHOWN = 20;
export const NOTIFICATION_SHOWN_DAYS = 60;
/** The daily cleanup deletes a read notification this many days after it was read, and any after NOTIFICATION_KEEP_DAYS. */
export const NOTIFICATION_READ_KEEP_DAYS = 60;
export const NOTIFICATION_KEEP_DAYS = 90;
/** Panel opens (each marks all as read) one person makes a day, each try counted. */
export const NOTIFICATION_READS_PER_DAY = 300;
/** What the panel says with nothing to show. */
export const NOTIFICATIONS_EMPTY = "Nothing new. Connection requests and updates on your applications show here.";

/*
 * Settings columns (docs/plans/settings-columns-plan.md, v44 gap items 31, 33 and 36, FR-55): message requests, Open to
 * work in and Usually free. None of them is logged, sent to analytics or shown on a profile.
 */

/** The place a remote role names (src/lib/departures/feed-rules.mjs cityOf), offered first in Open to work in. */
export const WORK_PLACE_REMOTE = "Remote";
/** What Open to work in may hold: Remote, or one of the cities a person may give. */
export const WORK_PLACES = [WORK_PLACE_REMOTE, ...PERSON_CITIES] as const;
export type WorkPlace = (typeof WORK_PLACES)[number];
/** At most this many places in Open to work in, Remote included. */
export const OPEN_TO_WORK_MAX = 6;
/** The weekdays Usually free offers: the days "Ask for times" can ask about (it offers weekdays only). */
export const FREE_DAYS = ["mon", "tue", "wed", "thu", "fri"] as const;
export type FreeDay = (typeof FREE_DAYS)[number];
export const FREE_DAY_LABELS: Record<FreeDay, string> = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri" };
/** Every Usually free hour: five days by the eight picker times. */
export const USUALLY_FREE_MAX = FREE_DAYS.length * SLOT_TIMES.length;
/** Usually free saves one person makes a day, each try counted. */
export const AVAILABILITY_SAVES_PER_DAY = 30;

/** Tracks a role can have on the Track picker (v44 gap list item 11, docs/plans/tracks-plan.md), not counting the whole role. */
export const MAX_TRACKS_PER_ROLE = 5;
/** Track switches one person makes a day, each try counted. */
export const TRACK_CHANGES_PER_DAY = 20;
/** "Make this my destination" and "Switch back" presses one person makes a day, each try counted. */
export const DESTINATION_CHANGES_PER_DAY = 20;

/* Add a pitstop on the Map (FR-58): the person's own extra halts on a goal, path_steps.source = 'user' ------------- */

/** Longest name of a pitstop the person adds (the prototype's "Or your own" field). */
export const OWN_PITSTOP_TITLE_MAX = 40;
/** Pitstops of their own one person may have on one goal (the prototype's limit of 3). */
export const OWN_PITSTOPS_PER_GOAL = 3;
/** Pitstops of their own one person may have across all their goals. */
export const OWN_PITSTOPS_MAX = 30;
/** Adds, edits and removals of their own pitstops one person makes a day, each try counted. */
export const OWN_PITSTOP_CHANGES_PER_DAY = 60;
/** Free catalog courses offered for a pitstop of one's own: the next unused ones for the goal's skill. */
export const OWN_PITSTOP_OPTIONS_MAX = 3;

/** Resume downloads (PDF or Word) one owner makes an hour, each try counted, so renders can't be looped (Testing Run 5, T81). */
export const RESUME_EXPORTS_PER_HOUR = 30;
/** Messages one person sends in open direct chats a day, across every chat (Testing Run 5, T85). */
export const DIRECT_MESSAGES_PER_DAY = 300;

/** Express apply with the sample resume ("Try a sample resume") as the current one: a made-up person's is never sent. */
export const SAMPLE_CANT_SEND = "The sample resume can't be sent. Upload your own resume first.";

/* Timetable (docs/plans/timetable-plan.md, migration 0055) ------------------------------------------------------------- */

/** Where an event came from: an organiser's public feed, or a moderated suggestion. */
export const EVENT_SOURCES = ["feed", "suggestion"] as const;
export type EventSource = (typeof EVENT_SOURCES)[number];
export const EVENT_KINDS = ["meetup", "workshop", "conference", "online"] as const;
export type EventKind = (typeof EVENT_KINDS)[number];
export const EVENT_KIND_LABELS: Record<EventKind, string> = { meetup: "Meetup", workshop: "Workshop", conference: "Conference", online: "Online" };
/** Feed events start live; suggestions start pending until an admin checks them. */
export const EVENT_STATUSES = ["pending", "live", "hidden", "cancelled"] as const;
/** An event's topic is a skill id from the taxonomy or an interest topic key (src/content/interest-topics.json). */
export const EVENT_TOPIC_KINDS = ["skill", "interest"] as const;
/** "Save" is saved; "I'm going" is going. */
export const EVENT_RSVP_STATES = ["saved", "going"] as const;
export const EVENT_SOURCE_KEY_MAX = 200;
export const EVENT_URL_MAX = 2000;
/** Titles are clipped with "…" to this, like job titles (JOB_TITLE_SHOWN). */
export const EVENT_TITLE_MAX = 160;
export const EVENT_ORGANISER_MAX = 120;
export const EVENT_VENUE_MAX = 120;
export const EVENT_COST_MAX = 60;
/**
 * Topics kept for one event. The matcher finds them by code over the title and description, which can name many
 * skills; the cap has room to grow with the taxonomy and the matcher keeps the first ones in taxonomy order.
 */
export const EVENT_TOPICS_MAX = 100;
/** Tags on one event card: the first of the person's goals and interests it matches, goals first (T165, the PM's 5). */
export const EVENT_TAGS_MAX = 5;
/** The radius choices: the saved 25 km, and "Show outside 25 km" for one visit. */
export const EVENT_RADII_KM = [25, 100] as const;
export const EVENT_RADIUS_DEFAULT_KM = 25;
/** The timetable shows the next 60 days, and drops events that started more than 2 hours ago. */
export const EVENT_WINDOW_DAYS = 60;
export const EVENT_STARTED_GRACE_MS = 2 * 3600_000;
/**
 * Events on one timetable view (T165, the PM's 200): the soonest ones, which the screen pages 20 at a time with Show
 * more. Room past what the first feeds list in 60 days for one person's goals and interests.
 */
export const TIMETABLE_EVENTS_MAX = 200;
/** Interest topics the content file may hold, and the aliases one topic may have. */
export const INTEREST_TOPICS_MAX = 200;
export const INTEREST_TOPIC_ALIASES_MAX = 30;
export const TIMETABLE_NO_CITY = "Add your city in your profile to see events near you.";
/*
 * The event feed (Timetable PR 4, src/content/event-feeds.json, /api/cron/events-feed): what each feed may be and how
 * much of an answer is read. A feed goes on only with the date its terms were read.
 */
export const EVENT_FEED_FORMATS = ["ics", "confs-tech"] as const;
export const EVENT_FEEDS_MAX = 20;
/** Addresses one feed reads per run (confs.tech has one file per topic and year). */
export const EVENT_FEED_URLS_MAX = 40;
/** One answer is read up to this size, within this time, and gives at most this many events. */
export const EVENT_FEED_MAX_BYTES = 2_000_000;
export const EVENT_FEED_TIMEOUT_MS = 10_000;
export const EVENT_FEED_EVENTS_MAX = 2000;
/** Events further ahead than this, or longer than this, are dropped. */
export const EVENT_FEED_AHEAD_DAYS = 365;
export const EVENT_FEED_LENGTH_MAX_DAYS = 14;
/** Why the feed dropped an event it read; the log carries these as counts only. */
export const EVENT_FEED_DROPS = ["invalid", "cancelled", "past", "too_far", "too_long", "no_place", "no_topic", "capped"] as const;
/*
 * Hand-entered events (docs/plans/timetable-plan.md section 6, docs/timetable-sources.md): the team types events from
 * organisers' own pages into src/content/manual-events.json in a PR. The daily event feed loads them every run, with no
 * network call, as admin suggestions already checked: source "suggestion", source_key "manual:<title slug>-<India start
 * date>", status live. Member suggestions keep their own table (event_suggestions) and a suggestion id as key.
 */
export const EVENT_MANUAL_FEED_ID = "manual";
export const EVENT_MANUAL_SOURCE = "suggestion" as const;
/** Hand-entered events the content file may hold, topics one may name, and the length of its date evidence. */
export const EVENT_MANUAL_MAX = 200;
export const EVENT_MANUAL_TOPICS_MAX = 10;
export const EVENT_MANUAL_EVIDENCE_MAX = 300;
/**
 * Listing and job sites an event link may never point at: their terms forbid reuse, or they are listings rather than
 * the organiser's own page. A host matches itself and its subdomains.
 */
export const EVENT_LISTING_HOSTS = [
  "linkedin.com",
  "naukri.com",
  "indeed.com",
  "indeed.co.in",
  "glassdoor.com",
  "glassdoor.co.in",
  "ambitionbox.com",
  "wellfound.com",
  "angel.co",
  "meetup.com",
  "lu.ma",
  "luma.com",
  "townscript.com",
  "allevents.in",
  "eventbrite.com",
  "eventbrite.co.in",
] as const;
/**
 * App emails (the weekly My jobs email and the Monday events digest) sent a day across the whole app, counted per India
 * day in app_email_days (T151, T153). Resend's free plan allows 100 a day; sign-in codes keep the other 60.
 */
export const APP_EMAIL_DAILY_BUDGET = 40;
/**
 * Most of APP_EMAIL_DAILY_BUDGET the Monday events digest may take an India day (Timetable PR 5): it never brings the
 * day's count past this, and one run never sends more. The weekly email, which runs after it, gets the rest.
 */
export const APP_EMAIL_DIGEST_SHARE = 20;
/** The Monday events digest (Timetable PR 5): events in the next this-many days, at most this many listed in one email. */
export const EVENTS_DIGEST_DAYS = 7;
export const EVENTS_DIGEST_EVENTS_MAX = 5;
/*
 * Suggest an event (Timetable PR 6, docs/plans/timetable-plan.md section 6). Members' suggestions need a grievance
 * officer (pending item 15), so every one stays pending: the table allows no other status, nothing shows it to anyone
 * else, and nothing publishes it. The link is cleaned like a Library suggestion (src/lib/library/links.ts) and never
 * fetched by the server.
 */
export const EVENT_SUGGESTION_STATUSES = ["pending"] as const;
/** Suggestions one person sends a day (each try counted), and how many of theirs for events still ahead can wait at once. */
export const EVENT_SUGGESTIONS_PER_DAY = 5;
export const EVENT_SUGGESTIONS_PENDING_MAX = 20;
/** A suggested event starts within this many days and lasts at most EVENT_FEED_LENGTH_MAX_DAYS, as a feed event does. */
export const EVENT_SUGGESTION_AHEAD_DAYS = 365;
/** Pending suggestions shown on /admin/reports at most, oldest first (read only until a grievance officer is named). */
export const EVENT_SUGGESTION_QUEUE_MAX = 100;
/** What the form, the rail and the admin queue say, every time: nothing a member suggests shows before a review. */
export const EVENT_SUGGESTION_NOTE = "We review every suggestion before it appears. For now they all wait: member suggestions go live only once our grievance officer is named.";

/* On your line (C13, docs/plans/on-your-line-plan.md): "Show my pitstop on the map", migration 0058 ------------------- */

/** Below this many opted-in people a pitstop shows no count at all, so a count can't point at one person. */
export const PITSTOP_MIN_PEOPLE = 3;
/** Connections named under a pitstop's count; the rest are "and N more". */
export const PITSTOP_NAMES_SHOWN = 3;
/** "Show my pitstop on the map" changes one person makes a day, each try counted. */
export const MAP_SHARE_CHANGES_PER_DAY = 20;

/* Junction, the community board (docs/plans/junction-plan.md, FR-61, migration 0059) ---------------------------------
 * Lengths, caps and daily limits. Every deadline and retention period (IT Rules 2021, lawyer to confirm) is in
 * ./legal-timings.ts instead, so a correction is one line there. */

/** The four kinds of post, as the composer's type buttons. */
export const JUNCTION_POST_KINDS = ["idea", "question", "win", "resource"] as const;
export type JunctionPostKind = (typeof JUNCTION_POST_KINDS)[number];
export const JUNCTION_POST_KIND_LABELS: Record<JunctionPostKind, string> = { idea: "Idea", question: "Question", win: "Win", resource: "Resource" };
/**
 * visible; pending (pre-moderation, unused: Milin's decision is no pre-moderation, kept so the column needs no change
 * if that changes); held (auto-hold until an admin decides); hidden (by an admin).
 */
export const JUNCTION_STATUSES = ["visible", "pending", "held", "hidden"] as const;
export type JunctionStatus = (typeof JUNCTION_STATUSES)[number];
/** A comment is never pending. */
export const JUNCTION_COMMENT_STATUSES = ["visible", "held", "hidden"] as const;
export type JunctionCommentStatus = (typeof JUNCTION_COMMENT_STATUSES)[number];
export const JUNCTION_TITLE_MIN = 5;
export const JUNCTION_TITLE_MAX = 140;
export const JUNCTION_BODY_MAX = 2000;
export const JUNCTION_COMMENT_MAX = 1000;
export const JUNCTION_LINK_MAX = 500;
/** Interest tags on one post (picked and new together). */
export const JUNCTION_TAGS_MAX = 3;
/** Pins on one profile. */
export const JUNCTION_PINS_MAX = 3;
export const JUNCTION_PAGE_SIZE = 20;
export const JUNCTION_APPEAL_NOTE_MAX = 1000;
export const JUNCTION_ORDER_REF_MAX = 200;
export const JUNCTION_FROM_LABEL_MAX = 200;
/** The feed tabs on /junction. */
export const JUNCTION_FEEDS = ["top", "new", "route", "following", "interests"] as const;
export type JunctionFeed = (typeof JUNCTION_FEEDS)[number];
/** Daily limits, shared by every server (LIMITS in src/lib/shared-limit.ts). Reports use the app-wide 20 a day. */
export const JUNCTION_POSTS_PER_DAY = 5;
export const JUNCTION_COMMENTS_PER_DAY = 50;
export const JUNCTION_VOTES_PER_DAY = 300;
export const JUNCTION_RESHARES_PER_DAY = 30;
export const JUNCTION_SAVES_PER_DAY = 300;
export const JUNCTION_APPEALS_PER_DAY = 5;
export const JUNCTION_NEW_INTERESTS_PER_DAY = 10;
/** Complaints and orders one admin logs a day, so a slip can't flood the queue. */
export const INTAKE_PER_ADMIN_DAY = 100;
/** The Junction rules a member accepts before posting (consents purpose junction_rules); a new version asks again. */
export const JUNCTION_RULES_VERSION = "2026-10-31";
export const JUNCTION_RULES_PURPOSE = "junction_rules";
/** Where a logged complaint or order came from (grievance_intake.source). */
export const INTAKE_SOURCES = ["email", "court_order", "government_notice", "other"] as const;
export type IntakeSource = (typeof INTAKE_SOURCES)[number];
export const INTAKE_SOURCE_LABELS: Record<IntakeSource, string> = {
  email: "An emailed complaint",
  court_order: "A court order",
  government_notice: "A government notice",
  other: "Something else",
};
/** Why content was removed (junction_removals.cause). */
export const REMOVAL_CAUSES = ["report", "order", "author_deleted_reported"] as const;
export type RemovalCause = (typeof REMOVAL_CAUSES)[number];
export const APPEAL_STATUSES = ["open", "upheld", "reversed"] as const;
export type AppealStatus = (typeof APPEAL_STATUSES)[number];
/**
 * The interests the shared table starts with (migration 0059 inserts the same names), so the picker isn't empty. New
 * ones come from people typing them, with Me's rules.
 */
export const SEED_INTERESTS = [
  "AI", "Data", "Design", "Marketing", "Public speaking", "Writing", "Finance", "Product", "Photography", "Cloud",
  "Cyber security", "Open source", "Career change", "Interviews", "Resumes", "Freelancing", "Startups", "Leadership",
  "Excel", "SQL", "Python", "JavaScript", "Machine learning", "UX research", "Sales", "Customer success", "HR",
  "Operations", "Project management", "Accounting", "Healthcare", "Teaching", "Content creation", "Video editing",
  "Networking", "Certifications", "Higher studies", "Remote work", "Mental health", "Productivity",
] as const;
/**
 * The reasons Junction's Report panel offers on a post or comment, in this order, with the plan's words (section 2.3).
 * Each is a value of the report_reason enum; its deadline is in ./legal-timings.ts.
 */
export const JUNCTION_REPORT_REASONS = [
  "intimate_or_impersonation",
  "child_safety",
  "harassment",
  "hate",
  "privacy",
  "money_or_otp",
  "fake_or_spam",
  "misleading",
  "copyright",
  "other",
] as const;
export type JunctionReportReason = (typeof JUNCTION_REPORT_REASONS)[number];
export const JUNCTION_REPORT_REASON_LABELS: Record<JunctionReportReason, string> = {
  intimate_or_impersonation: "Nudity or sexual content of a person, or someone pretending to be someone",
  child_safety: "Harmful to a child, or sexual content involving a child",
  harassment: "Harassment, threats or bullying",
  hate: "Hate or attacks on religion, caste, gender, race or region",
  privacy: "Someone's personal details (phone, address, documents)",
  money_or_otp: "Asking for money, OTP or payment",
  fake_or_spam: "Fake job, scam or spam",
  misleading: "False or misleading information",
  copyright: "Copies someone else's work",
  other: "Something else",
};

/** Every thing the report queue can hold (`job` from Departures; `post` and `comment` from Junction, FR-61). Here, not in inbox.ts, so client components can import it. */
export const REPORT_TARGETS = ["message", "person", "chat", "job", "post", "comment"] as const;
/** Every reason the report queue knows; the last five came with Junction (plan section 2.3). */
export const REPORT_REASONS = ["money_or_otp", "harassment", "intimate_or_impersonation", "fake_or_spam", "other", "child_safety", "hate", "privacy", "misleading", "copyright"] as const;
export type ReportTarget = (typeof REPORT_TARGETS)[number];
export type ReportReason = (typeof REPORT_REASONS)[number];
