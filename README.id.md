# unprompted (Bahasa Indonesia)

> **Buat desain website hasil AI terlihat digarap manusia secara terarah—bukan seperti hasil *prompt* instan.**
>
> Kit Universal *Anti-Slop Web Design* berisi Skill, Rules, Reference Tokens, dan Linter UI Otomatis untuk semua AI Coding Agent.

[**English**](./README.md) | [**Bahasa Indonesia**](./README.id.md)

---

## Masalah Utama: Kenapa Website Buatan AI Terlihat Seragam ("AI Slop")?

Saat meminta AI membuat *landing page* atau aplikasi web tanpa batasan desain yang tegas, model bahasa hampir selalu jatuh ke pola rata-rata yang sama:
- Gradasi neon ungu-biru-pink (`from-indigo-500 via-purple-500 to-pink-500`) dan bola cahaya blur (`blur-3xl`) melayang di belakang *hero*.
- Pola seragam: `[✨ Pill Badge] -> [Judul H1 Gradasi Tengah] -> [2 Tombol Tengah] -> [3 Kartu Ikon Rounded-2xl Berbayang Tebal]`.
- Penggunaan satu font `Inter` seragam tanpa *optical letter-spacing*, ditambah efek membal `transition-all hover:scale-105` di semua kartu.
- *Copywriting* klise penuh basa-basi: *"Supercharge your workflow"*, *"Unlock the power of..."*, *"Seamlessly integrate"*, serta taburan emoji (`🚀`, `⚡`, `🔥`).

**`unprompted`** memperbaiki masalah ini langsung dari sistem kerja AI melalui **5-Phase Craft Protocol**, **Manifesto Pola Terlarang**, **Token Warna OKLCH & Layout Editorial Siap Pakai**, serta **Slop Linter Otomatis (`slop-audit.mjs`)** yang memeriksa kode UI sebelum AI menyelesaikan tugasnya.

> **Catatan Bahasa**: Seluruh instruksi internal untuk AI (`SKILL.md`, `AGENTS.md`, `references/`) ditulis dalam Bahasa Inggris presisi tinggi agar dipatuhi maksimal oleh semua LLM, namun **kamu tetap bebas memberi perintah (*prompt*) dalam Bahasa Indonesia seperti biasa**.

---

## Dukungan Ekosistem AI / Agent

Mengikuti standar terbuka [`agentskills.io`](https://agentskills.io) (*progressive disclosure*) sekaligus menyediakan adapter aturan bawaan untuk:

| Agent / Editor | Integrasi yang Disediakan |
| :--- | :--- |
| **Google Antigravity** | `.agents/skills/unprompted/` + `GEMINI.md` / `AGENTS.md` |
| **Hermes Agent** | `~/.hermes/skills/design/unprompted/` (standar `agentskills.io`) |
| **OpenClaw** | `~/.openclaw/skills/unprompted/`, fragmen `AGENTS.md` + `SOUL.md`, `.clawhubignore` |
| **Claude Code** | `.claude/skills/unprompted/` + `CLAUDE.md` |
| **OpenAI Codex** | `.agents/skills/unprompted/` / `~/.codex/skills/unprompted/` + `AGENTS.md` |
| **Cursor** | `.cursor/rules/unprompted.mdc` (aktif otomatis pada file frontend) |
| **GitHub Copilot** | `.github/copilot-instructions.md` |
| **Windsurf / Cline / Kiro / Trae** | `.windsurfrules`, `.clinerules`, `.kiro/steering/`, `.trae/rules/` |

---

## Cara Pakai Cepat

### Opsi 1 — Install via `npx skills`
```bash
npx skills add mocasus/unprompted
```

### Opsi 2 — Universal Installer (Per Proyek atau Global di Komputer)
Clone repo ini lalu pasang ke **proyek web tertentu** atau **secara global** agar semua agent di komputermu otomatis memakainya:

```bash
git clone https://github.com/mocasus/unprompted.git
cd unprompted

# Pasang secara GLOBAL ke Antigravity, Hermes Agent, OpenClaw, Claude Code, dan Codex:
node scripts/install.mjs --global

# Atau pasang ke folder proyek web tertentu (sekalian menyalin tokens.css):
node scripts/install.mjs --target /path/ke/proyek-web --with-tokens

# Atau pilih agent tertentu saja:
node scripts/install.mjs --target /path/ke/proyek-web --agents antigravity,hermes,openclaw,cursor
```

### Opsi 3 — Integrasi Penuh OpenClaw (`SOUL.md` + `AGENTS.md`)
Selain memasang skill via `--global`, kamu bisa menambahkan selera estetika `unprompted` ke kepribadian utama OpenClaw:
```bash
cat adapters/openclaw/SOUL.fragment.md >> ~/.openclaw/workspace/SOUL.md
cat adapters/openclaw/AGENTS.fragment.md >> ~/.openclaw/workspace/AGENTS.md
```

---

## Slop Linter Otomatis (`slop-audit.mjs`)

Jalankan pemindai kode UI (tanpa `npm install` apa pun, murni Node.js bawaan) pada file atau folder `.html`, `.css`, `.scss`, `.jsx`, `.tsx`, `.vue`, `.svelte`, atau `.astro`:

```bash
# Laporan lengkap + Skor Kualitas UI (0–100, Grade A–F)
node skills/unprompted/scripts/slop-audit.mjs ./src

# Mode ketat (gagal jika ada warning maupun error)
node skills/unprompted/scripts/slop-audit.mjs ./src --strict

# Output JSON untuk pipeline CI atau dibaca otomatis oleh AI Agent
node skills/unprompted/scripts/slop-audit.mjs ./src --json
```

### Daftar Deteksi `slop-audit`
- **`SLOP-COL-001` / `002` / `003`**: Gradasi ungu-indigo-pink khas AI, warna hex default `#6366f1`/`#8b5cf6`, dan teks judul gradasi pelangi (`bg-clip-text text-transparent`).
- **`SLOP-VIS-001` / `002`**: Bola cahaya dekoratif `blur-3xl` dan tumpukan `backdrop-blur` (*glassmorphism*) berlebihan.
- **`SLOP-LAY-001`**: Sindrom *card-prison* (pengulangan kotak `rounded-2xl/3xl` + `shadow-lg/xl` berkali-kali dalam satu tampilan).
- **`SLOP-TYP-001`**: Judul ukuran besar (`text-5xl` ke atas) tanpa *optical tracking* rapat (`tracking-tight`).
- **`SLOP-MOT-001` / `002`**: Penggunaan `transition-all` yang memberatkan *layout* serta efek membal `hover:scale-105` pada kartu.
- **`SLOP-CPY-001` / `002` / `003`**: Kalimat promosi klise khas AI (*"Supercharge"*, *"Unlock the power"*, *"Seamlessly"*), spam emoji (`✨`, `🚀`, `⚡`, `🔥`), serta teks *placeholder* mentah (`Lorem ipsum`, `Acme Corp`, `John Doe`).

Jika ada satu baris yang memang sengaja memakai pola tersebut atas permintaan desain khusus, tambahkan komentar `/* slop-audit-ignore */` atau `<!-- slop-audit-ignore -->`.

---

## Menjalankan Pengujian Otomatis

```bash
npm test
```

## Lisensi

MIT © [mocasus](https://github.com/mocasus)
