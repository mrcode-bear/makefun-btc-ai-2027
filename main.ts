// One Line for 2027: Bitcoin and AI
// Entry for make.fun bounty u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.
// Writes exactly one text (at most 200 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By end of 2027, Bitcoin trades above $150,000 while AI agents, not humans, place most retail trades — and the first agent-run fund quietly beats the S&P 500.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
