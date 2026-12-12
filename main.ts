// One Line for 2027: Bitcoin and AI
// The whole entry is one prediction; this program only delivers it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By end of 2027, Bitcoin trades above $150,000 while AI agents, not humans, place most retail trades — and the first agent-run fund quietly beats the S&P 500.";

function assertGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${length}`);
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be a single trimmed line");
  }
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

assertGate(LINE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
