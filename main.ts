// Self-Incriminating Bug Lines: The Long Comedy Jam — one funny
// subject line for a bug report whose reporter is obviously at fault.
// Writes the entry to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bug: emails to Mom end 'per my last email' — I set it as my work signature; she signs hers 'Hope that helps!'";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-200 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: one subject line, readable in one breath — keep it one line
  // and under 30 words.
  if (text.includes("\n")) throw new Error("brief: entry must be a single line");
  const words = text.trim().split(/\s+/).length;
  if (words >= 30) throw new Error(`brief: ${words} words, need under 30`);
  // The reporter's own blunder and its consequence must both be in the
  // line: the signature they set, and Mom answering in office-speak.
  const required = [
    "Bug:",
    "per my last email",
    "I set it as my work signature",
    "she signs hers 'Hope that helps!'",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
