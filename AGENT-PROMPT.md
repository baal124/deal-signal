# Prompt to paste into the local coding agent (Claude Code / Codex / Superbot)

Copy everything between the lines into a **new session**, started after
`node cli/makefun.mjs init` has printed the `makefun anchor …` line in this
repository, and after you read the kit's starter.

---

Read the competition kit first: its `README`, its starter `main.ts`, its
`vendor/makefun-frontend.ts`, and `GET /api/competitions/black-friday-deal-finder-01/requirements`.
Do not guess the contract of `out/` — the kit states it, and the kit's starter
`main.ts` is the one to adapt.

Then build the entry for make.fun's "Build the best real Black Friday deal finder"
bounty. The entry is a static deal board at `app/`, judged by an AI judge that
compares two sites at a time by their **screenshots** and an outline of their source.

There is a working design in this repository: `app/index.html`, `app/styles.css`,
`app/app.js`, `app/deals.js`. Keep its design language (dark board, lime accent,
tabular prices, the Record low / Real deal / Fair / Weak signal) and rewrite the
files yourself as you improve them.

## 1. Gather real deals (the part that decides the ranking)

The existing `app/deals.js` is sample data: every object has `"sample": true`.
Replace all of it with deals you found and checked yourself, 20 to 30 of them:

- Find candidates on `slickdeals.net/deals/black-friday`, `bestblackfriday.com`,
  `bfads.net`, and the stores' own Black Friday pages.
- Open the **store's own product page** for each one and read the price there.
  Never invent a price, a usual price, a link or a check time. If you cannot open
  the page, the deal does not go on the board.
- Record for each: `product`, `brand`, `category`, `store`, `url`, `sale`,
  `usual` (list price or the price the page itself crosses out), `low90` (the
  lowest price you have seen for that product — keep a second file with the
  evidence: the URL you opened, the price you saw and the time),
  `checkedAt` in ISO-8601 UTC.
- Aim for 8+ stores and 8+ categories. A board of one store reads as an ad.
- If a deal turns out to be no better than the usual price, keep it in — the
  Weak signal is part of the honesty of the board — but no more than 2 or 3.

## 2. Site rules

- Plain static files under `app/`: `index.html`, `styles.css`, `app.js`, `deals.js`.
  No build step, no framework, no network request at runtime, no CDN font or image.
- Works from `file://` in desktop Chrome and at a 390px phone width.
- Search and the filters (signal, category, store, minimum discount, checked in
  the last 24h) and the sort must all actually filter the data. Nothing empty,
  nothing placeholder, no dead control.
- Every card shows: product, store, link to the store, sale price, usual price,
  % off, 90-day low, when the price was checked, and the signal with one line
  saying why it is or is not a deal.
- Keep the copy original: write your own text. Never copy another site's brand,
  text or images.

## 3. Screenshots

Take 3 or 4 real renders of the site you just wrote, into `screenshots/`:

1. `desktop-grid.png` — 1440px wide, initial view
2. `desktop-filtered.png` — 1440px, a filter active (e.g. Record low + Audio)
3. `phone.png` — 390×844
4. `detail.png` — the deal detail sheet open

Use the browser (Playwright MCP or Chrome DevTools) against the local files. No
mockups, no edited screenshots.

## 4. Before you submit

- Adapt `main.ts` to the kit's starter contract, confirm it exits 0 in under 10 s
  with no network, twice, writing identical output.
- Copy `vendor/makefun-frontend.ts` from the kit unchanged.
- Fill `README.md`: `{owner}`, `{repo}`, `{description}`, `{run}`, `{referral_code}`;
  keep the three live make.fun badges and the link to the bounty page.
- Set the repository About (homepage on make.fun, topic `makefun`, description
  naming make.fun), make the repo public, commit, then
  `node cli/makefun.mjs bundle`, `check`, and `submit`.
- Grep the repository for `"sample": true` and for any API key before you push.
  Neither may be there.
