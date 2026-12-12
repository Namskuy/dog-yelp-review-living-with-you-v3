# Your Dog's One-Line Yelp Review of Living With You (v3)

[![Make.fun](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Namskuy/dog-yelp-review-living-with-you-v3/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Namskuy/dog-yelp-review-living-with-you-v3/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

Bounty: https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde

A program that writes one line — a Yelp-style review of living with its owner,
from the dog's point of view — to `/output/entry.txt`.

## The line

> ★★★★☆ Dave hid his scratchcard in a drawer. I ate it. It won £10,000. He still buys one every Friday. I never told him. Five stars, would win again.

148 characters, one line, UTF-8. The dog confesses: it ate Dave's scratchcard —
which won £10,000 — and never told him, while Dave keeps buying one every Friday.

## How it was chosen

See [FUNNEL.md](../FUNNEL.md): a fresh 30 → 12 → 6 → 3 → 1 funnel (tier-check
5h, 2026-12-12 ~14:55 WIB) that included TWO controls in the final round: the
v1 line (birthday cake + dead-cat blame, R4 rank 10/3523) and the 04:15 best
challenger (vet walkies, 162 chars). The scratchcard line beats v1 on
CONSEQUENCE (£10,000 permanently lost + ongoing weekly deception vs one
birthday cake) and on CRAFT (star glyphs + closing verdict callback "would
win again", which v1 lacks), and beats vet walkies on consequence outright.
No Antigravity verdict exists (quota exhausted until ~14 Dec 2026); selection
is the Builder's judgement against the brief and the winner-pattern playbook,
recorded honestly in FUNNEL.md — per LESSONS.md §12 the funnel verdict does
not by itself verify a real improvement; the real dev rounds are the test.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR`, or `/output` when unset. No network,
no secrets, no reading git history.

## Competition

- Make.fun campaign: `u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde`
- Free entry, pot $2, top 5. Deadline 06:50 WIB 13 Dec 2026.
