#!/bin/sh
# Run the entry, then verify its output against the bounty gate:
# UTF-8 text, one line, between 1 and 200 characters, not blank.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

text = Path("/output/entry.txt").read_text(encoding="utf-8")
print("characters:", len(text))
print("entry:", text)
assert text.strip(), "entry is blank"
assert "\n" not in text, "entry must be one line"
assert 1 <= len(text) <= 200, "entry length is outside the gate"
print("GATE PASS")
PY
