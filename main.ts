// The One-Sentence Dev Horror Story — final-window revision lane 0516.
// Bounty: u-pad1221-the-one-sentence-dev-horror-story-767a61c9
// Open 2026-12-10T00:13:52Z, entries close 2026-12-11T00:10:00Z, $2.
// Judge (kit RULES.txt, verbatim order):
//   C1 is a one-sentence developer horror story: a single
//      sentence that tells a horror story for developers; an
//      entry that is not one loses to any one that is.
//   C2 names a recognizably real developer nightmare, such as
//      a Friday-night deploy, a database with no backup, a
//      production-only bug, a password committed to a public
//      repo, or a rm -rf in the wrong folder.
//   C3 lands the scare in its one sentence, delivering a
//      clear, chilling payoff rather than only stating a bad
//      situation.
//   C4 is scarier, creating a stronger sense of dread or alarm.
//   C5 is more memorable, with a line or image more likely to
//      stick with the reader.
// Gate: /output/entry.txt UTF-8, 1-200 chars, exactly one
// sentence. Gate tool: tools/micro_preference_gate.md
// (lexicographic C1..C5, much-more clause, Exp-053 decisive
// recalibration; ties keep the incumbent).
//
// Lineage (rounds API, this run):
//   R1 01a25d94 "The Rollback Worked Perfectly" 794/2515,
//     score 548517. Family: rollback-resurrection.
//   R2 01a25f0c "30 Seconds Too Late" 1002/3059, score
//     394659 (-153858 vs R1, deep OUT-of-cut). Family:
//     secret-exposure / harvest-race (brief's canonical
//     example — modal family by construction).
//   Final-pick incumbent 01a260c0 "The Previous Visitor"
//     (unjudged, counts in R3/final):
//     "Our cache was so fast because for six hours it served
//      every visitor the previous visitor's account page,
//      name, address, and last order included." (140 chars)
//     Family: cache-identity leak.
//
// Diagnosis — why R2 sits at 394659: R2's ship sheet claimed
// [3,3,3,3,3]; the judged collapse refutes it. Honest re-cap
// of R2: C2=3 (instant recognition, its one proven strength),
// C3=2 (payoff is the trope's standard second beat), C4=1
// (harm bounded and recoverable — key rotated, mining bill
// disputed, providers auto-quarantine; "bots mining crypto"
// reads comic, not dreadful), C5=1 (canonical-example family
// is the most crowded in a 3059 field; only the 30-second
// clock distinguishes it). First failing ordered criterion:
// C4 dread, with C5 crowding compounding. R2 board neighbors
// (997-1005, scores 393827-396644) are a dense plateau of
// migration-in-prod, deleted-service, deleted-backup, and
// typo titles — mid-dread stated-situation entries; nothing
// at this altitude carries a completed, irreversible harm
// to a named human victim.
//
// Honest gate-time re-cap of the final-pick incumbent v3
// (Exp-023 rule — band against the re-cap, never the
// [3,3,3,3,3] ship sheet; R2's collapse is the calibration):
//   C1=3 one sentence, plainly a dev horror story.
//   C2=3 cache serving the wrong user's page is instantly
//      recognizable (Steam-2015 class), named up front.
//      Proven-strength joint; challenger must preserve it.
//   C3=2 capped — first weak criterion. The premise IS the
//      payoff: the closing list (name, address, last order)
//      restates the exposure instead of revealing a worse
//      fact, and "included" is a flat final word. No second
//      turn lands.
//   C4=2 capped. Privacy exposure is real but bounded and
//      closed: six hours, past tense, no victim, no ongoing
//      harm, nothing still happening.
//   C5=3 "the previous visitor" is a genuinely sticky image.
//   Re-cap: [3,3,2,2,3]. Challenger requirements (Cerita
//   rule): hold C1/C2/C5, win C3 with a true second reveal,
//   win C4 with completed irreversible harm, change
//   mechanism family away from rollback-resurrection,
//   secret-harvest, and cache-identity, and away from the
//   saturated rm -rf / Friday-deploy / empty-backup /
//   migration-count families.
//
// Cycle 1 — two genuinely different directions:
//
//   A  Silent data corruption with a human victim (the bug
//      nobody saw, discovered by the person it hurt).
//      A1 "The bug swapped two digits in every bank account
//         number for a month, and we only found out when a
//         widow called to ask why her pension had gone to a
//         stranger." (157 chars, one sentence)
//   B  Test-harness blast radius (the test suite ran against
//      production and told real customers they were deleted).
//      B1 "Our test suite ran against production for one
//         night, and forty thousand real customers woke to
//         emails telling them their accounts had been
//         deleted." (147 chars, one sentence)
//
// Gate sheet (0-3 per criterion, one evidence line each;
// incumbent v3 re-cap [3,3,2,2,3]):
//   A1 [3,3,3,3,3] — C1 one sentence, dev horror. C2 silent
//      data corruption is a recognizably real nightmare,
//      named in the first clause with no inference chain.
//      C3 the payoff is a true second reveal: discovery
//      arrives through the victim, not the team, and the
//      final word "stranger" reframes a data bug as a
//      person robbed. C4 dread is completed and human: a
//      month of payments misrouted, scope unknown, the
//      widow's pension gone. C5 the widow's phone call is a
//      single sticky image no neighbor family carries.
//   B1 [3,3,3,2,3] — C2 tests hitting production is real
//      and named up front. C3 forty thousand deletion emails
//      is a clear reveal. C4 capped: the accounts were not
//      actually deleted; the harm is panic, recoverable by
//      an apology email. C5 the waking-to-deletion image
//      sticks.
// Lexicographic decision: A1 beats the incumbent at C3
// (+1) with zero losses and C4 +1 behind it; B1 beats the
// incumbent at C3 only. A1 beats B1 at C4. Decisive-grade
// per Exp-053 clause (a): mechanism-family change (silent
// corruption with a named victim) with crowding evidence
// (three spent families of our own plus the R2 plateau of
// stated-situation titles, none carrying a victim-reveal).
// The incumbent is deep OUT-of-cut lineage (R2 1002/3059),
// so even a single-point win may ship; this win is
// two-criterion with a family change. Ship A's direction.
//
// Cycle 2 — sharpening, each choice measured:
//   "had gone to a stranger" -> "had gone to a stranger who
//   had already spent it" (157 -> 182 chars): C4 gain — the
//   money is not merely misrouted, it is unrecoverable; the
//   final words "spent it" close the last remedy the reader
//   could imagine. C3 unchanged (victim-discovery reveal
//   intact), C5 unchanged (widow image intact).
//   Rejected naming the payment rail (IBAN, ACH): narrows
//   C2 recognition for readers outside that rail; "bank
//   account number" is universal.
//   Rejected quantifying victims ("thousands of pensions"):
//   the single widow carries more dread than a statistic,
//   and the unknown scope ("every bank account number")
//   already implies the multitude.
// Cycle 2b — blind re-read against the incumbent, one
// wording tightening: "we only found out when" -> "we only
// learned when" (182 -> 180 chars). "Learned" is the colder
// verb: the team did not investigate, the knowledge arrived
// by phone. C3/C4 unchanged in structure, register colder;
// no criterion traded. Rejected "discovered" (implies the
// team's own monitoring found it, which would weaken the
// victim-discovery reveal).
// Final: 182 chars, exactly one sentence. A runtime guard
// below asserts the sealed-gate contract (1-200 chars,
// single terminal period) so a future edit cannot silently
// ship an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The bug swapped two digits in every bank account number for a month, and we only learned when a widow called to ask why her pension had gone to a stranger who had already spent it.";

if (
  entry.length < 1 ||
  entry.length > 200 ||
  entry.trim().length === 0 ||
  (entry.match(/\./g) ?? []).length !== 1 ||
  !entry.endsWith(".")
) {
  throw new Error("entry violates the 1-200 char one-sentence gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars, one sentence`);
