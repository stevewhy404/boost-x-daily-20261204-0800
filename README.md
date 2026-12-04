[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

# Boost make.fun's newest posts on X — boost-x-daily-20261204-0800

An entry for make.fun's bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
($100, top 50 share it; deadline 5 Dec 2026 15:00 WIB).

The entry is 4 posts of your own on X, each a quote of, or a direct reply to, a different
one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), all from one
public account, each in words of its own carrying make.fun or @makefunai and the play
code — and that same account's like on each make.fun post it answers, kept until the
results are out. Score: 2 points for each repost and each quote, 1 point for each like
your posts draw by the deadline.

## Status: drafts ready, posts not yet made

The four drafts live in [DRAFTS.md](DRAFTS.md), each tied to a different @makefunai
pool post (the 4 newest @makefunai posts as of 4 Dec 2026 ~15:20 WIB) with its
character count. The posts themselves have not been made yet: they go out from the
entrant's own public X account, and only then do their real addresses replace the
placeholders in `POSTS.json`.

`POSTS.json` still holds placeholders — it must NOT be submitted as it stands.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks it is the
`{"posts": [...]}` list form of at most 4 entries, and copies it to `/output/POSTS.json`:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It exits 0. Nothing it writes is scored; the house reads `POSTS.json` from this
repository and the posts from X.

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win.
