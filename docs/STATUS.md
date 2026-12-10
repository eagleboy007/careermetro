# CareerMetro status

This page is the current state only: read it first, then the one plan file the task needs. At the end of every task, change it in 2–3 lines in the same PR. Facts carry a PR or doc link. Everything this page held up to 2026-10-31 (each merged feature, test-run fix and feed change, word for word) is in [`docs/plans/status-history-2026-10.md`](plans/status-history-2026-10.md). How to work is in `.claude/skills/careermetro-dev/SKILL.md`.

Last updated: 2026-12-10 (e2e walk covers the C26 front door: Where next, Decide later to Set your destination, pasted-job destination from L6. T185: stopped share links are a real 404. 9 Dec: LinkedIn share card and Add to LinkedIn profile; job check skill match %; launch scope LEAN_LAUNCH hides Arrivals and Express apply in production; landing copy and sign-in line fixed. Earlier: paid parse eval narrowed, 313 boards, C26 part 5 in PR 330)

## Live (https://careermetro.vercel.app)

- **Job seeker:** Resume, Gaps, Path, Today, Map with the Life line, Departures with My jobs (phases 1 and 2: tracker, prepare for a job, interview dates, share from the phone, weekly email), Me and the public profile, Settings, Inbox, Network, Library, Practice, Match, Mock and the Elite shelf, Market (live counts from the Departures feed), the guided resume builder and resume download (PDF and Word), Edit my resume ("Edit in builder" fills the builder from a confirmed upload), the pasted-job check, Nearby lines, Not for me (FR-48), Add a pitstop (FR-58), change of destination (FR-59, C25), On your line (FR-60), Timetable PRs 1–6 with hand-entered events and the empty state for uncovered fields (T181). Requirements: `docs/REQUIREMENTS.md`; detail per feature in `docs/plans/`.
- **Content:** 296 role profiles (all `reviewedBy` null, awaiting domain-expert review; batches up to B5, TG4, TR1 and L7; Head of AI, Chief Risk Officer and Head of Risk rest on thin evidence and are flagged for sign-off in the review pack), a level (L1 to L8) for every role and 43 sign-up titles (drafts, `levels.csv` in the review pack), 185 certificates (`reviewed: false`; 7 non-tech on 31 Oct: Tally, GST practitioner, NISM V-A and XV, SHRM-CP, CSWA, AutoCAD Professional), 328 eval resumes, the practice and mock banks (follow-ups `followUpsReviewed: false`, so production asks none; the timed test and Elite shelf stay hidden in production until reviewed).
- **Proof:** certificate proof with the Credly check, held-proof review `/admin/proofs` (FR-44); only proof fills a goal.
- **Employer:** Corporate steps 1–7, Express apply, "Let companies find me", Find people (T44), verified current job by work email (FR-47).
- **Admin:** `/admin/reports` with removal tools (FR-45, FR-46), `/admin/library`, company review, event suggestions (kept as `pending` only).
- **Platform:** RLS on every table; hardening H1–H12 except H7; the daily Departures feed over `src/content/job-boards.json` (313 boards of the 500 cap, `FEED_LIMITS`); feed health in `job_feed_boards`, `/api/health` and the 6-hourly smoke; app email through Resend; CI e2e walk plus the max-data oversize check (T150).
- **Sign-in:** live in production since 25 Oct (emailed code through Resend, `RESEND_API_KEY` and `EMAIL_FROM` set). Google sign-in stays off until `GOOGLE_SIGNIN=1` (Milin wants a separate CareerMetro Google account first). On 9 Dec, production `/api/health` named no missing `CRON_SECRET`, `NAME_HASH_KEY` or `IP_HASH_KEY`, so work-email checks, phone sharing and Find people are no longer held back by keys. Not checked again since October: company sign-up, join and re-check codes, photo and certificate upload, and whether `/privacy` and `/terms` are still drafts behind the preview gate (they wait on the legal adviser).

## In progress

