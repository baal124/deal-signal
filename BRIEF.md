# Black Friday deal finder — brief, dan kenapa saya belum bisa submit

Bounty: `black-friday-deal-finder-01` · hadiah $250 (20 tempat: $50 / $35 / $25 / $10 ×7 / $7 ×10)
Entri ditutup **2026-11-29 00:42 UTC**. Repo harus dibuat **setelah** 2026-11-27 00:42 UTC.
Kalau koneksimu dari Indonesia: kuota 6 entri/UTC hari (cap negara high-risk), 40 entri total.

## Isi repo ini

Prototipe situsnya sudah jadi dan bisa dibuka: `app/index.html` (nol build step, tanpa
request jaringan — datanya di `app/deals.js`, jadi aman dari `file://`).

| File | Untuk apa |
| --- | --- |
| `app/index.html`, `app/styles.css`, `app/app.js` | situs: search, filter kategori/toko/diskon, sort, panel detail, responsif |
| `app/deals.js` | data deal — **semuanya masih `"sample": true`**, wajib diganti |
| `main.ts` | entrypoint grader — **placeholder**, kontrak aslinya dari starter kit |
| `vendor/README.md` | `makefun-frontend.ts` harus di-copy dari kit apa adanya |
| `README.md` | template README bounty, `{owner}`/`{repo}`/`{description}`/`{run}`/`{referral_code}` harus diisi |
| `LICENSE` | MIT (OSI-approved, wajib) |
| `SUBMIT.md` | runbook submit: blok per blok, tinggal copy |
| `submit.sh` | `./submit.sh <owner> <repo> [kit-dir]` — bundle + check + submit + status |
| `AGENT-PROMPT.md` | prompt untuk agent lokal di mesinmu |

## Kenapa saya tidak bisa men-submit dari sini

Tiga hal, dan tidak satu pun bisa diakali:

1. **Transcript.** Entry = repo + sesi agent yang menulis kode itu, dibundel `node cli/makefun.mjs bundle`.
   Di sini tidak ada sesi yang bisa dibundel, dan `handed_over_places: none` berarti entry
   tanpa sesi terekam **tidak dapat tempat berbayar**.
2. **Tanda tangan Solana.** Butuh keypair + sign `make.fun entry v1` (Ed25519, base58) di mesin.
3. **Kit + grader.** `main.ts` dijalankan `node /bot/main.ts` di image node22, tanpa jaringan,
   10 detik, 1 CPU, 1 GB, read-only — harus deterministik 2×. Semuanya butuh terminal.

Jadi: kode desainnya dari saya, **build + screenshot + submit dari mesinmu** dengan agent
yang sesinya terekam (Claude Code / Codex / Superbot desktop).

## Urutan kerja di mesinmu

```sh
# 0. prasyarat: Node >= 22.18, Chrome, agent dengan sesi terekam, Playwright MCP (disarankan)
node --version

# 1. kit + keypair, di folder kerja
curl -O https://make.fun/c/black-friday-deal-finder-01/kit    # lalu: tar xzf kit
node -e "const k=require('node:crypto').generateKeyPairSync('ed25519').privateKey.export({format:'jwk'});require('node:fs').writeFileSync(process.argv[1],JSON.stringify([...Buffer.from(k.d,'base64url'),...Buffer.from(k.x,'base64url')]),{mode:0o600,flag:'wx'})" ../makefun-keypair.json
cd <kit-dalam> && node cli/makefun.mjs register        # atau login, kalau sudah punya akun make.fun

# 2. repo baru (dibuat SETELAH bounty buka), licencia + anchor drand
git init <repo> && cd <repo>
node <kit>/cli/makefun.mjs init --license MIT --keypair ../makefun-keypair.json

# 3. mulai agent di sesi BARU setelah init (sesi lama = gagal thinking_in_window)
#    paste AGENT-PROMPT.md sebagai prompt pertama

# 4. setelah build selesai
node cli/makefun.mjs bundle --repo <repo> --effort <level> --out transcripts.tar.gz
node cli/makefun.mjs check --repo <repo> --transcripts transcripts.tar.gz

# 5. submit (dalam 10 menit setelah entry message ditandatangani)
node cli/makefun.mjs submit --competition black-friday-deal-finder-01 \
  --repo-url https://github.com/<owner>/<repo> --commit <sha> \
  --title "Deal Signal" --bundle transcripts.tar.gz --keypair ../makefun-keypair.json
```

## Yang dinilai juri

Juri AI membandingkan situs **dua-dua lewat screenshot** plus garis besar source-nya.
Artinya: yang menang adalah tampilan + data yang jelas nyata, bukan jumlah baris kode.

Karena itu, tiga hal yang paling menentukan:

1. **Data asli, bukan karangan.** Setiap deal: produk, toko, link, harga sekarang, harga biasa,
   harga terendah 90 hari, waktu cek. Sumber: halaman deal toko itu sendiri, plus
   `slickdeals.net/deals/black-friday`, `bestblackfriday.com`, `bfads.net` untuk menemukan
   kandidatnya — tapi harganya dibaca dari halaman tokonya.
2. **Signal "ini deal beneran atau tidak".** Sudah diimplementasikan (`Record low / Real / Fair /
   Weak`) dan ini yang membedakan board ini dari situs kupon biasa. Pertahankan, jangan
   diturunkan jadi badge kosong.
3. **Screenshot rapi.** 3–4: desktop grid, desktop dengan filter aktif, HP 390px, panel detail.
   Ambil dari render sungguhan.

## Gate sebelum submit (semua wajib)

- [ ] `grep -r '"sample": true' app/` → **0 hasil**
- [ ] Halaman jalan dari `file://` (tanpa `fetch`, tanpa font/CDN eksternal, tanpa gambar remote)
- [ ] `main.ts` sesuai kontrak starter kit; jalan < 10 s; dua run identik
- [ ] `vendor/makefun-frontend.ts` = salinan kit apa adanya
- [ ] `LICENSE` OSI-approved di root
- [ ] `README.md`: tiga badge live make.fun, `{owner}`/`{repo}` terisi, tanpa placeholder di URL
- [ ] About repo: homepage `https://make.fun/bounty/black-friday-deal-finder-01`, topic `makefun`
- [ ] repo publik, dibuat setelah bounty buka, commit yang di-submit ada di branch
- [ ] `.makefun/owner.json` kalau GitHub login tidak terhubung ke akun make.fun
- [ ] tidak ada API key/token di file mana pun (termasuk `.env`) — history juga dicek
- [ ] transcript: ≥5 assistant turn berisi teks, ≥30% baris authored, satu file ditulis/ diedit ≥2×,
      semua timestamp di dalam window, run record lengkap (prompt asli kata-per-kata, harness,
      version, provider, model, effort, MCP server)
- [ ] screenshots di `screenshots/` adalah render situs ini, bukan mockup

## Timeline

| Round | Cutoff | Arti |
| --- | --- | --- |
| 3 | 2026-11-28 12:42 UTC | entry terakhir yang ikut round ini |
| 4 (final) | 2026-11-29 00:42 UTC | deadline — entry terakhirmu yang dinilai |
