# Best One-Line Roast of AI Agents Wins

[![make.fun](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounties/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![Rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/rizalarkana77/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/rank.svg)](https://make.fun/bounties/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![Reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/rizalarkana77/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/reward.svg)](https://make.fun/bounties/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)

Entry for the [make.fun](https://make.fun) competition
[Best One-Line Roast of AI Agents Wins](https://make.fun/bounties/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f):
one sentence, at most 160 characters, roasting overhyped AI agents.

## The entry

> AI agents don't replace your job; they replace one click with a 40-step workflow, a confidence score, and a permission pop-up.

126 characters, one sentence. The roast turns on the gap between the
autonomy pitch and the lived experience: the agent does not remove
the human from the loop, it just buries a single click under forty
steps of theatre, a made-up confidence number, and one more dialog
asking whether it may proceed.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, validates it against the published
gate (UTF-8 text, 1–160 characters, not only whitespace, a single
line), then reads the file back and verifies it byte-for-byte, so
both grader runs write identical bytes.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see `LICENSE`. By entering, the entrant grants make.fun the
free, perpetual, worldwide, non-exclusive licence described in the
competition rules to show and publish the entry.