- C26 sign-up without a target role (`docs/plans/signup-levels-plan.md`): parts 1 to 5 built (PRs 320, 321, 326, 327 and part 5: a pasted job as the destination from L6 up, section 7). No walk step yet for part 5 (needs an L6 synthetic upload in CI); the DB tests cover it.
- AI eval spend cap (Milin 2026-12-08): $50 in total; $19.21 used. PRs run the 40-resume parse sample (about $2); the full set (about $17) only by hand and only within the cap.
- Scale check (`docs/scale-check.md`, `.github/workflows/scale.yml`, CI Postgres only): 10,000 synthetic members, page p95 budget 2.5 s, crons at 80% of maxDuration. Open: the events digest may never reach people behind opted-in members with no event that week.
- CSP: the host allow-list policy is report-only (`src/proxy.ts`, `src/lib/csp.ts`); the walk prints `CSP: none` or each violation. Enforcing waits on the log drain and on Milin (`docs/dev/security-sweep-2026-10-20.md`).
- Expert review pack (pending item 27): `node scripts/review/build-review-pack.mjs` writes `docs/review/pack/`; every role, certificate and question above waits on it.
- Junction (FR-61, `docs/plans/junction-plan.md`), parts 1–4: data, rules, moderation and admin rows, `/junction`, post detail, Your posts, the rail, pins and the "Junction posts" switch on Me and `/u`, and the Today tip. All behind `JUNCTION_ENABLED` (off in production; on for CI's e2e build and app server, since build and runtime must agree). Grievance officer Milin Shah, still `placeholder: true`. Part 5 (launch switch) waits on a backup officer, the lawyer and the grievance mailbox.
- LinkedIn share (`docs/plans/linkedin-share-plan.md`, approved by PM 2 for Milin on 9 Dec). Part 1: "Add to LinkedIn profile" on the owner's current Credly-verified certificates (LinkedIn's public Add to Profile link). Part 2: an opt-in public share card at `/c/<token>`, with a 256-bit token. Stop sharing deletes the card, and sharing again makes a new link. The page is noindex, with og tags and an image, and shows the first name, destination (a pasted job by title only), level, skill counts and verified certificate count. Post on LinkedIn (the public share-offsite link) and Stop sharing are on Me and in Settings > Privacy. Migration 0061 `share_cards`, export version 42, and a privacy section marked for the legal adviser. A Map button is still to come. T185 (10 Dec): the proxy checks the card before rendering, so a stopped or unknown `/c/` link and its image answer a real 404.
- Job check skill match (beta readiness item 7, `src/lib/jobs/skill-match.ts`): the result shows "Skill match N%" (skills covered out of the skills asked, from the same matcher statuses), labelled "A skill match, not your chance of being shortlisted." The site description no longer mentions picking a target role first.
- Launch scope (`LEAN_LAUNCH`, `src/lib/launch-scope.ts`, beta readiness item 2): unset means lean in production. Lean hides Arrivals and Express apply from the menus, their pages return not-found, and Departures shows no posted jobs. `0` shows everything. `2` also hides Corporate, Network, Inbox, Market and Timetable, which stay visible until Milin confirms. No data is deleted. Previews, CI and staging stay full.
- Paid parse eval (`eval-parse.yml`, ~$2 sample on a PR): since 8 Dec it runs only when prompts, the parser and its helpers, `src/lib/ai`, the eval code, the top-level eval resumes or `skills.json` change. Roles, boards, links, copy and package updates no longer trigger it (PR 331 cost $1.92 that way). Run it by hand after a `normalizeSkillTerm` change. Eval spend so far: about $21.13 of the $50 cap.
- Departures boards: 313 (8 Dec: Sophos and Arkose Labs moved from Lever and Greenhouse to Ashby, checked by the board check; SmartBear, Fospha, Genesis Global, Playpower Labs and ConverseNow.ai dropped after 14 to 36 runs with no India post or a 404. Bazaarvoice removed 2 Nov). The board check passed 50 of Research's 53 non-tech candidates (31 Oct); 40 joined `job-boards.json`. Left out: 3 with no India post, 9 recruiters posting for clients, and EBANX (one stale post). Workable rows are not checked (not one of the four ATS APIs).

## Queue (all waiting on someone else)

