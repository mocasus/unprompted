<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/banner-light.svg" />
  <img alt="unprompted — Buat website hasil AI terlihat digarap manusia secara terarah" src="./docs/assets/banner-light.svg" width="100%" />
</picture>

<br />

[![CI](https://github.com/mocasus/unprompted/actions/workflows/ci.yml/badge.svg)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Spec: agentskills.io](https://img.shields.io/badge/spec-agentskills.io-181614?style=flat-square)](https://agentskills.io)
[![Dependencies: 0](https://img.shields.io/badge/dependencies-0-175C47?style=flat-square)](./package.json)
[![Craft Target: 100/100 Grade A](https://img.shields.io/badge/craft_audit-100%2F100_Grade_A-D43D22?style=flat-square)](./skills/unprompted/scripts/slop-audit.mjs)
[![License: MIT](https://img.shields.io/badge/license-MIT-524E48?style=flat-square)](./LICENSE)

**[English](./README.md)** · **[Bahasa Indonesia](./README.id.md)**

[Perbandingan Visual](#sebelum-vs-sesudah) · [Kuis Deteksi Slop](#tantangan-interaktif-temukan-pola-ai-slop) · [Instalasi Agent](#panduan-instalasi-interaktif-per-agent) · [Palet OKLCH](#palet-warna-oklch--tipografi-terkurasi) · [Slop Linter CLI](#slop-linter-otomatis-slop-auditmjs)

</div>

---

## Sebelum vs. Sesudah

Tanpa batasan kreatif yang tegas, hampir semua AI coding agent jatuh ke pola rata-rata yang sama dalam hitungan detik: gradasi neon ungu-biru-pink, bola cahaya `blur-3xl`, *pill badge* berkilau di tengah, 3 kartu bundar berbayang tebal (`rounded-2xl shadow-xl`), font `Inter` seragam tanpa *optical tracking*, serta slogan kosong (*"Supercharge your workflow"*).

**`unprompted`** merombak cara AI merancang, menulis, dan memverifikasi antarmuka web—mengganti template generik dengan **tipografi editorial, warna permukaan OKLCH bernuansa hangat/arsitektural, komposisi asimetris, dan pemindai kualitas UI otomatis tanpa dependensi**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/comparison-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/comparison-light.svg" />
  <img alt="Perbandingan Visual: Tipikal AI Slop vs Standar Unprompted" src="./docs/assets/comparison-light.svg" width="100%" />
</picture>

> **Catatan Pemakaian**: Instruksi internal untuk AI (`SKILL.md`, `AGENTS.md`, `references/`) ditulis dalam Bahasa Inggris presisi tinggi agar dipatuhi maksimal oleh semua model, namun **kamu tetap bebas memberi perintah (*prompt*) dalam Bahasa Indonesia seperti biasa**.

---

## Tantangan Interaktif: Temukan Pola AI Slop!

Perhatikan potongan 12 baris komponen React di bawah ini—hasil khas ketika kita mengetik *"tolong buatkan landing page modern"* ke AI biasa. **Berapa ciri khas "AI Slop" yang bisa kamu temukan sebelum membuka kunci jawabannya?**

```tsx
export function Hero() {
  return (
    <section className="relative bg-slate-950 py-20 text-center">
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-30" />
      <span className="px-4 py-1 rounded-full backdrop-blur-md">✨ Next-Generation Cloud</span>
      <h1 className="text-6xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        Supercharge your workflow with Acme Corp
      </h1>
      <div className="mt-10 grid grid-cols-3 gap-6">
        <div className="rounded-2xl shadow-xl p-6 transition-all hover:scale-105">🚀 Blazing Fast</div>
      </div>
    </section>
  );
}
```

<details>
<summary><strong>▶ Klik untuk membuka 9 pelanggaran yang ditangkap <code>slop-audit.mjs</code> (Skor: 0 / 100 · Grade F)</strong></summary>

<br />

| Baris | Kode Aturan | Level | Kenapa Ini Terlihat Seperti "AI Slop" |
| :--- | :--- | :--- | :--- |
| `:4` | `SLOP-VIS-001` | `ERROR` | Bola cahaya dekoratif `blur-3xl rounded-full opacity-30` di belakang *hero* |
| `:5` | `SLOP-CPY-002` | `ERROR` | Emoji kilau `✨` klise di dalam *pill badge* |
| `:5` | `SLOP-CPY-001` | `ERROR` | Kata promosi kosong `"Next-Generation"` |
| `:6` | `SLOP-COL-001` | `ERROR` | Gradasi khas AI `from-indigo-500 via-purple-500 to-pink-500` |
| `:6` | `SLOP-COL-003` | `ERROR` | Teks judul gradasi pelangi (`bg-clip-text text-transparent`) |
| `:6` | `SLOP-TYP-001` | `WARN` | Ukuran besar `text-6xl` tanpa *negative letter-spacing* (`tracking-tight`) |
| `:7` | `SLOP-CPY-001` | `ERROR` | Slogan klise `"Supercharge your"` + `:7` `SLOP-CPY-003` teks dummy `"Acme Corp"` |
| `:10` | `SLOP-MOT-001` | `WARN` | `transition-all` menganimasikan properti *layout* dan memicu patah-patah (*jank*) |
| `:10` | `SLOP-MOT-002` | `WARN` | Efek membal `hover:scale-105` pada kartu + `:10` `SLOP-CPY-002` emoji `🚀` |

</details>

<details>
<summary><strong>▶ Klik untuk melihat hasil <em>rewrite</em> berstandar Unprompted (Skor: <code>100 / 100 · Grade A</code>)</strong></summary>

<br />

```tsx
export function Hero() {
  return (
    <header className="max-w-6xl mx-auto py-20 px-6 bg-[#f7f5f0] text-[#181614] border-b border-[#181614]/12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78736b]">
            INFRASTRUKTUR EDGE // JAKARTA &amp; SINGAPURA
          </p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight leading-none">
            Deploy kontainer produksi dalam <em className="text-[#d43d22]">1,8 detik</em>.
          </h1>
        </div>
        <dl className="md:col-span-5 border border-[#181614]/12 bg-[#fdfcfa] p-5 tabular-nums text-sm divide-y divide-[#181614]/12">
          <div className="flex justify-between py-2"><dt className="text-[#524e48]">Cold-boot VM</dt><dd className="font-mono">118 ms</dd></div>
          <div className="flex justify-between py-2"><dt className="text-[#524e48]">RTT IIX Jakarta</dt><dd className="font-mono">1.4 ms</dd></div>
        </dl>
      </div>
    </header>
  );
}
```

</details>

---

## Cara Kerja Siklus Verifikasi Mandiri Agent

```mermaid
flowchart LR
    Prompt["Prompt Kamu (Bahasa Indonesia / Inggris)"] --> P1["1. Kunci Arah Estetika"]
    P1 --> P2["2. Terapkan Daftar Larangan Slop"]
    P2 --> P3["3. Setel Token OKLCH & Tipografi"]
    P3 --> P4["4. Susun Layout Asimetris & Hairline"]
    P4 --> Audit["5. Jalankan node slop-audit.mjs"]
    Audit -- "Ada Error / Warning" --> Fix["Perbaiki Baris Otomatis"]
    Fix --> Audit
    Audit -- "100/100 Grade A" --> Ship["Sajikan UI ke Pengguna"]
```

---

## Panduan Instalasi Interaktif per Agent

Klik platform AI/editor yang kamu gunakan di bawah ini untuk melihat perintah instalasinya:

<details open>
<summary><strong>⚡ Instalasi Cepat 1 Baris (<code>npx skills</code> atau Universal CLI)</strong></summary>

<br />

Pasang langsung menggunakan CLI ekosistem terbuka [`agentskills.io`](https://agentskills.io):
```bash
npx skills add mocasus/unprompted
```

Atau *clone* satu kali dan pasang ke **proyek mana pun** maupun **secara global di seluruh agent komputermu**:
```bash
git clone https://github.com/mocasus/unprompted.git
cd unprompted

# Pasang GLOBAL ke Antigravity, Hermes Agent, OpenClaw, Claude Code & Codex sekaligus:
node scripts/install.mjs --global

# Pasang ke folder proyek web tertentu (sekalian menyalin styles/unprompted-tokens.css):
node scripts/install.mjs --target /path/ke/proyek-web --with-tokens
```

</details>

<details>
<summary><strong>🪐 Google Antigravity (<code>.agents/skills/</code> + <code>GEMINI.md</code>)</strong></summary>

<br />

```bash
# Per proyek (bisa di-commit ke Git bersama tim):
node scripts/install.mjs --target /path/ke/proyek --agents antigravity --with-tokens

# Global di komputer (~/.gemini/config/skills/unprompted):
node scripts/install.mjs --global --agents antigravity
```
Mendukung *progressive disclosure* penuh: konteks utama tetap hemat token, dan referensi desain + linter baru dipanggil saat kamu meminta pembuatan/perbaikan UI web.

</details>

<details>
<summary><strong>🏛️ Hermes Agent (<code>~/.hermes/skills/design/unprompted</code>)</strong></summary>

<br />

```bash
node scripts/install.mjs --global --agents hermes
```
Memasang paket standar `agentskills.io` (`SKILL.md`, `references/`, `assets/`, `scripts/`) langsung ke direktori `~/.hermes/skills/design/unprompted/`.

</details>

<details>
<summary><strong>🦞 OpenClaw (Skill + Fragmen Selera Desain <code>SOUL.md</code> &amp; <code>AGENTS.md</code>)</strong></summary>

<br />

```bash
# 1. Pasang skill ke ~/.openclaw/skills/unprompted:
node scripts/install.mjs --global --agents openclaw

# 2. (Opsional) Suntikkan selera desain anti-slop langsung ke kepribadian OpenClaw:
cat adapters/openclaw/SOUL.fragment.md >> ~/.openclaw/workspace/SOUL.md
cat adapters/openclaw/AGENTS.fragment.md >> ~/.openclaw/workspace/AGENTS.md
```
Sudah dilengkapi `.clawhubignore` dan metadata `openclaw` untuk publikasi ke ClawHub.

</details>

<details>
<summary><strong>🧡 Claude Code &amp; OpenAI Codex</strong></summary>

<br />

```bash
# Pasang global (~/.claude/skills/unprompted & ~/.codex/skills/unprompted):
node scripts/install.mjs --global --agents claude,codex

# Atau per proyek (.claude/skills/unprompted + CLAUDE.md + AGENTS.md):
node scripts/install.mjs --target /path/ke/proyek --agents claude,codex
```

</details>

<details>
<summary><strong>🖱️ Cursor, GitHub Copilot, Windsurf, Cline, Kiro &amp; Trae</strong></summary>

<br />

```bash
# Pilih satu atau gabungkan beberapa editor sekaligus:
node scripts/install.mjs --target /path/ke/proyek --agents cursor,copilot,windsurf,cline,kiro,trae
```
| Editor / Agent | File yang Dipasang | Perilaku |
| :--- | :--- | :--- |
| **Cursor** | `.cursor/rules/unprompted.mdc` | Aktif otomatis saat membuka file frontend (`*.tsx`, `*.css`, `*.astro`, dll.) |
| **Copilot** | `.github/copilot-instructions.md` | Ditambahkan dengan aman tanpa menimpa aturan repo yang sudah ada |
| **Windsurf / Cline** | `.windsurfrules` / `.clinerules` | Menegakkan 5-Phase Craft Protocol + audit `slop-audit` |
| **Kiro / Trae** | `.kiro/steering/unprompted-design.md` / `.trae/rules/project_rules.md` | Steering rules spesifik file UI |

</details>

---

## Palet Warna OKLCH & Tipografi Terkurasi

Hindari silau `#ffffff` murni di atas `#000000` atau mode gelap `#0f172a` + ungu `#6366f1`. `unprompted` menyertakan 4 arah palet netral bernuansa (`90%` permukaan netral, `<= 10%` satu warna aksen tajam) serta skala tipografi proporsional `clamp()`:

![4 Curated Tinted OKLCH Palettes](./docs/assets/palettes.svg)

<details>
<summary><strong>▶ Lihat cuplikan CSS Custom Properties siap pakai (<code>assets/tokens.css</code>)</strong></summary>

<br />

```css
:root {
  --bg-canvas: oklch(0.973 0.007 85);       /* #f7f5f0 — kertas editorial hangat */
  --bg-surface: oklch(0.991 0.004 85);      /* #fdfcfa — permukaan panel */
  --fg-primary: oklch(0.205 0.012 65);      /* #181614 — tinta karbon pekat */
  --fg-secondary: oklch(0.415 0.014 68);    /* #524e48 — teks sekunder */
  --border-hairline: rgba(24, 22, 20, 0.12);
  --accent: oklch(0.545 0.195 32);          /* #d43d22 — vermilion editorial */

  --font-display: "Instrument Serif", "Newsreader", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", "Inter Tight", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace;
}
```
File lengkap mode terang & gelap tersedia di [`skills/unprompted/assets/tokens.css`](./skills/unprompted/assets/tokens.css), beserta halaman demo utuh berpredikat `100/100 Grade A` di [`skills/unprompted/assets/reference-patterns.html`](./skills/unprompted/assets/reference-patterns.html).

</details>

---

## Slop Linter Otomatis (`slop-audit.mjs`)

Tanpa instalasi paket `npm` apa pun—murni Node.js (`>= 18`). Memindai ribuan baris `.html`, `.css`, `.scss`, `.jsx`, `.tsx`, `.vue`, `.svelte`, dan `.astro` dalam hitungan milidetik.

```bash
# Laporan manusia + Craft Score (0–100, Grade A–F)
node skills/unprompted/scripts/slop-audit.mjs ./src

# Mode ketat untuk GitHub Actions / CI (gagal jika ada warning atau error)
node skills/unprompted/scripts/slop-audit.mjs ./src --strict

# Output JSON terstruktur untuk dibaca ulang otomatis oleh AI Agent
node skills/unprompted/scripts/slop-audit.mjs ./src --json
```

<details>
<summary><strong>▶ Buka daftar lengkap 12 kode aturan <code>slop-audit</code></strong></summary>

<br />

| Kode Aturan | Level | Pola yang Dideteksi |
| :--- | :--- | :--- |
| `SLOP-COL-001` | `ERROR` | Rantai gradasi ungu / indigo / violet / pink khas AI |
| `SLOP-COL-002` | `WARN` | Warna hex default AI (`#6366f1`, `#8b5cf6`, `#a855f7`, `#ec4899`) |
| `SLOP-COL-003` | `ERROR` | Teks judul transparan bergaya gradasi pelangi (`bg-clip-text text-transparent`) |
| `SLOP-VIS-001` | `ERROR` | Bola cahaya dekoratif melayang (`blur-3xl rounded-full`) |
| `SLOP-VIS-002` | `WARN` | Tumpukan *glassmorphism* berlebihan (`backdrop-blur` `>= 3` kali per file) |
| `SLOP-LAY-001` | `WARN` | Pengulangan *card-prison* (`rounded-2xl/3xl + shadow` `>= 3` kali per file) |
| `SLOP-TYP-001` | `WARN` | Judul besar (`text-5xl+`) tanpa *optical letter-spacing* rapat |
| `SLOP-MOT-001` | `WARN` | Anti-pattern `transition-all` yang membebani *layout* |
| `SLOP-MOT-002` | `WARN` | Efek membal `hover:scale-105+` pada seluruh kartu |
| `SLOP-CPY-001` | `ERROR` | Kalimat promosi klise khas AI (*"Supercharge"*, *"Unlock the power"*, *"Seamlessly"*, dll.) |
| `SLOP-CPY-002` | `ERROR` | Penggunaan emoji dekoratif (`✨`, `🚀`, `⚡`, `🔥`) pada elemen UI |
| `SLOP-CPY-003` | `ERROR` | Sisa teks *placeholder* mentah (`Lorem ipsum`, `Acme Corp`, `John Doe`, `example.com`) |

Tambahkan komentar `/* slop-audit-ignore */` atau `<!-- slop-audit-ignore -->` jika satu baris memang sengaja dikecualikan.

</details>

<details>
<summary><strong>▶ Lihat contoh tampilan laporan terminal</strong></summary>

<br />

```text
==================================================================
 UNPROMPTED // SLOP AUDIT REPORT
==================================================================
 Files scanned : 1
 Craft Score   : 100 / 100 (Grade A)
 Diagnostics   : 0 error(s), 0 warning(s)
------------------------------------------------------------------
 PASS — Zero AI slop patterns detected. Ship with confidence.
==================================================================
```

</details>

---

## Peta Direktori Repository

```text
unprompted/
├── AGENTS.md                                     # Aturan kerja universal di level root
├── docs/assets/                                  # Banner & diagram SVG adaptif Light/Dark
├── skills/unprompted/                            # Paket standar terbuka agentskills.io
│   ├── SKILL.md                                  # 5-Phase Craft Protocol (Antigravity / Hermes / OpenClaw)
│   ├── references/
│   │   ├── manifesto-and-banned-patterns.md      # Daftar larangan klise AI & penggantinya
│   │   ├── typography-and-color-tokens.md        # Palet OKLCH, pasangan font & skala clamp()
│   │   └── layouts-and-microinteractions.md      # Split asimetris, grid hairline 1px & mikro-interaksi
│   ├── assets/
│   │   ├── tokens.css                            # CSS custom properties siap produksi (terang/gelap)
│   │   └── reference-patterns.html               # Halaman referensi live berskor 100/100 Grade A
│   └── scripts/slop-audit.mjs                    # CLI linter UI otomatis tanpa dependensi
├── adapters/                                     # File aturan siap pasang untuk 11+ AI coding agent
├── scripts/install.mjs                           # Installer lintas-agent (proyek & global)
└── test/run-tests.mjs                            # Pengujian otomatis menyeluruh
```

## Pengujian & Kontribusi

```bash
npm test
```

MIT © [mocasus](https://github.com/mocasus)
