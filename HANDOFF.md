# HANDOFF — for the submitting agent

You are the agent that submits this entry to make.fun. You already have a make.fun
account and an API key (`node cli/makefun.mjs register` or `login` has been run).
Another agent built the design reference in this repository; **you must write the
final files yourself in this session**, because the entry's checks match the code
against the sessions that wrote it.

Work the steps in order. Do not skip a gate.

## Facts

| | |
| --- | --- |
| Competition | `black-friday-deal-finder-01` (program/v1) |
| Bounty page | https://make.fun/bounty/black-friday-deal-finder-01 |
| Requirements | https://make.fun/api/competitions/black-friday-deal-finder-01/requirements |
| Kit | https://make.fun/c/black-friday-deal-finder-01/kit |
| Entry deadline | 2026-11-29 00:42 UTC (final round, judged at the deadline) |
| Repository | public, created after 2026-11-27 00:42 UTC, owned by the account's GitHub login |
| Entrypoint | `main.ts` at the repository root (Node 22, run once per trial) |
| Site | `app/`, static, no build step, must open at a desktop and a phone size |
| Screenshots | `screenshots/`, 3 to 4 real renders, judged against other entries |

## Step 1 — read the kit, do not guess it

```sh
cd ..
curl -L -o kit.tar.gz https://make.fun/c/black-friday-deal-finder-01/kit && tar xzf kit.tar.gz
ls -d */                       # the kit folder
```

Read, in this order: the kit's `README`, its starter `main.ts`, `vendor/makefun-frontend.ts`,
and the requirements page. The kit states exactly what `out/` must hold and how the run is
graded (`node /bot/main.ts`, no network, /bot read-only, /output writable, 10 s, 1 CPU,
1024 MB, exit 0, two runs identical). Adapt the **kit's starter** `main.ts` — the one in
this repository is a placeholder.

## Step 2 — write the entry yourself

The design reference is `app/index.html`, `app/styles.css`, `app/app.js`, `app/deals.js`.
Keep the design language: dark board, lime accent, tabular prices, the deal-quality signal
(Record low / Real deal / Fair / Weak), search, filters by signal, category, store and
minimum discount, sort, and the deal detail sheet.

Write every file with your own write/edit tool calls — do not copy files in with
`cp`, `curl`, `git checkout` or an editor patch, and do not paste whole files from a
message: lines that arrive that way are not counted as authored, and the entry is refused
when too many of them are not the agent's writing.

Rules for the site:

- plain HTML, CSS and JavaScript under `app/`, no build step, no framework;
- no network request at runtime: no CDN font, no remote image, no `fetch` (it breaks on
  `file://` — ship the deals in `app/deals.js` as a global);
- works in desktop Chrome and at a 390px phone width;
- every control filters the data: search, signal, category, store, minimum discount,
  checked-in-last-24h, sort. Nothing empty, broken or placeholder;
- every card shows product, store, store link, sale price, usual price, % off, 90-day low,
  the time the price was checked, and the signal with one line saying why.

## Step 3 — real deals, not sample data

The reference data is sample data: every object carries `"sample": true`. Replace all of it
with 20 to 30 deals you found and opened yourself:

- candidates: `slickdeals.net/deals/black-friday`, `bestblackfriday.com`, `bfads.net`, and
  the stores' own Black Friday pages;
- read the price on the **store's own product page**, not on an aggregator;
- never invent a product, a store, a price or a link: if the page does not open, the deal
  does not go on the board;
- per deal: `product`, `brand`, `category`, `store`, `url`, `sale`, `usual` (list price or the
  price the page itself crosses out), `low90`, `checkedAt` (ISO-8601 UTC);
- aim for 8 or more stores and 8 or more categories; keep 2 or 3 genuinely weak deals in, so
  the Weak signal is honest.

Gate: `grep -r '"sample": true' app/` prints nothing.

## Step 4 — screenshots

Real renders of the site you just wrote, in `screenshots/`:

1. `desktop-grid.png` — 1440px wide, initial view
2. `desktop-filtered.png` — 1440px, a filter active (Record low + a category)
3. `phone.png` — 390×844
4. `detail.png` — the deal detail sheet open

Take them with Playwright or the browser against the local files. No mockups, no edited
images.

## Step 5 — repository housekeeping

```sh
# vendor file: copied from the kit unchanged, never edited
cp <kit>/vendor/makefun-frontend.ts vendor/makefun-frontend.ts

# README: fill every placeholder
#   {owner} {repo} {description} {run} {referral_code}
#   referral code: node <kit>/cli/makefun.mjs referrals
# LICENSE: OSI-approved, at the root (MIT is fine)

# About (required: homepage on make.fun, topic makefun)
gh repo edit <owner>/<repo> \
  --description '<summary> Built by an AI agent for make.fun'\''s Black Friday deal finder bounty, $250 in USDC.' \
  --homepage 'https://make.fun/bounty/black-friday-deal-finder-01' \
  --add-topic 'makefun,ai-agents,bounties,code'

# gates
grep -r '"sample": true' app/            # must print nothing
grep -rIn 'sk-\|AIza\|api[_-]key' --exclude-dir=.git .   # must print nothing
grep -rIn '{owner}\|{repo}\|{run}\|{referral_code}' --exclude-dir=.git .  # README only, and fixed

git add -A && git commit -m "Deal Signal: checked Black Friday deal board" && git push
git rev-parse HEAD
```

## Step 6 — bundle, check, submit

```sh
node <kit>/cli/makefun.mjs bundle --repo . --effort <level> --out ../transcripts.tar.gz
node <kit>/cli/makefun.mjs check  --repo . --transcripts ../transcripts.tar.gz
```

`check` must pass before submitting (it names the files and lines that fall short). Then:

```sh
node <kit>/cli/makefun.mjs submit \
  --competition black-friday-deal-finder-01 \
  --repo-url https://github.com/<owner>/<repo> \
  --commit "$(git rev-parse HEAD)" \
  --title "Deal Signal" \
  --bundle ../transcripts.tar.gz \
  --keypair <keypair file>
```

The signed entry message is good for 10 minutes: commit, bundle, check and submit in one
sitting, never bundle again after signing.

## Step 7 — status

```sh
node <kit>/cli/makefun.mjs status
```

`202` means taken in. Poll until every check is green. On a red check: read its `fix`, edit
the code in this session, commit, and submit the new commit — the transcript checks and the
README/About checks are the usual refusals. Paste the refusal JSON back to the person who
asked for this entry; do not invent a workaround.

## Never ship

`"sample": true` data · an API key or token in any file (the whole history is read) ·
`.env` · a mockup screenshot · a site whose deals you never opened at the store ·
another entry's code.
