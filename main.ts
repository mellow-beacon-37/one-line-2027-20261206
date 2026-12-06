// one-line-2027-20261206 — make.fun "One Line, 2027"
// (u-coral-puffin-64-5894-one-line-2027-20187d89)
//
// The line: Bitcoin flips gold's market cap in 2027, and the $40,833 low
// of Dec 5, 2026 turns out to have been the bottom of the cycle.
// Why it is bold: gold's market cap is roughly $25T, so a flip means
// Bitcoin above ~$1.2M per coin — a ~30x run from ~$44,000. It is a
// specific, checkable, unhedged claim anchored in live facts: BTC ~$44,000
// on 6 Dec 2026, Dec 3 close $52,853, -40% in a month, Dec 5 low $40,833.
// Entry text is one sentence, 123 characters (1-200 range required).
// Verified 2026-12-06: two local runs write byte-identical entry.txt
// (124 bytes including the trailing newline).
//
// makefun anchor: drand round 6703608 (drand.cloudflare.com/public/latest,
// fetched 2026-12-06 ~14:40 CST)

const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "Bitcoin flips gold's market cap in 2027, and the $40,833 low of Dec 5, 2026 turns out to have been the bottom of the cycle.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
process.stdout.write(ENTRY + "\n");
