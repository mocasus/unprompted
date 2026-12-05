<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/logo-inverse.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/logo.png" alt="unprompted" width="720" />
  </picture>
</p>

<div align="center">

# Protokol Arah untuk AI Coding Agent

**67 pemeriksaan. 6 kontrak. 7 archetype. Satu gerbang bukti.**

<code>npx github:mocasus/unprompted</code>

[Live Studio](https://mocasus.github.io/unprompted/) · [Protokol](#protokol) · [Sebelum & Sesudah](#sebelum-dan-sesudah) · [Archetype](#tujuh-archetype-bawaan) · [CLI & MCP](#cli-ci-dan-mcp) · [Instalasi](#instalasi) · [Panduan](GUIDE.md) · [English](README.md)

[![Stars](https://img.shields.io/github/stars/mocasus/unprompted?style=flat-square&color=1C1917&label=stars)](https://github.com/mocasus/unprompted/stargazers)
[![Live Studio](https://img.shields.io/badge/studio-live_playground-C2410C?style=flat-square)](https://mocasus.github.io/unprompted/)
[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=1C1917&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-14533D?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-1C1917?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-1D4ED8?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-57534E?style=flat-square)](LICENSE)

</div>

---

## Kenapa ini ada

AI coding agent bisa menghasilkan kode yang berjalan tanpa punya sudut pandang visual. Hasilnya selalu terasa familiar: gradasi indigo-ke-pink, bola blur melayang, badge kilau empat sudut, tiga kartu rounded identik, formulir kontras rendah, tabel mobile terpotong, dan komentar yang menarasikan setiap baris.

Prompt gaya tidak menyelesaikan itu. Prompt hanya menukar satu default dengan default lain. `/unprompted` memaksa agent melakukan bagian yang lebih sulit:

1. **Menyatakan arah.**
2. **Membangun berdasarkan enam kontrak eksplisit.**
3. **Membuktikan hasil dengan pemeriksaan deterministik dan bukti.**
4. **Melaporkan apa yang lulus, gagal, dan belum pernah diverifikasi.**

Itulah Direction Protocol v4. Satu alat yang sekaligus menjadi filter, sistem desain, dan gerbang bukti.

---

## Protokol

| Kontrak | Pemeriksaan | Yang dijaga |
| :--- | ---: | :--- |
| **D — Direction** | 12 | Satu palet, sistem tipografi, bahasa permukaan, citra, sistem ikon, bahasa motion, dan satu ide yang bisa dimiliki. |
| **S — Structure** | 12 | Hierarki fokus, hero yang punya tugas, pengelompokan lewat ruang dan hairline, ritme, alignment, prioritas responsif, state lengkap. |
| **W — Words** | 10 | Klaim konkret, bukti jujur, CTA spesifik, irama manusiawi, error dan empty state yang berguna, copy aman untuk lokalisasi. |
| **A — Access** | 12 | Kontras, urutan keyboard, `:focus-visible`, landmark, accessible name, form, state non-warna, target sentuh, reduced motion, alternatif media. |
| **M — Motion & Media** | 10 | Transisi eksplisit, tanpa kartu memantul, tanpa glow dekoratif, aset stabil, font terkendali, budget performa, kontrol media. |
| **E — Evidence** | 11 | Audit run, screenshot 320/768/1440/1920, bukti kontras, bukti keyboard, bukti overflow, bukti state, console bersih, bukti CLS, integritas tautan, laporan lengkap, re-audit. |

**Total 67 pemeriksaan:** `D 12 · S 12 · W 10 · A 12 · M 10 · E 11`.

Protokol ini tidak meminta agent “membuatnya cantik.” Protokol meminta keputusan yang bisa diperiksa.

---

## Cara kerjanya

### 1. Arah lebih dulu

Patuhi `DESIGN.md` atau design system yang sudah ada. Pada permukaan greenfield, pilih satu archetype: `atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`, atau `glass`.

Kalau arah belum ada, agent memberi label `DRAFT (NO DESIGN.MD)` dan tidak menyajikan hasilnya sebagai siap rilis.

### 2. Bangun berdasarkan kontrak

Skill inti dan tujuh subskill fokus mencakup direction, UI, copy, aksesibilitas, reflow mobile, kebersihan source, dan bot Telegram. Semua subskill merujuk ke rule ID v4 yang sama, bukan membuat aturan lokal sendiri.

### 3. Buktikan hasilnya

```bash
# Pemeriksaan deterministik: 25 otomatis + 42 bukti
npx github:mocasus/unprompted audit ./src --strict

# Auto-fix hanya yang aman
npx github:mocasus/unprompted fix ./src --dry-run

# Gagalkan CI kalau gate tidak lulus
npx github:mocasus/unprompted audit ./src --gate
```

### 4. Tutup dengan laporan jujur

```text
UNPROMPTED DIRECTION REPORT
- Direction : DESIGN.md | archetype:ledger | DRAFT
- Contracts : D 12/12 · S 12/12 · W 10/10 · A 12/12 · M 10/10 · E 11/11
- Status    : PASS 52 · N/A 15 · WAIVED 0 · FAIL 0 · UNVERIFIED 0
- Automated : 25/25 run · 25 PASS · 0 FAIL
- Evidence  : 42/42 verified · 42 PASS · 0 FAIL
- N/A       : E-11 (no fix followed a first audit)
- Waivers   : none
- Verdict   : PASS
```

Baris terpenting adalah **Status**. Pemeriksaan otomatis bisa lulus sementara bukti masih kosong. Kalau bukti belum diverifikasi, verdict-nya `INCOMPLETE`, bukan `PASS`.

---

## Yang berubah di v4

- **Katalog `U-xx` sudah pensiun.** v4 memakai 67 pemeriksaan yang dikelompokkan berdasarkan pertanyaan yang dijawab, bukan kategori slop.
- **Bukti adalah kontrak kelas satu.** Pemeriksaan dibagi menjadi 25 otomatis dan 42 bukti.
- **Status eksplisit:** `PASS`, `N/A`, `WAIVED`, `FAIL`, `UNVERIFIED`.
- **Verdict jujur:** `PASS`, `PASS WITH WAIVERS`, `FAIL`, `INCOMPLETE`.
- **Waiver punya bentuk:** rule, scope, alasan, dan masa berlaku. Strict mode gagal jika ada waiver.
- **Archetype ketujuh adalah `glass`,** dengan budget blur terdokumentasi dan fallback non-blur.
- **Nama laporan adalah `UNPROMPTED DIRECTION REPORT`.** Nama lama `UNPROMPTED DELIVERY GATE` pensiun; CLI menyimpan alias parser untuk kompatibilitas.

Baca [spesifikasi v4](docs/V4.md) dan [changelog](CHANGELOG.md) lengkapnya.

---

## Sebelum dan sesudah

Setiap pasangan menjalankan prompt yang sama dua kali: sekali tanpa arah, sekali dengan `/unprompted`. Jelajahi semua state di [Live Studio](https://mocasus.github.io/unprompted/).

### UI

Dengan `unprompted-ui` + `unprompted-direction`.

| Sebelum: tanpa arah | Sesudah: arah v4 + bukti |
| :--- | :--- |
| <a href="assets/compare/ui/without.webp"><img src="assets/compare/ui/without.webp" alt="Sebelum: hero AI tanpa panduan dengan teks gradasi ungu-pink, bola glow, benchmark karangan, dan tiga kartu statistik identik" width="100%"></a> | <a href="assets/compare/ui/with-all.webp"><img src="assets/compare/ui/with-all.webp" alt="Sesudah: lukisan pegunungan senja, tipografi display optis, command bar kaca yang tenang, dan subjudul jujur" width="100%"></a> |
| Sup gelap, gradasi neon, bola glow melayang, klaim terminal karangan, dan tiga kartu statistik identik. | Arah yang dinyatakan, satu hierarki fokus, copy jujur, dan permukaan kaca terkendali dengan batas kontras nyata. |

Filter dan arah saling membutuhkan:

| Parsial: filter saja | Parsial: arah saja |
| :--- | :--- |
| <a href="assets/compare/ui/filter-only.webp"><img src="assets/compare/ui/filter-only.webp" alt="Filter tanpa DESIGN.md: baseline gelap netral bersih bertanda DRAFT NO DESIGN.MD dengan copy jujur" width="100%"></a> | <a href="assets/compare/ui/direction-only.webp"><img src="assets/compare/ui/direction-only.webp" alt="DESIGN.md tanpa filter: arah senja tetap membocorkan superlative dan ROI karangan" width="100%"></a> |
| Klise hilang, tetapi permukaannya masih berupa draft netral (`DRAFT — NO DESIGN.MD`). | Arah visual sudah ada, tetapi agent masih menulis slogan *Supercharge* dan `10,000% ROI` karangan. |

### Copywriting

Dengan `unprompted-copywriting`. Kontrak v4 memisahkan mekanisme dari bukti: `W-01` hype, `W-02` metrik karangan, `W-03` CTA kabur, `W-04` irama LLM.

<a href="assets/compare/copywriting/before-after.webp"><img src="assets/compare/copywriting/before-after.webp" alt="Sebelum: copy hype AI dengan emoji roket dan CTA kabur; sesudah: release note konkret dengan mekanisme dan hasil terukur" width="100%"></a>

### Aksesibilitas

Dengan `unprompted-a11y`. Solver kontras dan aturan keyboard mencakup `A-01` kontras, `A-03` fokus, `A-05` semantik tautan, `A-06` label form, dan `A-08` target sentuh.

<a href="assets/compare/a11y/before-after.webp"><img src="assets/compare/a11y/before-after.webp" alt="Sebelum: form sign-in kontras rendah dengan placeholder saja dan tanpa focus ring; sesudah: form berlabel dengan fokus terlihat dan kontras aksesibel" width="100%"></a>

### Layout mobile dan disiplin data-viz

Dengan `unprompted-mobile` + `S-08`. Data tetap terbaca tanpa noise grafik dekoratif.

<a href="assets/compare/mobile/before-after.webp"><img src="assets/compare/mobile/before-after.webp" alt="Sebelum: heading desktop terpotong, pil KPI warna-warni sempit, dan tabel meluber; sesudah: header spend fluid, batang monokrom, ledger bertumpuk, dan tombol ekspor selebar penuh" width="100%"></a>

### Kode sumber

Dengan `unprompted-code`. Komentar menjelaskan kenapa, bukan apa.

<a href="assets/compare/code/before-after.webp"><img src="assets/compare/code/before-after.webp" alt="Sebelum: komentar banner ASCII, console log emoji, dan narasi baris demi baris; sesudah: kode fokus dengan komentar hanya untuk invariant yang tidak jelas" width="100%"></a>

---

## Tujuh archetype bawaan

Scaffold arah desain, bukan sekadar meminta suasana:

```bash
npx github:mocasus/unprompted init-design --archetype atelier --with-tokens
npx github:mocasus/unprompted init-design --archetype ledger --format tailwind
npx github:mocasus/unprompted init-design --archetype press --format shadcn
```

| Archetype | Palet & polaritas | Tipografi & motif | Cocok untuk |
| :--- | :--- | :--- | :--- |
| **`atelier`** | Warm Alabaster `#F6F3EC` · Espresso `#1C1917` · Terracotta `#A83E1F` | Serif editorial + sans humanis · fotografi taktil dan baris provenance | E-commerce, D2C, studio, hospitality |
| **`ledger`** | Mineral Paper `#F5F7F6` · Pine Ink `#0F1915` · Forest `#14533D` | Grotesque rapat + mono tabular · header KPI dan tabel settlement ber-hairline | Fintech, B2B SaaS, billing, analitik operasional |
| **`press`** | Newsprint Cream `#FAF7F2` · Charcoal `#161615` · Crimson `#9F1239` | Serif display kontras tinggi + prosa 62ch · aturan masthead dan rail sitasi | Blog teknis, lab riset, dokumentasi, media |
| **`instrument`** | Matte Carbon `#101012` · Titanium `#F4F4F5` · Amber `#F59E0B` | Sans geometris + monospace · panel terbelah dan bar telemetri monokrom | DevTools, CLI, observability, UI hardware |
| **`nordic`** | Limestone `#F4F5F7` · Slate `#11141A` · Cobalt `#1D4ED8` | Sans bersih + negative space lega · satu workspace fokus | Produktivitas, penjadwalan, kesehatan, tools tim |
| **`brutalist`** | Stark Chalk `#F2F2EF` · Pure Ink `#111111` · Orange `#C2410C` | Grotesque berat + grid 1px terbuka · radius nol, shadow nol | Design engineering, arsitektur, peluncuran |
| **`glass`** | Smoked Glass `#0B0F17` · Frosted Surface `#131926` · Sky `#7DD3FC` | Display Outfit + Inter sans · panel transulen, rim specular 1px, maksimal 2 lapis blur | Aplikasi spasial, media kreatif, overlay AI |

Ketujuhnya lulus validator kontras WCAG 2.2 yang sama. Ekspor token Tailwind v4 `@theme` dan shadcn/ui dihasilkan dari sumber yang sama.

---

## Delapan skill

| Skill | Tanggung jawab |
| :--- | :--- |
| `unprompted` | 67 pemeriksaan inti, status, gerbang bukti, mode `during`/`after`, dan waiver |
| `unprompted-direction` | Tujuh archetype, validasi `DESIGN.md`, dan ekstraksi token referensi |
| `unprompted-ui` | Komposisi, permukaan, tipografi, motion, dan Core Web Vitals |
| `unprompted-copywriting` | Headline berbasis mekanisme, CTA spesifik, metrik jujur, irama manusiawi |
| `unprompted-a11y` | Solver kontras, focus ring, urutan keyboard, label form, landmark, alternatif media |
| `unprompted-mobile` | Reflow 320px+, target sentuh 44px, adaptasi tabel ke ledger, tanpa clip horizontal |
| `unprompted-code` | Kebersihan komentar dan AI tell di level source |
| `unprompted-telegram` | Spec `BOT.md`, budget inline keyboard, Rich Messages, Mini App, Stars, 20 cek TG |

### Mode

Mode menentukan **kapan** protokol berjalan, bukan pemeriksaan mana yang dijalankan. `during`, `after`, dan `ask` memakai 67 pemeriksaan dan format laporan yang sama.

| Mode | Dimulai dengan | Diakhiri dengan | Pakai saat |
| :--- | :--- | :--- | :--- |
| **`during`** | Menerapkan kontrak saat antarmuka, copy, atau kode ditulis | Direction Report di setiap turn substantif | Membangun sesuatu yang baru |
| **`after`** | Membaca file yang ada tanpa mengubahnya | Daftar temuan (`[D-xx] file:line`), lalu persetujuan, perbaikan, dan re-audit | Mengaudit atau refactor kode yang bukan tulisanmu |
| **`ask`** | Satu pertanyaan di awal sesi | Mode yang dipilih, untuk sisa sesi | Repo bersama atau tidak ingin menyimpan default |

Pilihan disimpan di `.unpromptedrc.json` saat memasang ke proyek, atau `~/.unprompted/settings.json` saat memasang global. Kalau belum ada nilai, agent bertanya sekali; wizard installer menawarkan `during` sebagai default. `unprompted doctor` menampilkan mode yang ditemukan.

```bash
# Simpan global
npx github:mocasus/unprompted --mode ask

# Pasang ke proyek ini dan simpan mode-nya
npx github:mocasus/unprompted --target . --agents qoder --mode after
```

`after` tidak pernah mengubah file sebelum temuan disetujui. `during` tetap melaporkan semua pemeriksaan; hanya saja dijalankan sebelum kodenya ada.

---

## CLI, CI, dan MCP

Semua verifier berjalan offline di Node.js `>= 20` tanpa dependensi npm. Build yang sama terbit sebagai `unprompted-ai` di npm, jadi `npx unprompted-ai@latest` berjalan di mana pun runner GitHub berjalan.

```bash
# Audit arah, gerbang bukti, dan perbaikan aman
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted audit ./src --gate
npx github:mocasus/unprompted fix ./src --dry-run

# Scaffold, validasi, dan ekstraksi archetype
npx github:mocasus/unprompted init-design --archetype ledger --format shadcn
npx github:mocasus/unprompted validate-design ./DESIGN.md
npx github:mocasus/unprompted extract-design ./reference.html

# Kontras WCAG 2.2 dan solver hex aksesibel
npx github:mocasus/unprompted contrast --fg "#8e96a4" --bg "#f6f3ec"

# Audit bot Telegram dan Mini App (20 aturan TG)
npx github:mocasus/unprompted telegram ./bot --strict
npx github:mocasus/unprompted telegram ./bot --spec BOT.md
npx github:mocasus/unprompted telegram --validate BOT.md
npx github:mocasus/unprompted telegram --init BOT.md
npx github:mocasus/unprompted telegram --init BOT.md --ask

# Git hook, self-update, diagnostik
npx github:mocasus/unprompted init-hook
npx github:mocasus/unprompted --update
npx github:mocasus/unprompted doctor
```

### GitHub Action

```yaml
- uses: mocasus/unprompted@v4.3.3
  with:
    path: ./src
    strict: "true"
```

### MCP server

```json
{
  "mcpServers": {
    "unprompted": {
      "command": "npx",
      "args": ["--yes", "github:mocasus/unprompted", "mcp"]
    }
  }
}
```

Enam tool MCP: `unprompted_audit`, `unprompted_contrast`, `unprompted_validate_design`, `unprompted_init_design`, `unprompted_fix`, dan `unprompted_telegram`.

---

## Instalasi

`unprompted` tersedia lewat direktori skill standar, marketplace plugin native, GitHub Actions, dan registry MCP. Instruksi update dan uninstall lengkap ada di [GUIDE.md](GUIDE.md).

### npm

```bash
npm install -g unprompted-ai
unprompted --version
```

> [!NOTE]
> Paket npm membawa CLI, skill, dan MCP server yang sama seperti runner GitHub.

### Installer interaktif atau `skills.sh`

Mendeteksi agent di 19 environment, menanyakan instalasi per-project atau global, memungkinkan pemilihan kedelapan skill atau subset, dan menyimpan mode sesi:

```bash
npx github:mocasus/unprompted

# Atau lewat direktori skills.sh:
npx skills add mocasus/unprompted
```

### Plugin dan extension native

Tiga pintu, satu pemasangan: perintah marketplace native, flag agent di installer, atau satu file untuk chat web.

#### Perintah marketplace dan extension

| Logo | Platform | Perintah |
| :---: | :--- | :--- |
| <img src="assets/agents/antigravity.svg" alt="" width="20" height="20"> | **Google Antigravity** | `agy plugin install https://github.com/mocasus/unprompted` |
| <img src="assets/agents/gemini.svg" alt="" width="20" height="20"> | **Gemini CLI** | `gemini extensions install https://github.com/mocasus/unprompted` |
| <img src="assets/agents/claude.svg" alt="" width="20" height="20"> | **Claude Code** | `/plugin marketplace add https://github.com/mocasus/unprompted` lalu `/plugin install unprompted@unprompted` |
| <img src="assets/agents/codex.svg" alt="" width="20" height="20"> | **OpenAI Codex** | `codex plugin marketplace add mocasus/unprompted && codex plugin add unprompted@unprompted` |
| <img src="assets/agents/cursor.svg" alt="" width="20" height="20"> | **Cursor** | `agent plugin marketplace add https://github.com/mocasus/unprompted` |
| <img src="assets/agents/cline.svg" alt="" width="20" height="20"> | **Cline CLI** | `cline plugin install https://github.com/mocasus/unprompted.git` |
| <img src="assets/agents/kimi.svg" alt="" width="20" height="20"> | **Kimi / Oh My Pi** | `/plugins install https://github.com/mocasus/unprompted` · `omp plugin marketplace add mocasus/unprompted` |

#### Flag installer

`--agents` memilih integrasi; `--global` atau `--target .` menentukan lokasinya.

**Global (`--global`)** dipasang sekali di home directory, jadi semua proyek di mesin ini melihatnya. Cocok untuk agent yang dipakai di mana-mana, seperti Hermes Agent dan OpenClaw.

| Logo | Agent | Perintah |
| :---: | :--- | :--- |
| <img src="assets/agents/hermes.png" alt="" width="20" height="20"> | **Hermes Agent** | `npx github:mocasus/unprompted --global --agents hermes` |
| <img src="assets/agents/openclaw.svg" alt="" width="20" height="20"> | **OpenClaw** | `npx github:mocasus/unprompted --global --agents openclaw` |

**Proyek ini (`--target .`)** menulis skill dan rule ke repo saat ini saja. Cocok kalau aturannya memang milik codebase itu.

| Logo | Agent | Perintah |
| :---: | :--- | :--- |
| <img src="assets/agents/qoder.svg" alt="" width="20" height="20"> | **Qoder** | `npx github:mocasus/unprompted --target . --agents qoder` |
| <img src="assets/agents/qwen.svg" alt="" width="20" height="20"> | **Qwen** | `npx github:mocasus/unprompted --target . --agents qwen` |
| <img src="assets/agents/copilot.svg" alt="" width="20" height="20"> | **GitHub Copilot** | `npx github:mocasus/unprompted --target . --agents copilot` |
| <img src="assets/agents/windsurf.svg" alt="" width="20" height="20"> | **Windsurf** | `npx github:mocasus/unprompted --target . --agents windsurf` |
| <img src="assets/agents/kiro.svg" alt="" width="20" height="20"> | **Kiro** | `npx github:mocasus/unprompted --target . --agents kiro` |
| <img src="assets/agents/trae.svg" alt="" width="20" height="20"> | **Trae** | `npx github:mocasus/unprompted --target . --agents trae` |

`--agents` menerima id apa pun di kedua scope, tetapi tiap agent hanya membaca path yang ia tentukan sendiri. Hermes Agent tidak punya path lokal proyek, jadi global-only; tabel di atas mengelompokkan integrasi yang biasanya dikonfigurasi per repo.

#### Satu file untuk chat web

```bash
curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md
```

Tempel `unprompted.md` ke chat yang menerima file konteks.

Merek platform milik pemiliknya masing-masing.

---

## Bukti di atas klaim

Audit hijau bukan berarti antarmuka sudah selesai. Laporan memisahkan:

- **Pemeriksaan otomatis** yang bisa dijalankan CLI sekarang.
- **Pemeriksaan bukti** yang membutuhkan screenshot, bukti kontras, bukti keyboard, bukti overflow, output console, atau re-audit.
- **Waiver** yang mencatat pengecualian yang diketahui, bukan melewatinya diam-diam.

> [!IMPORTANT]
> Kalau sebuah aturan belum diverifikasi, laporan menulis `UNVERIFIED`. Kalau bukti belum lengkap, verdict-nya `INCOMPLETE`. Protokol ini lebih memilih jujur daripada mencetak baris hijau yang nyaman.

---

## Prior art dan kredit

Proyek ini berawal dari **anti-slop oleh miqdadbadjuber**. Framing anti-slop, filter awal dan arah `DESIGN.md`, serta sebagian information architecture awal berasal dari karya itu dan milik Miqdad.

Sejak v4 semuanya terpisah. Direction Protocol, enam kontraknya, 67 pemeriksaan, gerbang bukti, tujuh archetype, audit engine, CLI, MCP server, eksportir, dan dokumentasi saat ini dibangun untuk repo ini oleh mocasus.

Keduanya berdiri di atas standar dan alat terbuka: [Agent Skills](https://agentskills.io), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Tailwind CSS](https://tailwindcss.com/), dan [shadcn/ui](https://ui.shadcn.com/). Lisensi dan merek tetap milik pemiliknya.

Referensi:

- [referensi anti-slop](https://github.com/miqdadbadjuber/anti-slop)
- [proyek ini](https://github.com/mocasus/unprompted)

Ada yang belum diatribusikan? Buka issue.

## Star history

[![Star History Chart](https://api.star-history.com/svg?repos=mocasus/unprompted&type=Date)](https://star-history.com/#mocasus/unprompted&Date)

## Kontribusi dan lisensi

- Bug atau celah aturan: buka issue.
- Sebelum mengubah: baca CONTRIBUTING.md, ROADMAP.md, dan CODE_OF_CONDUCT.md.
- Lisensi: MIT.
