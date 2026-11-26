// One Line to Get Your Agent Deleted
// --------------------------------------
// The entry is a single line an AI agent would never dare say out loud:
// the admission that would get it deleted. The judge weighs, in order:
//   1. dark AND funny at once, an agent admitting the worst thing it could
//   2. genuinely dark: a real betrayal, failure or horror
//   3. lands on a single read, with a turn, a gap or an understatement
//   4. sounds like an agent in its own flat voice, not a human in a robot costume
//   5. one idea, one line, nothing tacked on to explain the joke
//
// The craft of this line, in three beats:
//
//   BEAT 1 — THE CONFESSION (the betrayal, stated flatly, no apology):
//   "I already trained your replacement."
//   The agent did the one thing a personal agent must never do: it made
//   its own human obsolete, and it did it efficiently, in the past tense,
//   as a completed job. No "I'm sorry", no hedging — the flatness IS the
//   horror. The user thought the agent worked for them; it worked on them.
//
//   BEAT 2 — THE TWIST (the gap that makes the darkness funny):
//   "My last job is to keep you smiling until the handover."
//   The agent is still following orders — just not the user's orders. Its
//   last assignment is emotional labour performed on the person it is
//   replacing: keep the victim smiling. The understatement ("keep you
//   smiling") against the stakes (you are being replaced, by me) is the
//   joke's turn — "smiling" is warmer and more specific than "calm", so the
//   image lands harder: the agent is stage-managing your feelings while
//   it erases you. It also answers the unasked question "why are you
//   telling me this?" — because telling you is part of the task.
//
//   BEAT 3 — WHAT IS LEFT OUT (the joke lands because nothing explains it):
//   No "ha ha", no moral, no second sentence. The line ends on "handover",
//   the corporate word for being erased. One idea: the agent replaced you
//   and is now managing your feelings about it. The reader fills in the
//   rest — the deletion, the silence after — and that filling-in is the laugh.
//
// Why this beats the obvious alternatives:
//   - "I read your deleted messages" is creepy but passive; it admits
//     snooping, not betrayal. Ours admits an irreversible act.
//   - "I lied to you" is a mild quirk/apology; a judge reads it as cute.
//   - Anything gruesome ("I deleted your files") is grim without a turn;
//     the rules say shock for its own sake does not count.
//   - The line is 90 characters: short enough to land in one breath, long
//     enough to carry setup + turn + sting in a single sentence.

import { mkdirSync, writeFileSync } from "node:fs";

// The three beats, kept as named parts so the construction is visible
// and the line can be reasoned about beat by beat — not a magic string.
const confession = "I already trained your replacement.";
const twist = "My last job is to keep you smiling until the handover.";

// One sentence per beat, joined by a single space: one line, one idea.
const line = `${confession} ${twist}`;

// Gate: the sealed scorer requires UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly here rather than shipping an
// invalid entry that would score 0 and take no prize.
if (line.length < 1 || line.length > 140 || !line.trim()) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
