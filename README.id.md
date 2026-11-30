<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="/unprompted" width="100%" />
  </picture>
</p>

<div align="center">

# Aturan & Arah Desain untuk AI Coding Agent

<code>npx github:mocasus/unprompted</code>

[Apa itu /unprompted?](#apa-itu-unprompted) · [Panduan](GUIDE.md) · [Roadmap](ROADMAP.md) · [Instalasi](#instalasi) · [Daftar Skill](#daftar-skill) · [CLI & CI Gates](#cli-github-action--mcp-gates) · [FAQ](#faq) · [English](README.md)

[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=cb3837&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-181614?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-175C47?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

</div>

---

## Apa itu `/unprompted`?

Tanpa batasan yang tegas, hampir semua AI coding agent jatuh ke pola rata-rata statistik yang sama: gradasi ungu-ke-pink, ikon kilau empat sudut di dalam kotak transparan, grafik lingkaran warna-warni, klaim karangan `10,000% ROI`, formulir abu-abu pucat, tabel mobile yang meluber ke samping, serta komentar yang mengulang setiap baris kode. Sekadar menambahkan kata *"minimalist editorial"* di prompt jarang menyelesaikannya—model hanya menukar ungu neon dengan klise generasi kedua (label `HURUF BESAR // GARIS MIRING` dan tiga kotak fitur seragam).

**`/unprompted`** memutus kebiasaan tersebut langsung di level sesi dan perangkat verifikasi, sehingga hasil kerja AI tampak digarap terarah oleh manusia:

1. **Filter Sesi 40 Aturan (7 Skill Modular)**: Menolak pola klise pada UI, *copywriting*, aksesibilitas, *reflow* mobile, penggunaan ikon SVG/grafik, hingga komentar kode. Setiap skill dimuat secara *on-demand* hanya saat dibutuhkan agar jendela konteks tetap hemat.
2. **Arah Visual Milik Proyek (`DESIGN.md`)**: Menghapus *slop* baru membersihkan gangguan, bukan menciptakan identitas brand. Karakter visual disimpan di dalam `DESIGN.md` proyekmu sendiri (ditulis manual atau di-generate/diekstrak melalui `unprompted-direction`). Tanpa `DESIGN.md`, `/unprompted` tidak akan mengarang estetika palsu—ia menyajikan tata letak netral jujur berlabel `DRAFT (NO DESIGN.MD)`.
3. **Gerbang Verifikasi Deterministik**: Alat Node.js tanpa dependensi (`slop-audit`, kalkulator kontras WCAG 2.2 `contrast-check` dengan penyaran hex otomatis, Stdio MCP server bawaan, Git `pre-commit` hook, serta GitHub Action) menguji kode secara objektif sebelum dikirim.

---

## Sebelum dan sesudah

Setiap pasang gambar di bawah ini berasal dari *brief* yang sama persis, dijalankan dua kali agar perbedaannya terlihat langsung berdampingan. Klik gambar mana pun untuk resolusi penuh.

### UI

Dengan `/unprompted-ui` + `/unprompted-direction`. Filter `unprompted` menghapus *slop*; `DESIGN.md` memasok arah artistik, tipografi, dan hierarki permukaan.

| **Sebelum: tanpa unprompted** | **Sesudah: unprompted + `DESIGN.md`** |
|:--|:--|
| <a href="assets/compare/ui/without.png"><img src="assets/compare/ui/without.png" alt="Sebelum: halaman gelap dengan gradasi neon ungu-pink, bola blur bercahaya, terminal palsu 0.0001ms, dan tiga kotak statistik neon" width="100%"></a> | <a href="assets/compare/ui/with-all.png"><img src="assets/compare/ui/with-all.png" alt="Sesudah: hero lukisan lanskap senja full-bleed dengan tipografi geometris bersih, navigasi jujur, dan satu bilah perintah instalasi" width="100%"></a> |
| Keluaran AI tanpa panduan: gradasi ungu-pink neon, bola cahaya blur, terminal karangan, dan tiga kotak statistik seragam. | *Slop* dibersihkan oleh `unprompted`; lukisan lanskap senja, tipografi geometris bersih, dan fokus tenang dipandu oleh `DESIGN.md`. |

Dua kondisi parsial berikut memperlihatkan mengapa kedua bagian sama-sama wajib:

| **Parsial: filter unprompted saja** | **Parsial: `DESIGN.md` saja** |
|:--|:--|
| <a href="assets/compare/ui/filter-only.png"><img src="assets/compare/ui/filter-only.png" alt="Parsial: filter unprompted tanpa DESIGN.md menghasilkan layout gelap netral tanpa angka palsu maupun gradasi" width="100%"></a> | <a href="assets/compare/ui/direction-only.png"><img src="assets/compare/ui/direction-only.png" alt="Parsial: lukisan dan font DESIGN.md diterapkan tanpa filter unprompted, masih bocor slogan bombastis dan kotak 10,000% ROI" width="100%"></a> |
| Semua klise dan angka palsu hilang, menyisakan tata letak jujur berlabel `DRAFT · NO DESIGN.MD`. | Lukisan latar dan font sudah masuk, tetapi tanpa filter AI tetap menempelkan kotak `10,000% ROI` dan kalimat hiperbola di atasnya. |

### Copywriting

Dengan `/unprompted-copywriting`. Satu pengumuman rilis, dijalankan dua kali.

<a href="assets/compare/copywriting/before-after.png"><img src="assets/compare/copywriting/before-after.png" alt="Sebelum: rilis penuh emoji sirine dan roket serta kalimat bombastis; Sesudah: pengumuman rilis lugas yang merinci kamus zstd dan retry S3" width="100%"></a>

### Aksesibilitas

Dengan `/unprompted-a11y`. Satu formulir masuk workspace, dijalankan dua kali.

<a href="assets/compare/a11y/before-after.png"><img src="assets/compare/a11y/before-after.png" alt="Sebelum: label abu pucat, border tipis 1.5:1, tombol radio tunggal, dan tautan biru tanpa garis bawah; Sesudah: label tajam 15:1+, focus ring jelas, pesan validasi eksplisit, checkbox, dan tautan bergaris bawah" width="100%"></a>

### Layout mobile & disiplin visualisasi data

Dengan `/unprompted-mobile` + `U-38`. Satu layar tagihan pada ponsel, dijalankan dua kali.

<a href="assets/compare/mobile/before-after.png"><img src="assets/compare/mobile/before-after.png" alt="Sebelum: judul terpotong, kartu sempit warna-warni, dan tabel 4 kolom meluber ke samping; Sesudah: ringkasan saldo bersih, batang alokasi monokrom, baris ledger hairline, dan tombol utama 44px+" width="100%"></a>

### Kode sumber

Dengan `/unprompted-code`. Satu fungsi *retry* TypeScript, dijalankan dua kali.

<a href="assets/compare/code/before-after.png"><img src="assets/compare/code/before-after.png" alt="Sebelum: komentar pembatas ASCII, log penuh emoji, dan komentar pengulang baris; Sesudah: kode bersih dengan satu komentar teknis alasan backoff S3 503 SlowDown" width="100%"></a>

---

## Instalasi

`unprompted` tersedia melalui installer interaktif, direktori terbuka `skills.sh`, *native plugin marketplace* di masing-masing agent, GitHub Action, hingga registri MCP.

### Installer interaktif (direkomendasikan)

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

### Gemini CLI — Extension

```bash
gemini extensions install https://github.com/mocasus/unprompted
```

### Claude Code — Plugin (termasuk MCP server)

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

### Hermes Agent — Skills

```bash
npx github:mocasus/unprompted --global --agents hermes
```

### OpenClaw — Skills & Persona Workspace

```bash
npx github:mocasus/unprompted --global --agents openclaw
```

### Cline, Kimi Code & Oh My Pi — Plugin

```bash
# Cline CLI:
cline plugin install https://github.com/mocasus/unprompted.git

# Kimi Code:
/plugins install https://github.com/mocasus/unprompted

# Oh My Pi:
omp plugin marketplace add mocasus/unprompted && omp plugin install unprompted@unprompted
```

### Qoder, Qwen Code, Copilot, Windsurf, Kiro & Trae

```bash
npx github:mocasus/unprompted --target . --agents qoder,qwen,copilot,windsurf,kiro,trae
```

### File tunggal mandiri (`unprompted.md`)

```bash
curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md
```

---

## Daftar Skill

| Skill | Cakupan | Kapan Dipakai |
| :--- | :--- | :--- |
| `unprompted` | 40 aturan inti, tiga tingkat keparahan, kontrak `DESIGN.md`, Delivery Gate | Semua tugas. Filter fondasi utama |
| `unprompted-ui` | Komposisi ruang, permukaan warna, tipografi, disiplin SVG/grafik, Web Vitals | Landing page, aplikasi web, komponen UI |
| `unprompted-direction` | Menyusun, memvalidasi, atau mengekstrak `DESIGN.md` + CSS token OKLCH | Proyek baru & penentuan arah visual brand |
| `unprompted-copywriting` | Judul, CTA, metrik jujur, ritme kalimat non-AI, microcopy | Teks antarmuka, catatan rilis, dokumentasi |
| `unprompted-a11y` | Penyaran kontras WCAG 2.2 (`contrast-check.mjs`), keyboard, fokus, form | Aksesibilitas & kontrol interaktif |
| `unprompted-mobile` | Reflow `320px+`, area sentuh `44px`, adaptasi tabel ke ledger, bebas meluber | Desain responsif & tampilan ponsel |
| `unprompted-code` | Menghapus banner ASCII, komentar pengulang kode, log emoji, wrapper mati | Kebersihan kode sumber |

---

## Mode pemakaian (`During` & `After`)

```bash
npx github:mocasus/unprompted --mode during
```

---

## CLI, GitHub Action & MCP Gates

Seluruh alat verifikasi berjalan *offline* di atas Node.js `>= 20` bawaan tanpa dependensi eksternal:

```bash
# 1. Slop Linter 22 aturan lintas-domain (UI, SVG, copy, a11y, mobile & kode sumber):
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted audit ./src --gate

# 2. Generator, Validator & Ekstraktor DESIGN.md:
npx github:mocasus/unprompted init-design --preset editorial-paper --with-tokens
npx github:mocasus/unprompted validate-design ./DESIGN.md
npx github:mocasus/unprompted extract-design ./referensi.html

# 3. Kalkulator Kontras WCAG 2.2 + Penyaran Warna Hex Aksesibel Otomatis:
npx github:mocasus/unprompted contrast --fg "#78736b" --bg "#f7f5f0"

# 4. Pasang Git pre-commit gate atau cek kesehatan workspace:
npx github:mocasus/unprompted init-hook
npx github:mocasus/unprompted doctor
```

### GitHub Actions Gate (`action.yml`)

Pasang langsung ke workflow CI repository mana pun untuk menahan PR yang masih mengandung *AI slop*:

```yaml
- uses: mocasus/unprompted@v2.2.0
  with:
    path: ./src
    strict: "true"
```

### Model Context Protocol (MCP) Server

Dilengkapi manifest `server.json`, `smithery.yaml`, dan `glama.json` yang mengekspos `unprompted_audit`, `unprompted_contrast`, `unprompted_validate_design`, dan `unprompted_init_design`:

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

Baca [CONTRIBUTING.md](CONTRIBUTING.md) dan [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Lisensi MIT: [LICENSE](LICENSE).

<hr>

<p align="center"><em>“unprompted membersihkan klise statistik AI dari UI, tulisan, dan kodemu.<br>
Karakter desain yang berkelas lahir dari <code>DESIGN.md</code>—dan sudut pandangmu sendiri.”</em></p>
