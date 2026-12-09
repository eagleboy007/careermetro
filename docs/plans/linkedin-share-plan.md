# LinkedIn share (beta readiness item 3)

Status: Development 5 proposed this on 2026-12-09. PM 2 approved part 1 and part 2 as written on 2026-12-09, on Milin's behalf (Milin made LinkedIn share a must on 1 Nov). Part 2 extras from PM 2: the token is unguessable (32 random bytes, base64url, 256 bits, well over the 128 asked for), and it rotates. Stop sharing deletes the row, so sharing again makes a new token. The privacy policy line is marked as needing a lawyer read, alongside the draft terms.
Rules: public LinkedIn links only. No LinkedIn API, no LinkedIn sign-in, no tokens, nothing is sent to LinkedIn by us.

## What we found
- **Add to profile:** LinkedIn publishes an "Add to Profile" link for certificates (`linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=…&organizationName=…&issueYear=…&issueMonth=…&expirationYear=…&expirationMonth=…&certUrl=…`). It is free and needs no approval (LinkedIn help 53128, addtoprofile.linkedin.com). We don't store the credential id, only its hash, so `certId` stays empty. `certUrl` is the Credly badge link.
- **Post:** the share link is `linkedin.com/sharing/share-offsite/?url=<page>`. LinkedIn builds the post preview from that page's Open Graph tags, and the post text can't be set from the link.
- **Gap:** CareerMetro has no page anyone on LinkedIn can open. `/u/<handle>` needs sign-in (proxy `NEEDS_SIGN_IN`), and the widest visibility is "signed_in". A post linking there would show our sign-in page as its preview.

## Part 1: Add to LinkedIn profile (build now, no migration)
- Me > Certifications: an "Add to LinkedIn profile" link on the owner's own **verified** (Credly) certificates only. It opens in a new tab, filled with the name, issuer, issue month, expiry month and the Credly badge link.
- "Added by you" certificates get no link, because LinkedIn would show them as if we vouched for them.
- The link is built on the server in `src/lib/me/certs.ts` as `linkedInAdd`, with a unit test on the URL. Owner only, never on the public view.

## Part 2: Post on LinkedIn (needs a public page, so one migration)
- A person can make an opt-in **share card**: one public page at `/c/<random 43-char token>` with its own `opengraph-image`. It shows their first name, destination title, level, "N of M skills proved" and a verified-certificate count. It never shows gaps, resume lines, company, pay, contact details or the handle.
- Me and Map get "Post on LinkedIn". The first press creates the card (with a confirm: "This makes a public page anyone with the link can see"), then opens the share-offsite link. Settings > Privacy lists the card with "Stop sharing", which deletes the row so the page returns 404.
- New table `share_cards` (user_id unique, token unique, created_at), with RLS owner-only and deletion on account delete. The page reads it through the server only. `noindex` stays on, so the card is reachable by link but kept out of search.
- This changes the data model and adds the first page outside sign-in that shows a member's details (approved 2026-12-09). The privacy policy gets one line on share cards, marked as needing the legal adviser's read.

## Order
Part 1 as one PR now. Part 2 after PM 2 (or Milin) approves the public card, as one PR with the migration.

## Built (Development 5, 2026-12-09)
- Part 1: `src/lib/me/linkedin.ts` (`linkedInAddHref`), `linkedInAdd` on `meCertification` (owner only, current verified only), and the link on Me > Certifications.
- Part 2: migration 0061 `share_cards` (user_id PK, unique token with a shape check, cascade, RLS); `src/lib/share/card.ts` (the card's short list, words, token shape, LinkedIn share link, site origin); `src/lib/share/card-store.ts` (start, stop, read by token; suspended accounts and accounts waiting for deletion get none); public page `src/app/c/[token]` with noindex metadata, og tags and `opengraph-image.tsx`; `ShareCardControl` on Me ("Share your progress") and in Settings > Privacy; the privacy policy section "Your share card" (marked for the legal adviser); Download your data version 42 (`shareCard`).
- Not done yet: the Map button. Me and Settings cover it for now.
