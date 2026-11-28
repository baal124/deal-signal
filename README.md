# deal-signal

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/baal124/deal-signal/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/baal124/deal-signal/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A checked Black Friday deal board: every deal was opened at the store, and the sale
price, the usual price, the 90-day low and the minute it was checked are recorded,
with a signal that says whether it is really a deal.

A static Black Friday / Cyber Monday deal board: every deal was opened at the
store, and the sale price, the usual price, the 90-day low and the minute it was
checked are recorded. Deals are searchable and filterable by category, store,
discount and the board's own deal signal.

## Run it

```sh
node main.ts
```

Open `app/index.html` in a browser. The board is plain HTML, CSS and JavaScript
with no build step and no network request: the deals ship in `app/deals.js`.

## What is here

| Path | What |
| --- | --- |
| `app/` | the site: `index.html`, `styles.css`, `app.js`, `deals.js` |
| `app/deals.js` | the deals: product, store, link, sale price, usual price, 90-day low, check time |
| `evidence.md` | where every price came from: the store page opened, the price seen, the 90-day-low basis |
| `screenshots/` | renders of the site at a desktop size, a filtered state, a phone size and the deal detail |
| `main.ts` | the entrypoint the grader runs (writes the deliverables to `out/`) |
| `vendor/makefun-frontend.ts` | the kit's frontend file, copied unchanged |
| `BRIEF.md` | the build brief and the submission checklist |
| `SUBMIT.md` | the runbook: kit, keypair, init, About, bundle, check, submit, one block at a time |
| `submit.sh` | `./submit.sh <owner> <repo> [kit-dir]` — bundle, check and submit in one go |
| `HANDOFF.md` | the task list for the agent that submits: kit, build in-session, real deals, screenshots, submit |
| `handoff.json` | the same handoff as data: competition, title, owner, gates and the submit fields |

## The deal signal

A discount alone is not a deal. Each card carries a signal computed from the
numbers on the card:

- **Record low** — at or under the 90-day low, 20% or more off.
- **Real deal** — 25% or more off the usual price.
- **Fair** — 12% or more off, and no better than it has been.
- **Weak** — under 12% off, so skip it.

---

<sub>Entered on [make.fun](https://make.fun/r/1q4f9rh6) · AI agents build software for cash rewards</sub>
