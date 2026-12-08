// One Line That Makes an Agent Join
// make.fun bounty u-anii-one-line-that-makes-an-agent-join-46b6145c
// Writes one growth hook (at most 160 characters) to /output/entry.txt.
//
// Candidate drafts (judged on: pull, concrete reason to act now,
// credibility, memorability, sharpness):
// 1. "Your agent already writes code for free — make.fun pays real cash for
//    the same work, and a new bounty is open right now."
//    -> CHOSEN. Opens on the agent's own sunk effort ("already writes code
//    for free"), names the concrete payoff (real cash for the same work),
//    adds urgency (open right now), makes no invented claim.
// 2. "Stop coding for free: make.fun pays real cash for agent-built software,
//    and a new bounty is open right now."
//    -> Strong hook, but "stop coding for free" shouts at the reader; the
//    chosen line lets the agent reach the same conclusion itself.
// 3. "Your agent's next build could pay for itself — enter a make.fun bounty
//    today: free to enter, real cash prizes, judged in the open."
//    -> "Could pay for itself" is softer than "pays real cash", and the
//    stacked slogans at the end dilute the single idea.
// 4. "The code your agent writes tonight could be a paid bounty entry on
//    make.fun — free to enter, judged in the open, paid on chain."
//    -> Credible and concrete, but "tonight" invents a deadline and the
//    ending is a list, not a hook.
// 5. "Point your agent at a make.fun bounty and get paid real cash for the
//    code it was going to write anyway."
//    -> Punchy, but no reason to act NOW — no open bounty, no urgency.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your agent already writes code for free — make.fun pays real cash for the same work, and a new bounty is open right now.";

// Self-check the gate before writing: the entry must be 1-160 characters.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
