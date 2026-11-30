<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="unprompted" width="100%" />
  </picture>
</p>

<div align="center">

# Aturan & Arah Desain untuk AI Coding Agent

<code>npx github:mocasus/unprompted</code>

[Panduan Lengkap](GUIDE.md) · [Roadmap](ROADMAP.md) · [Instalasi](#instalasi) · [Daftar Skill](#daftar-skill) · [CLI Verifier](#cli-verifier-otomatis) · [FAQ](#faq) · [English](README.md)

[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=cb3837&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-181614?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-175C47?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

</div>

---

**unprompted** adalah buku aturan sesi dan perangkat verifikasi untuk AI coding agent. Ia menghentikan klise khas model bahasa ("AI slop") pada UI, *copywriting*, aksesibilitas, *layout* mobile, hingga kode sumber. Di dalamnya terdapat **36 aturan bernomor dalam tiga tingkat keparahan**, laporan wajib **`UNPROMPTED DELIVERY GATE`**, **tujuh skill modular** yang hanya dimuat saat dibutuhkan tugas, serta **CLI verifier tanpa dependensi** (`slop-audit` dan `contrast-check`).

Menghapus *slop* saja tidak otomatis menciptakan karakter visual: arah estetika berasal dari file `DESIGN.md` di proyekmu (ditulis sendiri atau dibuat bersama skill `unprompted-direction`). Tanpa `DESIGN.md`, `unprompted` membersihkan seluruh klise dan menandai hasil UI sebagai `DRAFT (NO DESIGN.MD)`.

## Sebelum dan sesudah

Setiap pasang gambar di bawah ini berasal dari satu *brief* yang sama persis, dijalankan dua kali agar perbedaannya langsung terlihat berdampingan. Klik gambar mana pun untuk melihat ukuran penuh.

### UI

Dengan `/unprompted-ui` + `/unprompted-direction`. Filter `unprompted` membersihkan *slop*; `DESIGN.md` memberi arah tipografi, permukaan warna, dan ritme ruang.

| **Sebelum: tanpa unprompted** | **Sesudah: unprompted + `DESIGN.md`** |
|:--|:--|
| <a href="assets/compare/ui/without.png"><img src="assets/compare/ui/without.png" alt="Sebelum: halaman gelap dengan gradasi neon ungu-pink, badge kilau, bola blur bercahaya, klaim palsu 0.0001ms, dan tiga kartu emoji" width="100%"></a> | <a href="assets/compare/ui/with-all.png"><img src="assets/compare/ui/with-all.png" alt="Sesudah: hero lukisan lanskap senja full-bleed dengan tipografi geometris bersih, navigasi spesifik proyek, dan satu kolom perintah instalasi" width="100%"></a> |
| Keluaran AI tanpa panduan: gradasi ungu-pink neon, bola cahaya blur, angka karangan, dan tiga kartu identik. | *Slop* dibersihkan oleh `unprompted`; ilustrasi lanskap senja, tipografi bersih, dan fokus tunggal dipandu oleh `DESIGN.md`. |

Dua kondisi parsial berikut memperlihatkan mengapa kedua bagian sama-sama dibutuhkan:

| **Parsial: filter unprompted saja** | **Parsial: `DESIGN.md` saja** |
|:--|:--|
| <a href="assets/compare/ui/filter-only.png"><img src="assets/compare/ui/filter-only.png" alt="Parsial: filter unprompted tanpa DESIGN.md menghasilkan layout gelap netral tanpa angka palsu maupun gradasi" width="100%"></a> | <a href="assets/compare/ui/direction-only.png"><img src="assets/compare/ui/direction-only.png" alt="Parsial: lukisan dan font DESIGN.md diterapkan tanpa filter unprompted, masih bocor badge kilau, slogan bombastis, dan kartu 10,000% ROI" width="100%"></a> |
| Semua klise dan angka palsu hilang, menyisakan tata letak jujur berlabel `DRAFT · NO DESIGN.MD`. | Ilustrasi latar sudah ada, namun tanpa filter AI tetap menempelkan *sparkle badge*, kartu `10,000% ROI`, dan slogan bombastis di atasnya. |

### Copywriting

Dengan `/unprompted-copywriting`. Satu pengumuman rilis, dijalankan dua kali.

<a href="assets/compare/copywriting/before-after.png"><img src="assets/compare/copywriting/before-after.png" alt="Sebelum: rilis penuh emoji roket dan kalimat bombastis; Sesudah: catatan rilis lugas yang menjelaskan kompresi kamus zstd dan batas retry S3" width="100%"></a>

### Aksesibilitas

Dengan `/unprompted-a11y`. Satu formulir masuk konsol, dijalankan dua kali.

<a href="assets/compare/a11y/before-after.png"><img src="assets/compare/a11y/before-after.png" alt="Sebelum: teks abu pucat 2.1:1, input hanya mengandalkan placeholder, tombol radio tunggal, dan tautan biru tanpa garis bawah; Sesudah: label kontras 14.8:1, focus ring tegas, pesan validasi jelas, checkbox, dan tautan bergaris bawah" width="100%"></a>

### Layout mobile

Dengan `/unprompted-mobile`. Satu tampilan *deployment* di layar ponsel, dijalankan dua kali.

<a href="assets/compare/mobile/before-after.png"><img src="assets/compare/mobile/before-after.png" alt="Sebelum: judul terpotong, tombol 22px kekecilan, dan tabel 5 kolom meluber ke samping; Sesudah: judul proporsional, baris ledger bertumpuk rapi dengan angka tabular, dan tombol utama 44px+" width="100%"></a>

### Kode sumber

Dengan `/unprompted-code`. Satu modul *retry* TypeScript, dijalankan dua kali.

<a href="assets/compare/code/before-after.png"><img src="assets/compare/code/before-after.png" alt="Sebelum: komentar pembatas ASCII, log penuh emoji, dan komentar yang sekadar mengulang baris kode; Sesudah: kode bersih dengan satu komentar yang menjelaskan alasan teknis backoff S3 503 SlowDown" width="100%"></a>

---

## Instalasi

`unprompted` dikemas mengikuti standar terbuka `agentskills.io`—satu folder per skill di dalam `skills/`—dilengkapi *native plugin manifest* untuk agent yang memiliki *plugin manager* bawaan. Panduan lengkap instalasi, pembaruan, dan penghapusan tersedia di [GUIDE.md](GUIDE.md#3-install-update-and-remove-by-agent).

### Installer interaktif (direkomendasikan)

Satu perintah untuk membuka *setup wizard*. Otomatis mendeteksi agent apa saja yang terpasang di komputermu, menanyakan cakupan proyek atau global, pilihan skill, serta mode pemakaian bawaan.

```bash
npx github:mocasus/unprompted
```

### Direktori terbuka `skills.sh`

```bash
npx skills add mocasus/unprompted
```

### Antigravity — Plugin

```bash
agy plugin install https://github.com/mocasus/unprompted
```

### Claude Code — Plugin

```text
/plugin marketplace add https://github.com/mocasus/unprompted
/plugin install unprompted@unprompted
```

### Codex — Plugin

```bash
codex plugin marketplace add mocasus/unprompted
codex plugin add unprompted@unprompted
```

### Cursor — Plugin

```bash
agent plugin marketplace add https://github.com/mocasus/unprompted
```

Lalu buka **Customize**, cari **unprompted**, dan pilih **Install**.

### Hermes Agent — Skills

```bash
npx github:mocasus/unprompted --global --agents hermes
```

Menyalin ketujuh folder skill standar `agentskills.io` langsung ke `~/.hermes/skills/design/`.

### OpenClaw — Skills & Persona Workspace

```bash
npx github:mocasus/unprompted --global --agents openclaw
```

Memasang ketujuh skill ke `~/.openclaw/skills/`. Untuk menyuntikkan selera desain anti-slop ke kepribadian utama OpenClaw, tambahkan isi `adapters/openclaw/SOUL.fragment.md` ke `~/.openclaw/workspace/SOUL.md`.

### Cline — Plugin

```bash
cline plugin install https://github.com/mocasus/unprompted.git
```

Untuk ekstensi VS Code / JetBrains, jalankan `npx github:mocasus/unprompted --target . --agents cline`.

### Kimi Code — Plugin

```text
/plugins install https://github.com/mocasus/unprompted
```

### Qoder — Plugin

Clone repository ini lalu impor `.qoder-plugin/plugin.json` melalui **Settings > Plugins > + Create Plugin**, atau jalankan `npx skills add mocasus/unprompted -a qoder`.

### Qwen Code, Copilot, Windsurf, Kiro & Trae

```bash
npx github:mocasus/unprompted --target . --agents qwen,copilot,windsurf,kiro,trae
```

### File tunggal mandiri (`unprompted.md`)

`unprompted.md` merangkum 36 aturan inti dan Delivery Gate ke dalam satu file Markdown yang bisa langsung ditempel ke jendela chat web apa pun tanpa instalasi folder:

```bash
curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md
```

---

## Daftar Skill

| Skill | Cakupan | Kapan Dipakai |
| :--- | :--- | :--- |
| `unprompted` | 36 aturan inti, tiga tingkat keparahan, kontrak `DESIGN.md`, Delivery Gate | Semua tugas. Filter fondasi utama |
| `unprompted-ui` | Komposisi ruang, permukaan warna, mekanika tipografi, gerak, Core Web Vitals | Landing page, aplikasi web, komponen UI |
| `unprompted-direction` | Menyusun atau mengekstrak `DESIGN.md` + CSS token OKLCH semantik | Proyek baru & penentuan arah visual brand |
| `unprompted-copywriting` | Judul, CTA, metrik jujur, ritme kalimat non-AI, microcopy | Teks antarmuka, catatan rilis, dokumentasi |
| `unprompted-a11y` | Kalkulasi kontras WCAG 2.2 (`contrast-check.mjs`), keyboard, fokus, label form | Aksesibilitas & kontrol interaktif |
| `unprompted-mobile` | Reflow `320px+`, area sentuh `44px`, adaptasi tabel ke ledger, bebas meluber | Desain responsif & tampilan ponsel |
| `unprompted-code` | Menghapus banner ASCII, komentar pengulang kode, log emoji, wrapper mati | Kebersihan kode sumber |

---

## Mode pemakaian (`During` & `After`)

- **During** memandu pekerjaan selagi dibangun dan menutup respons dengan laporan `UNPROMPTED DELIVERY GATE`.
- **After** mengaudit pekerjaan yang sudah ada terlebih dahulu: menyajikan daftar temuan bernomor (`[U-xx] file:line`), menunggu persetujuanmu bagian mana yang ingin diperbaiki, lalu mengeksekusi perbaikan.

Simpan preferensi bawaan satu kali agar agent tidak perlu bertanya di awal sesi:

```bash
npx github:mocasus/unprompted --mode during
```

---

## CLI Verifier Otomatis & MCP Server

Seluruh alat verifikasi berjalan *offline* di atas Node.js `>= 20` bawaan tanpa dependensi paket `npm` apa pun:

```bash
# 1. Slop Linter Lintas-Domain (20 aturan: UI, copy, a11y, mobile & kode sumber):
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted audit ./src --gate      # Cetak UNPROMPTED DELIVERY GATE

# 2. Generator, Validator & Ekstraktor DESIGN.md:
npx github:mocasus/unprompted init-design --preset editorial-paper --with-tokens
npx github:mocasus/unprompted validate-design ./DESIGN.md
npx github:mocasus/unprompted extract-design ./referensi.html

# 3. Kalkulator Kontras WCAG 2.2 + Penyaran Warna Hex Aksesibel Otomatis:
npx github:mocasus/unprompted contrast --fg "#78736b" --bg "#f7f5f0"
npx github:mocasus/unprompted contrast --css ./skills/unprompted/assets/tokens.css

# 4. Diagnostik Kesehatan Workspace & Agent:
npx github:mocasus/unprompted doctor
```

### Stdio MCP Server Bawaan

Sediakan *tools* `unprompted_audit`, `unprompted_contrast`, `unprompted_validate_design`, dan `unprompted_init_design` langsung ke AI agent pendukung MCP (otomatis aktif di plugin Claude Code, atau tambahkan ke `mcp_config.json`):

```json
{
  "mcpServers": {
    "unprompted": {
      "command": "npx",
      "args": ["github:mocasus/unprompted", "mcp"]
    }
  }
}
```

---

## Pembaruan

Perbarui seluruh instalasi skill global dengan satu perintah:

```bash
npx github:mocasus/unprompted --update
```

---

## FAQ

**Apakah `unprompted` memaksakan satu gaya desain tertentu?**
Tidak. Filter inti (`unprompted`) membuang pola klise statistik AI tanpa mendikte satu gaya tunggal. Karakter visual positif ditentukan oleh `DESIGN.md` milik proyekmu sendiri—dan bila belum ada, `unprompted-direction` membantu merumuskannya sesuai domain produkmu.

**Agent mana saja yang didukung?**
Antigravity, Claude Code, Codex, Cursor, Hermes Agent, OpenClaw, Cline, GitHub Copilot, Windsurf, Kiro, Trae, Qoder, Kimi Code, Qwen Code, OpenCode, Gemini CLI, Continue, dan Amp—total 18 lingkungan agent melalui installer maupun *native plugin manifest*.

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mocasus/unprompted&type=Date)](https://star-history.com/#mocasus/unprompted&Date)

## Kontribusi

Menemukan pola *AI slop* baru yang belum tertangkap atau celah aturan? Buka [issue](https://github.com/mocasus/unprompted/issues) atau pelajari [CONTRIBUTING.md](CONTRIBUTING.md) dan [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

<hr>

<p align="center"><em>“unprompted membersihkan klise statistik AI dari UI, tulisan, dan kodemu.<br>
Karakter desain yang berkelas lahir dari <code>DESIGN.md</code>—dan sudut pandangmu sendiri.”</em></p>

<hr>

## Lisensi

MIT: [LICENSE](LICENSE)
