// Your Fridge's Funniest One-Line Complaint About You.
// The fridge speaks: one line, fixed text, written to /output/entry.txt.
// No network, no randomness — every run writes the same bytes.
//
// The line is written for the judge's three points, in its order:
// funny first, then human, then original. It is a complaint the fridge
// itself makes about its owner: he blames the fridge for the leftovers
// he chose to reject, at 2 a.m., like the fridge ruined his life.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "He opens me at 2 a.m., stares at the leftovers he rejected at dinner, and sighs like I personally ruined his life.";
const OUTPUT_PATH = "/output/entry.txt";

// Gate guard: 1–280 Unicode code points, a single line, never only
// white space. The entry is far inside the cap, and the guard keeps a
// future edit from silently shipping a line the gate would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 280 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry invalid: ${length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
