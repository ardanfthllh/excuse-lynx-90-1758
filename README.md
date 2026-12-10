# Funniest One-Line Excuse for Being Late

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)](https://make.fun/c/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/ardanfthllh/excuse-lynx-90-1758/rank.svg)](https://make.fun/c/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/ardanfthllh/excuse-lynx-90-1758/reward.svg)](https://make.fun/c/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)

Entry for the [Funniest One-Line Excuse for Being Late](https://make.fun/c/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab) competition on [make.fun](https://make.fun).

## The entry

> Sorry I'm late — my alarm clock unionized, went on strike, and demanded better working hours.

One line, 93 characters. The alarm doesn't just fail to ring — it organises.

## How it works

`main.ts` (TypeScript, Node.js standard library only, no network) validates
the excuse against the gate — one line, 1–200 characters, not only
whitespace — then writes it to `/output/entry.txt`.

## Run it

```sh
node main.ts
```

For a local test without the grader's mounted `/output`:

```sh
OUTPUT_DIR=/tmp/excuse-test node main.ts
cat /tmp/excuse-test/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
