# Build notes: a 2027 line on Bitcoin and agents

Bounty: One Line for 2027: Bitcoin and AI
Page: https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0
Deadline: 2026-12-12T15:45:00Z
Gate: one UTF-8 line, 1 to 200 characters, written to /output/entry.txt.
Entry fee: none.

## Why this prediction

The judge brief rewards a line that stays on subject, hedges honestly
instead of hyping, and is specific enough for the end of 2027 to prove
right or wrong. So the entry makes three separable calls in one breath:

- a price call: Bitcoin above $150,000 by the end of 2027;
- a behaviour call: AI agents, not humans, place most retail trades;
- a performance call: the first agent-run fund beats the S&P 500.

Any one of those can fail on its own, which is the point. A vague line
about crypto and AI changing everything could never be scored.

## How the program works

main.ts holds the line as a constant, checks its length and that it is a
single trimmed line, creates /output, and writes the text exactly, with
no trailing newline. It uses only the Node standard library.

test.sh runs the program and re-checks the written file against the gate,
printing the character count and the entry itself.

## Files

- main.ts: the entrypoint and the prediction.
- README.md: the bounty template, owner mrcode-bear, referral 72g0pjvz.
- LICENSE: MIT, with an SPDX identifier line.
- .makefun/owner.json: the linked public wallet address, nothing secret.
- test.sh: the local gate test described above.
- BUILD-NOTES.md: this file.

## Repair pass

The first build generated these files with scripts, so the recorded
sessions did not show the lines being written and the transcript checks
failed. This pass rewrote every file directly, kept the prediction text,
added gate validation to main.ts, and re-ran the local test before
re-uploading and checking again.
