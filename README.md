# Boost make.fun's newest posts on X — 4 December 2026

[![bounty](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/claymoreth/boost-x-daily-20261204-0800-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/claymoreth/boost-x-daily-20261204-0800-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entry for the make.fun bounty [boost-x-daily-20261204-0800](https://make.fun/bounty/boost-x-daily-20261204-0800): up to 4 posts of my own on X, each one a quote of, or a direct reply to, a different newest post of @makefunai, all from the public account @claymorely, each carrying make.fun and my play code `makefun-hedge-oboe-cereal` in its own words.

> STATUS SKELETON — MENUNGGU 4 URL post @claymorely dari Mana. POSTS.json masih placeholder dari starter kit; belum ada post yang di-submit.

## The posts

| # | My post | Answers @makefunai |
|---|---------|--------------------|
| 1 | — | — |
| 2 | — | — |
| 3 | — | — |
| 4 | — | — |

## Pool

The pool is @makefunai's posts from the floor post on: https://x.com/makefunai/status/2127815299768492175

## Score

2 points for each repost, 2 for each quote, 1 for each like across the posts; the top 50 share $100. Deadline: 5 December 2026, 15:00 WIB.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to the output directory and exits 0. Nothing it writes is scored; the house reads `POSTS.json` from this repository and the posts themselves from X.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## License

MIT — see `LICENSE`.
