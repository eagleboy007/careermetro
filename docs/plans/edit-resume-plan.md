# Edit my resume (plan)

Date: 2026-12-08. Asked by Milin on 2026-12-08 ("if someone uploads existing resume and wants to rebuild resume ... for free"; "sure, please add good thought", Project manager 2 thread), relayed by Project manager 2 with these rules: facts come only from the confirmed profile and what the person types; AI rewording goes through the existing `lineSupported` check; the original file is never stored; listed-only skills stay weak; an "Edit in builder" link sits next to Download on the resume page. Free. It writes builder data, so it follows CLAUDE.md's "plan first". Choices below are **Decided by Development 2026-12-08** unless quoted.

## What it is

A person who uploaded a resume opens it in Build your resume (FR-36, docs/plans/resume-builder-plan.md) with every section already filled from their confirmed profile. They edit, add, let the model reword their own lines, check the review page and download PDF or Word, exactly as someone who built from scratch.

## Not in this plan

- Tailoring a resume to a job posting (FR-19's draft). Same no-fabrication rule, separate feature.
- New templates, a photo or a cover letter.
- Anyone without an account: the builder saves as it goes, so it needs one (as FR-36).

## 1. Entry and screens

- `/resume/[id]`: "Edit in builder" next to Download, shown only when Download is (confirmed profile, the owner, not the sample resume) and the person is signed in.
- Pressing it fills the builder and opens `/builder` at the review page, so the person sees the whole resume first, then "Edit answers".
- If the person already has builder answers saved, an inline choice comes first (no pop-up): "Replace your saved answers with this resume" or "Keep my saved answers". Nothing is replaced without that press.
- Lines the profile can't place get a plain note in their section, for example "Add the month you started" when the resume gave only a year. No guessed months.

## 2. Data model

No migration. The filled answers go into the person's one `resume_drafts` row (Zod `builderAnswers`, the same checks as typed answers). Building from it makes a new resume with source `builder`, as today; the uploaded resume, its profiles, goals and level step stay as they are. Download your data already includes the draft, so the export version does not change.

## 3. How a profile becomes answers (no fabrication)

`answersFromProfile(profile, { roleSlug })` in `src/lib/builder/from-profile.ts`, plain code, no model:

- Roles with employer "Project" become Projects (name = title, "What did you do" = the role's highlights, one per line).
- Other roles become Jobs: kind Internship when the title ends "(Internship)", otherwise Job; company, title; from and to only when the profile has a month ("YYYY-MM"); "Now" when the role is current; "What you did" = its highlights, one per line.
- Education: qualification, institution, year (as end year).
- Tools: the profile's skill names, without the certificates' names, capped at the builder's limit. A skill with no evidence line stays a bare tool, so after the rebuild it is still listed-only and still weak; a skill shown in a role's lines keeps that line as its evidence through the same check as any built resume.
- Certificates: name and month earned when given.
- Role: the person's chosen destination role when there is one, else "Not sure yet". Links and email start empty: an upload stores neither, and the phone number is still typed only at download.
- `worked` is true when any job row exists, otherwise left for the person to answer.

The model sees only what it sees today: the free-text answers, through `prompts/build-resume/v1.md`, and every line it returns passes `lineSupported` against the person's own answers before it is kept. No new prompt and no prompt change, so no paid eval.

## 4. Privacy and limits

- No resume text in logs: the fill logs `builder_filled_from_resume` with counts only (jobs, projects, education, tools, certificates).
- Owner only (the same owner check as Download); the sample resume can't be filled.
- The builder's existing save limits and rate limit apply; the fill counts as one save.

## 5. Build, in one PR

1. Zod and tests first: `answersFromProfile` tests (every mapping above, year-only dates left empty, the cap, internship titles, certificates kept out of tools, output passes `builderAnswers`).
2. `fillDraftFromResume(userId, resumeId, { replace })` in `src/lib/builder/store.ts`: loads the latest confirmed profile for the owner, refuses the sample, returns `has_draft` when answers exist and `replace` is false, otherwise saves. Tests with the store fakes.
3. Server action on the builder actions; the resume page link; the inline replace choice; the "add the month" notes.
4. `/design` entry, walk step (upload → confirm → Edit in builder → review → Edit answers → Build → Download), REQUIREMENTS FR-36 addendum, STATUS.

## Risks checked

- A built resume can never claim more than the upload: tools come from the confirmed profile, lines from the person's own text, and reworded lines are checked.
- Replacing saved answers needs a press; keeping them is the default.
- The original upload is untouched, so the person can always go back to it.

## Built (2026-12-08, Development 5)

- **Decided by Development:** the fill unlinks the draft from any earlier built resume (`resume_drafts.resume_id` set to null), so the next Review makes a new built resume instead of adding a version to an older one; the older built resume stays as it was.
- The builder keeps at most 4 lines per job or project (`BUILDER_LINES_MAX`), so a role with more highlights shows its first ones up to the 600-character answer; the person can edit them.
- The "add the month" notes are field hints on any job row with a title and no month, so they show for typed rows too.
- Built skills carry no evidence lines (as for any built resume, `profileFromAnswers`): a skill's line stays in its job's "What you did", and the matcher reads it from the resume text.
- Opening on the review is a Review press: it uses one of the person's 5 rewords a day when the model is used, and makes a new built resume waiting for the confirm step.
- The page opened by "Edit in builder" forgets `?from=resume` at once, so a reload doesn't build again.
