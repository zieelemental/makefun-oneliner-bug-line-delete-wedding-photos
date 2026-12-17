// Joke craft: written as a straight bug-report subject line, the setup
// blames the app for deleting wedding photos. The middle quotes the
// exact button the reporter tapped, which quietly convicts them, and
// the turn lands on the last few words — they only pressed it to test
// whether the app "was serious," as if a delete button might be bluffing.
// No tech knowledge is needed: the blunder and the loss are both plain.
// Revision note: the quoted button label is now named separately and
// interpolated into the complaint, mirroring how the report itself
// works — the reporter's own quoted tap is the evidence against them,
// set inside their accusation against the app. The assembled wording
// is unchanged byte for byte; only its construction is made explicit.
// Exact character count of LINE: 105 characters (gate: 1-200, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The incriminating evidence, quoted exactly as the reporter tapped it.
const BUTTON_LABEL: string = "'Delete wedding photos'";

const LINE: string =
  `App deleted my wedding photos right after I tapped ${BUTTON_LABEL} just to see if it was serious.`;

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath: string = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
// Single line, no trailing newline: the file is the line itself.
writeFileSync(entryPath, LINE, "utf8");