1. Pending item 1, post-upload issues: Testing has no open upload defect; needs Milin's details.
2. Launch readiness (c) 6, full alerts: needs a log drain on Milin's Vercel account.
3. Expert review of the practice questions, the timed-test questions (`src/content/mock-bank.json`), the Elite shelf (`src/content/elite-shelf.json`), the role profiles and the certificates (Data research to arrange).
4. Milin: T89's feed database role; item 45 (AI first interview, not built until he answers); the end of his name-search message ("city or …"); storage keys for photo and certificate upload; formal approval of the Market design; the Junction compliance question (pending item 15); change of destination (FR-59) was built on the Project manager's call and his answer is pending.
5. Find people DB-side ranking waits on 1,000 opt-ins or `find_scan_capped` (`dev/companies-find-me-plan.md`).
6. Check the share target on a real Android phone (My jobs PR 5, #250).

## Plans awaiting review

- Proof confirmed by a manager or colleague (`docs/plans/proof-confirm-plan.md`) and the on-camera skill check (`docs/plans/on-camera-check-plan.md`): parked until Milin decides reviewer pay and Supabase Pro and a lawyer advises (his pending items 31 and 32). Nothing is built.

## Numbers

The next migration is **0060**. `EXPORT_VERSION` is 40 (`src/lib/account/export.ts`). The latest FR is FR-61 (Junction; the plan's "FR-57" was already Timetable's).

## Standing rules for a fresh thread

- Decisions in force: `CLAUDE.md` (founding decisions, 2026-10-06) and the decisions log in the history file (only proof fills a goal; two gap layers; Credly links fill a goal only after the check; reversible report tools; companies never see people whose current job is there; one PR per feature, one review pass, push once; Development merges its own PRs after one review and green CI).
- Next 16 differs from the Next you know; read `node_modules/next/dist/docs/` first. Client-rendered dates go through `src/lib/day-words.ts`, never Intl or toLocale* (the client-bundle test checks it).
- Thread containers can't reach `registry.npmjs.org`, so CI is the npm check. CI logs are readable only through the GitHub MCP `get_job_logs` with `return_content`.
- CI's database is unseeded and test files run in parallel against one database: tests must not rely on seeded rows, delete shared fixtures, or compare two reads of shared tables (the catalog) outside one snapshot.
- e2e: check the FAIL lines and the exit code. The local walk needs `NAME_HASH_KEY=e2e-only-name-hash-key` (as in CI), or the corporate steps fail. Wait for hydration (`networkidle`) before clicking right after a `goto`.
- New job boards go through the Departures board check (manual workflow over `scripts/departures/board-candidates.csv`) before `job-boards.json`; only Greenhouse, Lever, Ashby and SmartRecruiters public boards; never LinkedIn, Naukri or other portals.
- Keys: `docs/secrets.md` names every key with no values; never ask for keys in chat. Accounts to fix before real users: `docs/stack.md`.
- `/mnt/project-files` sometimes gives I/O errors; write to `docs/` and copy across later. Worktrees are locked (`git worktree remove -f -f`); `.claude/` is in git's local exclude file (`git add -f`). The Project manager deletes merged remote branches.
- Vercel Hobby allows 100 deploys a day; working branches (`claude/`, `feature/`, `fix/`, `dependabot/`, `data/`) make no deployment, so push once per PR.

## Recent

- Draft Practice and timed-test questions (2026-10-31, branch `practice-drafts-2`, Development's own, awaiting expert review): 107 skills get 5 Practice questions (with open-bank twins and one follow-up) and 4 timed-test questions each, so every role has at least 15 Practice and 12 timed-test questions on its own skills (accounts and mechanical GET roles 20 and 16); all `reviewed: false` and dropped in production by `withoutDrafts` (`src/content/index.ts`); review pack regenerated (670 Practice, 486 timed-test lines).
- Small fixes (2026-10-31): /design's React #418 came from dates written with Intl on both sides of hydration (Node's and the browser's ICU can differ, e.g. "Sept" against "Sep" on the example applicants); client-rendered dates now use `src/lib/day-words.ts`, guarded by a client-bundle test, and the walk's untick waits for hydration and the save. The `mapLineFor` test compares its two reads inside one repeatable-read snapshot. Dead boards ashby/cartesia and lever/employ removed (279). This page cut from 94k characters to the current state.
