<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="/unprompted" width="100%" />
  </picture>
</p>

<div align="center">

# Mesin Pengarah Desain Web & Filter Anti-Slop untuk AI Agent

<code>npx github:mocasus/unprompted</code>

[Live Studio](https://mocasus.github.io/unprompted/) · [Apa itu /unprompted?](#apa-itu-unprompted) · [Sebelum & Sesudah](#sebelum-dan-sesudah) · [Bedah X-Ray](#bedah-x-ray) · [6 Archetype](#enam-archetype-desain-siap-pakai) · [CLI & MCP Gates](#cli-github-action--mcp-gates) · [Instalasi](#instalasi) · [Panduan](GUIDE.md) · [English](README.md)

[![Stars](https://img.shields.io/github/stars/mocasus/unprompted?style=flat-square&color=1C1917&label=stars)](https://github.com/mocasus/unprompted/stargazers)
[![Live Studio](https://img.shields.io/badge/studio-live_playground-A83E1F?style=flat-square)](https://mocasus.github.io/unprompted/)
[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=1C1917&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-14533D?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-1C1917?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-1D4ED8?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-57534E?style=flat-square)](LICENSE)

</div>

---

## Apa itu `/unprompted`?

Tanpa arahan yang tegas, hampir semua AI coding agent jatuh ke pola rata-rata statistik yang sama: gradasi neon ungu-ke-pink, bola blur bercahaya, *badge* kilau empat sudut, tiga kotak `rounded-2xl` seragam, formulir abu pucat rendah kontras, tabel mobile yang meluber ke samping, serta komentar yang sekadar mengulang baris kode.

**`/unprompted` menggabungkan filter anti-slop yang ketat dengan mesin pengarah desain web aktif (*Art-Directed Web Design Engine*) untuk AI coding agent.** Terdiri dari tiga lapisan yang saling melengkapi:

1. **40 Aturan Craft Anti-Slop (7 Skill Modular)** — Menyapu klise SaaS ungu generasi pertama maupun klise pseudo-editorial generasi kedua pada UI, *copywriting*, aksesibilitas, *reflow* mobile, ikon SVG/grafik, dan komentar kode, ditutup dengan laporan wajib `UNPROMPTED DELIVERY GATE`.
2. **Arah Visual Fleksibel (`DESIGN.md` + 6 Archetype + Eksportir Tailwind v4 & shadcn/ui)** — Gunakan `DESIGN.md` milik proyekmu sendiri, ekstrak otomatis dari web referensi, atau langsung scaffold satu dari **enam archetype terverifikasi WCAG** (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`) ke format CSS variabel, **Tailwind CSS v4 `@theme`**, atau **shadcn/ui**.
3. **Gerbang Verifikasi & Auto-Fix Deterministik** — Alat Node.js tanpa dependensi (`slop-audit` 25 aturan, auto-fixer aman `unprompted fix`, penyaran hex kontras otomatis WCAG 2.2 `contrast-check`, Git `pre-commit` hook, GitHub Action, dan Stdio MCP server 5-tool).

---

## Sebelum dan sesudah

Setiap pasang perbandingan di bawah menjalankan *brief* produk yang sama persis dua kali—dilengkapi **rekaman animasi 24fps** pada UI, tombol, navigasi keyboard, dan sentuhan mobile sehingga kualitas permukaan sekaligus fisika interaksinya langsung terlihat hidup.

### UI (interaksi animasi 24fps)

Dengan `unprompted-ui` + `unprompted-direction`. Brief: *Toko kopi single-origin & pemilih gilingan (`Kaldera Roasters`)*.

| **Sebelum: tanpa unprompted** | **Sesudah: `/unprompted` + `DESIGN.md` (`atelier`)** |
|:--|:--|
| <a href="assets/compare/ui/without.webp"><img src="assets/compare/ui/without.webp" alt="Animasi Sebelum: bola blur ungu-pink berdenyut, judul gradasi pelangi, tombol membal jello scale-115, dan tiga kartu klaim palsu 10,000%" width="100%"></a> | <a href="assets/compare/ui/with-all.webp"><img src="assets/compare/ui/with-all.webp" alt="Animasi Sesudah: permukaan alabaster hangat dengan serif editorial, fotografi V60 studio, kapsul gilingan pegas, tombol taktil ber-keycap, dan notifikasi tas belanja" width="100%"></a> |
| Keluaran AI tanpa panduan: bola neon berdenyut, teks pelangi, tombol membal `scale(1.13)`, dan tiga kartu karangan. | *Slop* dibersihkan oleh `/unprompted`; permukaan alabaster hangat, tipografi `Newsreader`, pemilih gilingan pegas, tombol taktil *machined*, dan fotografi disuplai oleh `DESIGN.md`. |

Dua kondisi parsial berikut memperlihatkan mengapa filter dan arah desain saling membutuhkan:

| **Parsial: filter saja (tanpa `DESIGN.md` / archetype)** | **Parsial: `DESIGN.md` saja (tanpa filter)** |
|:--|:--|
| <a href="assets/compare/ui/filter-only.webp"><img src="assets/compare/ui/filter-only.webp" alt="Parsial: filter unprompted tanpa DESIGN.md menghasilkan baseline gelap bersih dengan spesifikasi jujur dan tombol taktil" width="100%"></a> | <a href="assets/compare/ui/direction-only.webp"><img src="assets/compare/ui/direction-only.webp" alt="Parsial: palet alabaster, font serif, dan foto DESIGN.md diterapkan tanpa filter, masih bocor slogan Supercharge dan kartu 10,000%" width="100%"></a> |
| Semua klise dan angka palsu hilang, menyisakan baseline netral jujur (`DRAFT · NO DESIGN.MD`). | Palet alabaster, font serif, dan foto masuk, tetapi tanpa filter AI tetap menempelkan slogan *Supercharge* dan kartu `10,000%`. |

### Tombol taktil, keycap & mikro-interaksi pegas (animasi 24fps)

Dengan `unprompted-ui` (`U-19`, `U-20`, `U-30`, `U-32`). Mengganti kapsul gradasi neon datar dan pantulan `transition-all hover:scale-110` dengan *machined button* ber-bevel cahaya dalam `1px`, `<kbd>` keycap konsentris, kompresi tekan `:active`, perubahan status *in-place*, serta *segmented control* pegas:

<a href="assets/compare/motion/before-after.webp"><img src="assets/compare/motion/before-after.webp" alt="Animasi Button dan Motion Lab membandingkan tombol neon membal dan tab kaku melawan tombol anodized taktil ber-rim cahaya 1px, keycap pintasan, animasi spinner-ke-centang, dan segmented control pegas" width="100%"></a>

### Copywriting

Dengan `unprompted-copywriting`. Brief: *Catatan rilis `kestrel v3.4.0`*.

<a href="assets/compare/copywriting/before-after.webp"><img src="assets/compare/copywriting/before-after.webp" alt="Sebelum: pengumuman rilis penuh emoji roket/kilau, klise 'isn't just a broker', dan tombol 'Learn More'; Sesudah: kartu rilis lugas menyebutkan batching fsync 2ms yang memangkas latensi p99 dari 18.4ms ke 3.1ms" width="100%"></a>

### Aksesibilitas & koreografi fokus keyboard (animasi 24fps)

Dengan `unprompted-a11y`. Menelusuri formulir webhook menggunakan tombol `Tab ⇥`, `Space`, dan `Enter ↵`:

<a href="assets/compare/a11y/before-after.webp"><img src="assets/compare/a11y/before-after.webp" alt="Animasi Aksesibilitas: menekan Tab di kiri tidak memunculkan indikator fokus sama sekali karena outline:none; menekan Tab di kanan memindahkan focus-visible ring konsentris 2px secara jelas antar elemen" width="100%"></a>

### Layout mobile & ergonomi sentuh (animasi 24fps)

Dengan `unprompted-mobile` + `U-38`. Pemantau tagihan bulanan cloud pada layar ponsel `375px`:

<a href="assets/compare/mobile/before-after.webp"><img src="assets/compare/mobile/before-after.webp" alt="Animasi Mobile: donat pelangi berputar dan tabel 5 kolom meluber ke samping di kiri vs ledger Rp 18.444.000 proporsional, batang alokasi monokrom, dan tombol sentuh taktil 48px di kanan" width="100%"></a>

### Kode sumber

Dengan `unprompted-code`. Brief: *Verifikator signature webhook HMAC-SHA256 di TypeScript*.

<a href="assets/compare/code/before-after.webp"><img src="assets/compare/code/before-after.webp" alt="Sebelum: komentar pembatas ASCII, log penuh emoji, komentar pengulang baris kode, dan perbandingan === tidak aman; Sesudah: fungsi verifyWebhookSignature bersih memakai crypto.timingSafeEqual dengan satu komentar invariant" width="100%"></a>

---

## Bedah X-Ray

Bedah titik-demi-titik bagaimana `slop-audit` menilai layar SaaS mentah buatan LLM (`14/100 · FAIL`) dibanding layar berpanduan archetype `ledger` (`100/100 · PASS`):

<a href="assets/showcase/xray-anatomy.webp">
  <img src="assets/showcase/xray-anatomy.webp" alt="Bedah X-Ray membandingkan hasil AI mentah (14/100 FAIL) dengan aplikasi B2B treasury berpanduan archetype ledger unprompted (100/100 PASS)" width="100%" />
</a>

---

## Enam Archetype Desain Siap Pakai

Belum punya `DESIGN.md` khusus? Coba langsung keenamnya di **[Live Interactive Studio](https://mocasus.github.io/unprompted/)**, sebutkan salah satu di prompt kamu, atau inisialisasi file `DESIGN.md` + `tokens.css` secara instan:

```bash
npx github:mocasus/unprompted init-design --archetype atelier --with-tokens
# Ekspor langsung sebagai Tailwind CSS v4 @theme atau variabel shadcn/ui:
npx github:mocasus/unprompted init-design --archetype ledger --format tailwind
npx github:mocasus/unprompted init-design --archetype press --format shadcn
```

<a href="assets/showcase/multi-brand-worlds.webp">
  <img src="assets/showcase/multi-brand-worlds.webp" alt="Tiga website beda industri yang dibangun dengan unprompted: Kaldera Roasters (toko kopi atelier), kestrel-ctl (devtools instrument), dan Meridian Review (jurnal riset press)" width="100%" />
</a>

| Archetype | Palet & Nuansa | Tipografi & Motif Struktur | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| **`atelier`** | Alabaster Hangat `#F6F3EC` · Espresso `#1C1917` · Terracotta `#A83E1F` | Serif Editorial + Sans Humanis · Fotografi produk & tabel asal-usul | E-commerce, brand D2C, studio kreatif, kuliner & perhotelan |
| **`ledger`** | Kertas Mineral `#F5F7F6` · Tinta Pinus `#0F1915` · Hutan `#14533D` | Grotesque Rapat + Mono Tabular · Header KPI & tabel transaksi hairline | Fintech, B2B SaaS, pembayaran, analitik operasional |
| **`press`** | Krim Cetak `#FAF7F2` · Arang `#161615` · Crimson `#9F1239` | Display Serif Kontras Tinggi + Kolom 62ch · Masthead & lajur sitasi | Blog teknis, lab riset AI, dokumentasi, publikasi media |
| **`instrument`** | Karbon Matte `#101012` · Titanium `#F4F4F5` · Amber `#F59E0B` | Sans Geometris + Monospace · Panel belah & histogram telemetri monokrom | DevTools, CLI, observabilitas, antarmuka perangkat keras |
| **`nordic`** | Batu Kapur `#F4F5F7` · Slate `#11141A` · Kobalt `#1D4ED8` | Sans Bersih + Ruang Negatif Lega · Kanvas fokus tunggal | Aplikasi produktivitas, penjadwalan, kesehatan, kolaborasi |
| **`brutalist`** | Kapur Tegas `#F2F2EF` · Tinta Murni `#111111` · Oranye `#C2410C` | Grotesque Tebal + Grid Ekspos `1px` · Sudut tajam `0px`, tanpa bayangan | Agensi design-engineering, arsitektur, peluncuran produk |

---

## Instalasi

### Setup Wizard Interaktif atau `skills.sh` (Direkomendasikan)

```bash
npx github:mocasus/unprompted

# Atau melalui direktori terbuka skills.sh:
npx skills add mocasus/unprompted
```

### Pintu Native Plugin & Extension per Agent

| Lingkungan Agent | Perintah Instalasi Native |
| :--- | :--- |
| **Google Antigravity** | `agy plugin install https://github.com/mocasus/unprompted` |
| **Gemini CLI** | `gemini extensions install https://github.com/mocasus/unprompted` |
| **Claude Code** | `/plugin marketplace add https://github.com/mocasus/unprompted` lalu `/plugin install unprompted@unprompted` |
| **OpenAI Codex** | `codex plugin marketplace add mocasus/unprompted && codex plugin add unprompted@unprompted` |
| **Cursor** | `agent plugin marketplace add https://github.com/mocasus/unprompted` |
| **Hermes Agent** | `npx github:mocasus/unprompted --global --agents hermes` |
| **OpenClaw** | `npx github:mocasus/unprompted --global --agents openclaw` |
| **Cline CLI** | `cline plugin install https://github.com/mocasus/unprompted.git` |
| **Kimi / Oh My Pi** | `/plugins install https://github.com/mocasus/unprompted` · `omp plugin marketplace add mocasus/unprompted` |
| **Qoder / Qwen / Copilot / Windsurf / Kiro / Trae** | `npx github:mocasus/unprompted --target . --agents qoder,qwen,copilot,windsurf,kiro,trae` |
| **File Tunggal Web Chat** | `curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md` |

---

## CLI, GitHub Action & MCP Gates

```bash
# 1. 25 aturan Slop Linter lintas-domain + Deterministic Auto-Fixer:
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted fix ./src --dry-run
npx github:mocasus/unprompted fix ./src
npx github:mocasus/unprompted audit ./src --gate

# 2. Scaffolder Archetype (CSS / Tailwind v4 / shadcn), Validator & Ekstraktor:
npx github:mocasus/unprompted init-design --archetype ledger --format shadcn
npx github:mocasus/unprompted validate-design ./DESIGN.md
npx github:mocasus/unprompted extract-design ./referensi.html

# 3. Kalkulator Kontras WCAG 2.2 + Penyaran Warna Hex Aksesibel Otomatis:
npx github:mocasus/unprompted contrast --fg "#8e96a4" --bg "#f6f3ec"

# 4. Pasang Git Pre-Commit Gate, Update & Cek Kesehatan Workspace:
npx github:mocasus/unprompted init-hook
npx github:mocasus/unprompted --update
npx github:mocasus/unprompted doctor
```

```yaml
- uses: mocasus/unprompted@v3.1.0
  with:
    path: ./src
    strict: "true"
```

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

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mocasus/unprompted&type=Date)](https://star-history.com/#mocasus/unprompted&Date)

## Kontribusi & Lisensi

Buka [issue](https://github.com/mocasus/unprompted/issues) atau baca [CONTRIBUTING.md](CONTRIBUTING.md), [GUIDE.md](GUIDE.md), dan [ROADMAP.md](ROADMAP.md). Lisensi **[MIT](LICENSE)** © [mocasus](https://github.com/mocasus).
