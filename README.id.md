<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="unprompted — Art-Directed Web Design Engine for AI Agents" width="100%" />
  </picture>
</p>

<div align="center">

[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=A83E1F&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-14533D?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-1C1917?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-1D4ED8?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-57534E?style=flat-square)](LICENSE)

**[Apa itu unprompted?](#apa-itu-unprompted)** · **[Bedah X-Ray](#bedah-x-ray-prompted-vs-art-directed)** · **[6 Archetype Desain](#enam-archetype-desain-siap-pakai)** · **[Verification Engine](#verification-engine-cli-ci--mcp)** · **[Instalasi](#instalasi-lintas-agent)** · **[Panduan](GUIDE.md)** · **[English](README.md)**

</div>

---

## Apa itu `unprompted`?

Saat AI coding agent diminta membuat website tanpa arahan desain yang terstruktur, hasilnya hampir selalu jatuh ke rata-rata statistik data latihnya: gradasi ungu-ke-pink, bola blur bercahaya, *badge* kilau empat sudut, tiga kotak `rounded-2xl` seragam, formulir abu pucat rendah kontras, dan klaim karangan *"Trusted by 50,000+ teams"*.

Sekadar daftar larangan pasif hanya menyelesaikan separuh masalah: jika klise AI dihapus tanpa sistem pengganti yang terkalibrasi, developer tetap dipaksa menulis spesifikasi desain manual dari nol setiap kali memulai proyek baru.

**`unprompted` adalah mesin pengarah desain web aktif (*Art-Directed Web Design Engine*) untuk AI coding agent.** Begitu dipasang, agent kamu langsung dibekali tiga lapisan kerja:

1. **Enam Archetype Industri Siap Pakai (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`)** — Sistem warna terverifikasi WCAG, pasangan tipografi, dan pola tata letak yang dikurasi sesuai kategori produk nyata (atau gunakan `DESIGN.md` milikmu sendiri / ekstrak otomatis dari web referensi).
2. **40 Aturan Craft Anti-Slop (7 Skill Modular)** — Memutus klise SaaS ungu generasi pertama sekaligus klise pseudo-editorial generasi kedua pada UI, *copywriting*, aksesibilitas, *reflow* mobile, ikon SVG/grafik, dan komentar kode.
3. **Verification Engine Tanpa Dependensi** — CLI Node.js deterministik (`slop-audit` 22 aturan, penyaran warna kontras otomatis `contrast-check`, generator/validator `design-spec`, Git `pre-commit` hook, GitHub Action, dan Stdio MCP server).

---

## Bedah X-Ray: Prompted vs. Art-Directed

Mengapa mata manusia bisa mengenali website buatan AI dalam setengah detik—dan apa yang berubah ketika `unprompted` mengarahkan pembangunannya?

<a href="assets/showcase/xray-anatomy.png">
  <img src="assets/showcase/xray-anatomy.png" alt="Bedah X-Ray membandingkan hasil AI mentah (14/100 FAIL) dengan aplikasi B2B treasury berpanduan archetype ledger unprompted (100/100 PASS)" width="100%" />
</a>

---

## Enam Archetype Desain Siap Pakai

Kamu tidak wajib menulis `DESIGN.md` manual dari nol. Cukup sebut archetype di prompt (*"Bangun toko online ini dengan `unprompted` archetype `atelier`"*) atau inisialisasi file token-nya secara langsung:

```bash
npx github:mocasus/unprompted init-design --archetype atelier --with-tokens
```

<a href="assets/showcase/multi-brand-worlds.png">
  <img src="assets/showcase/multi-brand-worlds.png" alt="Tiga website beda industri yang dibangun dengan unprompted: Kaldera Roasters (toko kopi atelier), kestrel-ctl (devtools instrument), dan Meridian Review (jurnal riset press)" width="100%" />
</a>

| Archetype | Palet & Nuansa | Tipografi & Motif Struktur | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| **`atelier`** | Alabaster Hangat `#F6F3EC` · Espresso `#1C1917` · Terracotta `#A83E1F` | Serif Editorial + Sans Humanis · Fotografi produk & tabel asal-usul | E-commerce, brand D2C, studio kreatif, kuliner & perhotelan |
| **`ledger`** | Kertas Mineral `#F5F7F6` · Tinta Pinus `#0F1915` · Hutan `#14533D` | Grotesque Rapat + Mono Tabular · Header KPI & tabel transaksi hairline | Fintech, B2B SaaS, pembayaran, analitik operasional |
| **`press`** | Krim Cetak `#FAF7F2` · Arang `#161615` · Crimson `#9F1239` | Display Serif Kontras Tinggi + Kolom 62ch · Masthead & lajur sitasi | Blog teknis, lab riset AI, dokumentasi, publikasi media |
| **`instrument`** | Karbon Matte `#101012` · Titanium `#F4F4F5` · Amber `#F59E0B` | Sans Geometris + Monospace · Panel belah & histogram telemetri monokrom | DevTools, CLI, observabilitas, antarmuka perangkat keras |
| **`nordic`** | Batu Kapur `#F4F5F7` · Slate `#11141A` · Kobalt `#1D4ED8` | Sans Bersih + Ruang Negatif Lega · Kanvas fokus tunggal | Aplikasi produktivitas, penjadwalan, kesehatan, kolaborasi |
| **`brutalist`** | Kapur Tegas `#F2F2EF` · Tinta Murni `#111111` · Oranye `#C2410C` | Grotesque Tebal + Grid Ekspos `1px` · Sudut tajam `0px`, tanpa bayangan | Agensi design-engineering, arsitektur, peluncuran produk |

Sudah punya sistem desain sendiri atau halaman referensi? `unprompted` tetap mematuhi `DESIGN.md` yang ada dan bisa mengekstraknya otomatis:

```bash
npx github:mocasus/unprompted extract-design ./referensi.html
npx github:mocasus/unprompted validate-design ./DESIGN.md
```

---

## Verification Engine (CLI, CI & MCP)

Seluruh alat penguji berjalan *offline* di atas Node.js `>= 20` bawaan tanpa paket `npm` eksternal:

```bash
# 22 aturan Slop Linter lintas-domain (UI, SVG, copy, a11y, mobile & kode sumber):
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted audit ./src --gate

# Kalkulator Kontras WCAG 2.2 + Penyaran Warna Hex Aksesibel Otomatis:
npx github:mocasus/unprompted contrast --fg "#8e96a4" --bg "#f6f3ec"
# -> Menghitung hex terdekat yang lolos AA (#59606d, 4.58:1) dan AAA (#3e444f, 7.12:1)

# Pasang Git Pre-Commit Gate & Cek Kesehatan Workspace:
npx github:mocasus/unprompted init-hook
npx github:mocasus/unprompted doctor
```

### GitHub Action (`action.yml`) & Stdio MCP Server

```yaml
# .github/workflows/ui-gate.yml
- uses: mocasus/unprompted@v2.3.0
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

## Tujuh Skill Modular (Progressive Disclosure)

| Skill | Tanggung Jawab |
| :--- | :--- |
| `unprompted` | 40 aturan inti (`U-01`–`U-40`), 3 tingkat keparahan, mode `during`/`after`, dan Delivery Gate |
| `unprompted-direction` | Enam archetype industri bawaan, validasi `DESIGN.md`, serta ekstraksi token referensi |
| `unprompted-ui` | Komposisi ruang, kontras permukaan, skala tipografi, disiplin SVG/grafik, Core Web Vitals |
| `unprompted-copywriting` | Judul berbasis mekanisme nyata, CTA spesifik, metrik jujur, kalimat bebas ritme LLM |
| `unprompted-a11y` | Penyaran kontras WCAG 2.2, `:focus-visible` ring, navigasi keyboard, label & error form |
| `unprompted-mobile` | Reflow fluida `320px+`, area sentuh `44px`, adaptasi tabel ke ledger, bebas *overflow* |
| `unprompted-code` | Menghapus banner ASCII, komentar pengulang baris, log penuh emoji, dan *wrapper* mati |

---

## Instalasi Lintas-Agent

### 1. Setup Wizard Interaktif atau `skills.sh` (Direkomendasikan)

```bash
# Wizard interaktif (otomatis mendeteksi agent yang terpasang di komputermu):
npx github:mocasus/unprompted

# Atau melalui direktori terbuka skills.sh:
npx skills add mocasus/unprompted
```

### 2. Perintah Native Plugin & Extension per Agent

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
| **File Tunggal Web Chat** | `curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md` |

Rincian jalur folder untuk 19+ agent, pengaturan `--mode during`, `--update`, dan `--remove` tersedia lengkap di **[GUIDE.md](GUIDE.md)**.

---

## Kontribusi & Lisensi

Menemukan pola *AI slop* baru, ide archetype tambahan, atau celah di linter? Buka [issue](https://github.com/mocasus/unprompted/issues) atau baca [CONTRIBUTING.md](CONTRIBUTING.md). Lisensi **[MIT](LICENSE)** © [mocasus](https://github.com/mocasus).
