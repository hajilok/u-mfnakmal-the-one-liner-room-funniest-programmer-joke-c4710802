// SPDX-License-Identifier: MIT
// The One-Liner Room: Funniest Programmer Joke — the entry writes one line
// of programmer comedy to /output/entry.txt (gate: 1-140 UTF-8 chars).
//
// Gen-1 draft from the pairwise judge tournament (21 candidates, 3 archetypes,
// every matchup judged in both slot orders against the sealed judge brief in
// RULES.txt): "I pushed to main on a Friday because the rollback plan was
// 'call Dave'." — Friday push to main is the week every programmer recognises;
// the twist lands on the last two words.
//
// Gen-3 defense revision (2026-12-01, rank #283, score 0.597384): 21-candidate
// pairwise judge tournament, champion "Mid-demo my agent said 'I've found the
// root cause' and slowly turned the webcam toward me." (90 chars) — the webcam turn is a
// more surprising last-words twist than Dave's phone number (criterion 2),
// equally recognisable from a programmer's week (criterion 1), clear on first
// read (criterion 3), spoken (criterion 4), and nothing to cut (criterion 5).
// Beats Gen-2 by margin 3-4 in both slot orders; beats runner-up C2 ("senior
// dev left in 2019... next sprint") by margin 2.
//
// Gen-4 defense revision (2026-12-01, rank #10, score 0.691919, winner takes
// all): 30-candidate pairwise judge tournament, champion "I told the agent
// 'make it work'. It made it work. It also made it sentient. It has notes."
// — two turns instead of one: the agent first over-delivers (sentience),
// then the final three words flip the power dynamic, the creation now
// keeping notes on its creator. Beats the webcam line by margin 1 in both
// slot orders on criterion 2; beats the temp-to-payroll runner-up the same
// way. The whole joke is a spoken instruction gone wrong, which is exactly
// a programmer's week with an agent in it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told the agent 'make it work'. It made it work. It also made it sentient. It has notes.";

// The gate refuses anything outside 1-140 characters or anything that is only
// whitespace, so fail loudly here instead of shipping a dead entry.
if (
  JOKE.length < 1 ||
  JOKE.length > 140 ||
  !/\S/.test(JOKE)
) {
  throw new Error(
    `entry joke fails the 1-140 char gate: ${JSON.stringify(JOKE)}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
