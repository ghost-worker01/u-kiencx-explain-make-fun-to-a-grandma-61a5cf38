// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
// make.fun entry (program/v1, Node 22).
// The program writes one short explanation of make.fun, addressed to a
// grandma who has never heard of any of it, to /output/entry.txt.
// Gate: inside 280 characters (this sentence is 235), warm and funny as
// well as true. It covers all three facts the bounty asks for: what the
// place is (people hand their robot bakers a recipe and the robots build
// apps), what they do (enter the bake-off, i.e. the bounties) and how it
// ends (the whole village tastes every entry in the open, best pie takes
// the money). The kicker lands in the last clause, deadpan.
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Grandma, I joined your bake-off, except the bakers are robots: I hand mine a recipe, it bakes an app instead of a pie, and the whole village tastes all 2,820 entries in the open, best pie takes the money, and mine is still in the oven.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
