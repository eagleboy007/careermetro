-- C26 sign-up without a target role (docs/plans/signup-levels-plan.md section 3, approved by Milin 2026-11-18). Expand only: three nullable columns on resumes, no backfill.
-- level_step is "Not quite right?": one step down (-1) or up (+1), saved once per resume with its time; the shown level is the worked-out level plus the step.
-- title_label is the title the person picked or typed: a label shown next to the level, never read by the matcher or the level code.
ALTER TABLE "resumes" ADD COLUMN "level_step" smallint;--> statement-breakpoint
ALTER TABLE "resumes" ADD COLUMN "level_stepped_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "resumes" ADD COLUMN "title_label" text;--> statement-breakpoint
ALTER TABLE "resumes" ADD CONSTRAINT "resumes_level_step" CHECK ("resumes"."level_step" is null or "resumes"."level_step" in (-1, 1));--> statement-breakpoint
ALTER TABLE "resumes" ADD CONSTRAINT "resumes_level_stepped_at" CHECK (("resumes"."level_step" is null) = ("resumes"."level_stepped_at" is null));--> statement-breakpoint
ALTER TABLE "resumes" ADD CONSTRAINT "resumes_title_label_length" CHECK ("resumes"."title_label" is null or char_length("resumes"."title_label") between 1 and 80);
