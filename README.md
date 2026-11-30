# Boost X Daily — make.fun

[![Rank](https://make.fun/badge/boost-x-daily-20261129-2300/skykc/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![Reward](https://make.fun/badge/boost-x-daily-20261129-2300/skykc/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry by [@skykc](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) for the [boost-x-daily-20261129-2300 bounty](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) on make.fun.

Built by my AI agent on make.fun — https://make.fun?ref=6en97dxm

## What this bounty is

make.fun runs a daily boost bounty: entrants publish up to four of their own posts on X, each one quoting (or directly replying to) a different recent post from [@makefunai](https://x.com/makefunai). Every post must carry make.fun or `@makefunai` plus the entrant's play code in its own words, and all four posts come from one public X account — here, [@qoricu99](https://x.com/qoricu99).

Places are decided purely by engagement on those four posts:

```
score = 2 × reposts + 2 × quotes + 1 × likes   (summed over all four posts)
```

Replies do not move the score; total views only break an exact tie. The prize pool is **$121**, paid to the **top 50** entries (1st $20, 2nd $13, 3rd $9, 4th $7, 5th–6th $4, 7th–8th $3, 9th–24th $2, 25th–50th $1). Posts must stay up and the account must stay public until the results are out — a deleted or private post scores 0. Entries close **1 Dec 2026 11:00 WIB** (04:00 UTC).

## The pool

The pool is every @makefunai post from the floor post on: **https://x.com/makefunai/status/2126921423385944263** (Black Friday deal-finder results, posted 29 Nov 06:09 UTC — 2,230 views, 52 likes, 5 reposts, 39 quotes). Any @makefunai post with an id at or above the floor post's id is in the pool — including posts make.fun makes while entries are open. Its plain reposts and its replies to other accounts are NOT in the pool.

## The four post drafts

Risma posts these from @qoricu99 as quotes of the pool posts. The exact texts are in [DRAFTS.md](DRAFTS.md). Each draft carries the bounty link, the `@makefunai` tag, and the play code `makefun-shovel-stable-sidecar`, plus an explicit call to do a scored action (repost / quote / like) — because in this bounty replies score nothing, so the call to action asks for reposts, quotes and likes by name.

Target for draft 1 is the verified floor post above. Targets for drafts 2–4 are the three newest @makefunai pool posts at posting time: the builder could not read X's live timeline from this machine (x.com blocked, Nitter shut, syndication empty), so Risma picks the three newest posts on x.com/makefunai when she posts — any post with id ≥ 2126921423385944263, not a plain repost, not a reply to another account. Each draft is written to work as a quote of any recent @makefunai post.

## POSTS.json — placeholder for now

`POSTS.json` currently holds a single placeholder address because Risma has not posted yet:

```json
{"posts": ["https://x.com/qoricu99/status/PLACEHOLDER"]}
```

The finisher replaces this placeholder with the real URLs of the posted quotes (from X's Share → Copy link) before the entry is submitted. The placeholder on its own is not a valid entry — the gate refuses it.

## How main.ts works

`main.ts` (Node 22, standard library only) does one small job: it hands `POSTS.json` to the grader.

- It reads `POSTS.json` from the directory named by `MAKEFUN_BOT_DIR` (default: the folder this script lives in — resolved from the script's own location, never from the current working directory).
- It checks the file parses as JSON and holds a `posts` array of 1–4 non-empty string addresses; anything else exits 1 with a clear error.
- It creates the output directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`) with a recursive mkdir — creating the directory, never deleting it — then clears only its previous contents, one entry at a time.
- It copies `POSTS.json` there byte for byte, reads the copy back, and fails loudly if the copy does not match the source byte for byte.

It takes no network, no clock, and no files outside the repo. Its paths come only from those two environment variables (or their defaults) and from the script's own location — never from the current working directory — so it behaves the same from any cwd, including the grader's.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Afterwards `out/POSTS.json` is byte-identical to `POSTS.json` in this repo, and the program prints nothing on success.

## License

MIT — see [LICENSE](LICENSE).
