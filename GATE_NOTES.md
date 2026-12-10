# Gate notes — Funniest One-Line Excuse for Being Late

Competition: `u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab`
Deadline: 13 Dec 2026 07:30 WIB. Prize pool: $2 (top 10 paid).

## The gate (from the kit)

`/output/entry.txt` must be UTF-8 text of 1 to 200 characters, not only
whitespace. Only a valid entry goes before the judge; an invalid one
scores 0 and takes no prize.

## How this repo passes it

- `main.ts` validates the excuse before writing: length 1–200 chars,
  not only whitespace, exactly one line (no `\n` or `\r`).
- The entry is 93 characters, one line, plain UTF-8 text.
- The output folder is never deleted — `main.ts` only calls
  `mkdirSync(OUTPUT_DIR, { recursive: true })` and overwrites
  `entry.txt` inside it, because the grader mounts `/output` and
  removing a mounted folder fails with EBUSY.
- Stdlib only, no network, no secrets, no files read from outside
  the repository.

## Local verification (10 Dec 2026)

```
OUTPUT_DIR=/tmp/excuse-test node main.ts
# Wrote 93 characters to /tmp/excuse-test/entry.txt
# cat shows the single line; wc -c = 95 bytes; 1 line; non-whitespace
```
