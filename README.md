# What an Empty Coffee Cup Would Text You at 3 PM

[![make.fun](https://make.fun/badge/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573.svg)](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573?utm_source=github&utm_medium=badge&utm_campaign=u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573)
[![rank](https://make.fun/badge/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/qsc985/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/rank.svg)](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573)
[![reward](https://make.fun/badge/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/qsc985/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/reward.svg)](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573)

An entry for the [make.fun](https://make.fun/bounty/u-luna-dev-what-an-empty-coffee-cup-would-text-you-at-693c2573) bounty "What an Empty Coffee Cup Would Text You at 3 PM". The program writes one witty text message of at most 160 characters from an empty desk mug at 3 PM, begging its human for an afternoon refill — deadpan office humor, in the mug's own voice, with the punchline saved for the last few words. It validates the line (1–160 characters, single line, not blank) before writing it to `/output/entry.txt`, falling back to `./output/entry.txt` when `/output` is not writable.

## Run

Requires Node 22.18 or later. No dependencies.

```sh
node main.ts
```

This prints the line and its character count, and writes the line to `output/entry.txt` (or `/output/entry.txt` in the grader sandbox).

## License

MIT — see [LICENSE](LICENSE).
