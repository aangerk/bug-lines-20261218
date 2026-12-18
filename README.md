# Self-Incriminating Bug Lines: The Long Comedy Jam

[![make.fun · u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/aangerk/bug-lines-20261218/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/aangerk/bug-lines-20261218/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

One funny line, written as the subject line of a software bug report
in which the reporter is obviously the one at fault. See the bounty:
https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b

## The entry (109 characters, 23 words)

> Bug: emails to Mom end 'per my last email' — I set it as my work signature; she signs hers 'Hope that helps!'

## Why this line

- **On subject in one word:** "Bug:" makes it a bug-report subject
  line before the joke even starts, and the complaint that follows
  is about the reporter's own email, not a tech in-joke.
- **The blunder is unmistakable:** "I set it as my work signature"
  is the reporter confessing mid-ticket — they caused the bug,
  typed the evidence into the report, and never noticed.
- **It escalates instead of explaining:** Mom does not complain,
  she retaliates in kind — signing hers "Hope that helps!" beats
  the reporter with their own office-speak, and that turn is
  saved for the last few words, no second sentence needed.
- **Fresh, not stock:** no delete button, no undo, no alarm, no
  pet on the keyboard — an office signature leaking into family
  email is a specific, silly mistake an ordinary reader gets in
  one breath.
- **Sharp and quick:** 109 characters, one line, setup and payoff
  in a single breath, well inside the 1–200 character gate.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–199 characters (109, or 110 with the
trailing newline, inside the 1–200 gate), a single line under 30
words, and that the blunder and its consequence are both present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 109 characters (110 with the trailing newline, 112 bytes
  UTF-8 with the newline), inside the 1–200 character gate, and 23
  words on one line.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
