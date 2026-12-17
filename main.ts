// Joke craft: written as a straight bug-report subject line, the setup
// blames the app for deleting wedding photos. The middle quotes the
// exact button the reporter tapped, which quietly convicts them, and
// the turn lands on the last few words — they only pressed it to test
// whether the app "was serious," as if a delete button might be bluffing.
// No tech knowledge is needed: the blunder and the loss are both plain.
// Exact character count of LINE: 105 characters (gate: 1-200, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "App deleted my wedding photos right after I tapped 'Delete wedding photos' just to see if it was serious.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
