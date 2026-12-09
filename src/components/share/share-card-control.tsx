"use client";

import { ExternalLink, Share2 } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { linkedInShareHref, shareCardPath } from "@/lib/share/card";

const ICON = { size: 15, strokeWidth: 1.75, "aria-hidden": true } as const;
const FAILED = "That didn't work. Please try again.";

export type ShareCardActions = {
  /** Makes the card public and returns its token, or the words to show. */
  start: () => Promise<{ ok: true; token: string } | { ok: false; message: string }>;
  /** Deletes the card; null when it worked, or the words to show. */
  stop: () => Promise<string | null>;
};

export const SHARE_CARD_CONFIRM =
  "This makes a public page anyone with the link can open: your first name, destination, level, how many of its skills you have and have proved, and your verified certificates. Never your gaps, resume, company, pay or contact details.";

const link =
  "inline-flex min-h-11 items-center gap-1.5 text-[0.82rem] font-[550] text-ink underline-offset-2 hover:underline";

/**
 * "Post on LinkedIn" (docs/plans/linkedin-share-plan.md part 2): the first press asks before the share card becomes
 * public; then it offers LinkedIn's public share link for the card, the card itself and Stop sharing. Nothing goes to
 * LinkedIn from us: the person posts there themselves. `origin` makes the link absolute for LinkedIn. Without actions
 * (example data) nothing is saved.
 */
export function ShareCardControl({ token: initial, origin, actions }: { token: string | null; origin: string; actions?: ShareCardActions }) {
  const [token, setToken] = useState(initial);
  const [base, setBase] = useState(initial);
  if (base !== initial) {
    setBase(initial);
    setToken(initial);
  }
  const [asking, setAsking] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const statusRef = useRef<HTMLParagraphElement>(null);
  const say = (words: string) => {
    setMessage(words);
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const makePublic = () => {
    if (pending) return;
    if (!actions) {
      setAsking(false);
      say("Example data: nothing is shared.");
      return;
    }
    start(async () => {
      const result = await actions.start().catch(() => ({ ok: false as const, message: FAILED }));
      if (!result.ok) return say(result.message);
      setAsking(false);
      setToken(result.token);
      say("Your share card is public. Post it on LinkedIn when you're ready.");
    });
  };

  const stopSharing = () => {
    if (pending || !actions) return;
    start(async () => {
      const error = await actions.stop().catch(() => FAILED);
      if (error) return say(error);
      setToken(null);
      say("You stopped sharing. The old link no longer opens anything.");
    });
  };

  const page = token ? `${origin}${shareCardPath(token)}` : null;
  return (
    <div className="flex flex-col gap-2 text-[0.82rem]">
      {page ? (
        <div className="flex flex-wrap items-center gap-x-4">
          <a href={linkedInShareHref(page)} target="_blank" rel="noopener noreferrer" className={link}>
            <Share2 {...ICON} />
            Post on LinkedIn
            <span className="sr-only"> (opens LinkedIn in a new tab)</span>
          </a>
          <a href={page} target="_blank" rel="noopener noreferrer" className={link}>
            See your share card
            <ExternalLink {...ICON} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button type="button" onClick={stopSharing} aria-disabled={pending || undefined} className={`${link} text-muted hover:text-ink aria-disabled:opacity-70`}>
            Stop sharing
          </button>
        </div>
      ) : asking ? (
        <div role="group" aria-label="Make your share card public" className="flex flex-col gap-2 rounded-md border border-line bg-surface-2 p-3">
          <p>{SHARE_CARD_CONFIRM}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" busy={pending} onClick={makePublic}>
              Make it public
            </Button>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="ghost" className="self-start" onClick={() => setAsking(true)}>
          <Share2 {...ICON} />
          Post on LinkedIn
        </Button>
      )}
      <p ref={statusRef} tabIndex={-1} role="status" className={message ? "text-muted" : "sr-only"}>
        {message}
      </p>
    </div>
  );
}
