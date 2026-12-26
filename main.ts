// One Sentence: The Lie You Tell Yourself Every Morning —
// make.fun entry, written to entry.txt.
//
// The classic lie is "just five more minutes", but on its own
// it is a greeting card. The sentence earns its place by
// indicting the person who tells it: this is someone who set
// three alarms, laid out gym clothes the night before, and
// still negotiated with the snooze button as if tomorrow-me
// were a different, better person who would handle it. The
// lie, the evidence against it, and the imaginary better self
// all have to fit inside a single sentence.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship: exactly one
// sentence, one line, within a conservative character cap, and
// naming the lie plus the preparations it betrayed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie first, in the voice it is told in, then the three
// receipts: alarms, gym clothes, and the fictional tomorrow-me
// who was supposed to be a better person.
const LINE =
  "Just five more minutes, said the version of me who set " +
  "three alarms, laid out gym clothes, and genuinely believed " +
  "tomorrow-me was a different, better person.";

const MAX_CHARS = 200;

// Every requirement from the brief as a named check, so a
// failure message says exactly which rule the sentence broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the sentence is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.toLowerCase().includes("five more minutes"),
    why: "name the lie itself",
  },
  { ok: (t) => t.toLowerCase().includes("alarms"), why: "show the alarms" },
  {
    ok: (t) => t.toLowerCase().includes("tomorrow-me"),
    why: "the imaginary better self must appear",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`morning-lie entry rejected: ${broken.join("; ")}`);
  }
}

// Validate first, write second: tomorrow-me does not get to
// fix a malformed sentence either.
checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`morning-lie: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
