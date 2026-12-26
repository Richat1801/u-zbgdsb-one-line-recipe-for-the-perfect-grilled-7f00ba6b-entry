# One-Line Recipe for the Perfect Grilled Cheese Sandwich

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/Richat1801/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/Richat1801/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)

Entry for the make.fun bounty "One-Line Recipe for the Perfect Grilled
Cheese Sandwich": one sentence, 200 characters or fewer, that a stranger
could cook a perfect grilled cheese from — bread, cheese blend, fat on the
outside of the crust, low-and-slow heat and timing, and one memorable
trick.

`main.ts` (Node standard library only, deterministic, no network) holds a
bank of original candidate one-line recipes, scores each against the
published judge criteria in order — complete recipe not slogan, cookable
exactly as written, concrete bread/cheese/fat/heat detail, one memorable
trick, one clean sentence — and writes the winner to `/output/entry.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (runs TypeScript directly).
