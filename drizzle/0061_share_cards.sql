-- LinkedIn share part 2 (docs/plans/linkedin-share-plan.md, approved by PM 2 for Milin 2026-12-09): share_cards holds one opt-in public share card per person, at /c/<token>, for "Post on LinkedIn". The token is 32 random bytes in base64url (43 characters, 256 bits) and the only way in; Stop sharing deletes the row, so sharing again makes a new token. Owner only: it goes with the account (cascade) and is in Download your data (export version 42). Row level security with no policies, like every table. Expand only: one new table and its index.
CREATE TABLE "share_cards" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "share_cards_token_shape" CHECK ("share_cards"."token" ~ '^[A-Za-z0-9_-]{43}$')
);
--> statement-breakpoint
ALTER TABLE "share_cards" ADD CONSTRAINT "share_cards_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "share_cards_token" ON "share_cards" USING btree ("token");--> statement-breakpoint
ALTER TABLE "share_cards" ENABLE ROW LEVEL SECURITY;
