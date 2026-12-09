import { ImageResponse } from "next/og";
import { connection } from "next/server";
import { shareCardWords } from "@/lib/share/card";
import { shareCardForPage } from "@/lib/share/card-store";

/*
 * The share card's own preview image for LinkedIn (docs/plans/linkedin-share-plan.md part 2): the card's title and one
 * line, in the light theme's tokens (an image can't read CSS variables, so the values are copied from globals.css).
 * An unknown token gets the plain CareerMetro words, never anyone's details.
 */

export const alt = "A CareerMetro share card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#f4f5f8"; // --bg
const SURFACE = "#ffffff"; // --surface
const INK = "#12151c"; // --ink
const MUTED = "#586072"; // --muted
const LINE = "#dce0e8"; // --line

export default async function Image({ params }: { params: Promise<{ token: string }> }) {
  await connection();
  const { token } = await params;
  const card = await shareCardForPage(token);
  const words = card ? shareCardWords(card) : { title: "CareerMetro", line: "Your next role, one pitstop at a time." };
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: BG, padding: 56 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: SURFACE,
            border: `2px solid ${LINE}`,
            borderRadius: 24,
            padding: 56,
          }}
        >
          <div style={{ display: "flex", fontSize: 28, color: MUTED, letterSpacing: 2 }}>CAREERMETRO · SHARE CARD</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 700, color: INK, lineHeight: 1.1 }}>{words.title}</div>
            <div style={{ display: "flex", fontSize: 34, color: MUTED, lineHeight: 1.3 }}>{words.line}</div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: MUTED }}>careermetro · free during the beta</div>
        </div>
      </div>
    ),
    size,
  );
}
