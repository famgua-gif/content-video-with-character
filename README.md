# content-video-with-character

Skill untuk membuat video konten dengan karakter presenter (maskot) yang menjelaskan topik: fakta game, rekap update game, explainer, untuk TikTok / IG Reels / YouTube Shorts / YouTube landscape.

Karakter tampil sebagai PNG transparan di atas background bergerak, dengan popup objek, info rail di samping, chip kesimpulan, dan subtitle **Pop Kata** per kata.

## Isi repo

| File | Isi |
|---|---|
| `SKILL.md` | Spesifikasi lengkap: 5 pilihan setup pertama kali, format terkunci (zona, ukuran, animasi), pipeline produksi, dan 14 aturan **Mistakes — DO NOT repeat** |
| `assets/layouts/` | 8 gambar contoh layout + `semua-layout-contact-sheet.png` |
| `references/production-checklist.md` | Checklist setup (sekali) dan checklist produksi + QA per video |
| `templates/remotion-components.jsx` | Komponen Remotion siap pakai: `Caption` (Pop Kata), `Title`, `PhotoCard`, `Rail` (info rail), `Conclusion`, `Presenter` (goyang idle), plus contoh komposisi `DdsDec` |
| `examples/bocoran-update-dds-desember-natal.mp4` | Contoh hasil: rekap bocoran update DDS Desember (Natal), 61 dtk, 720×1280, 30 fps |
| `README.md` | Dokumen ini |

## Alur setup pertama kali (5 pilihan, ditanya berurutan)

```mermaid
flowchart TD
  A[Skill dipanggil pertama kali] --> B["1. Install 5 skill pendukung?<br/>manim · explainer-video · motion-skills · claude-remotion · hyperframes"]
  B -->|Ya| B1[Install + verifikasi<br/>lapor batas/akun/API key]
  B -->|Tidak| C
  B1 --> C["2. Pilih layout<br/>8 gambar contoh atau layout sendiri"]
  C --> D["3. Pilih ide konten<br/>topik · durasi · bahasa · CTA akhir"]
  D --> E["4. Voice over<br/>10 varian voice Muse / ElevenLabs / suara sendiri"]
  E --> F["5. Asset<br/>upload sendiri atau dicarikan dari internet"]
  F --> G[Ringkas format yang dikunci]
  G --> H{Buat sekarang?}
  H -->|Ya| I[Produksi end-to-end]
  H -->|Tidak| Z[Simpan preferensi, berhenti]
```

### 1. Install 5 skill pendukung?

| Skill | Gunanya |
|---|---|
| `adithya-s-k/manim_skill` | Animasi matematika/konsep (geometri, grafik, explainer). Butuh Python; MathTex butuh LaTeX |
| `iart-ai/explainer-video-skills` | Struktur explainer: script → storyboard → render, whiteboard, animasi diagram |
| `iart-ai/motion-skills` | Motion graphics: lower third, overlay caption, animasi chart, transisi, cursor besar |
| `haidrrrry/claude-remotion-skill` | Desain gerak Remotion (spring, stagger, kinetic type, count-up). Mesin render utama format ini |
| `heygen-com/hyperframes` | Render video HTML/CSS (chart/caption sebagai halaman web). Render lokal gratis; sebagian fitur butuh API key |

### 2. Layout (8 gambar di `assets/layouts/`)

| # | Layout | Resolusi | File |
|---|---|---|---|
| 1 | TikTok, presenter kiri | 1080×1920 | `layout-1-tiktok-presenter-kiri.png` |
| 2 | TikTok, presenter kanan | 1080×1920 | `layout-2-tiktok-presenter-kanan.png` |
| 3 | Instagram Reels | 1080×1920 | `layout-3-reels-ig.png` |
| 4 | Instagram portrait 4:5 | 1080×1350 | `layout-4-ig-portrait-4x5.png` |
| 5 | YouTube Shorts | 1080×1920 | `layout-5-yt-shorts.png` |
| 6 | Shorts chart mode | 1080×1920 | `layout-6-yt-shorts-chart.png` |
| 7 | YouTube landscape | 1920×1080 | `layout-7-youtube-landscape.png` |
| 8 | YouTube landscape chart mode | 1920×1080 | `layout-8-youtube-landscape-chart.png` |
| 9 | Layout sendiri | — | dijelaskan user, dibuatkan mockup dulu |

Default kalau ragu: layout 1 atau 2 (sisi presenter diganti tiap segmen). Desain di 720×1280, render scale 1.5 → 1080×1920.

### 3. Ide konten

Contoh yang ditawarkan: fakta/teori game (Roblox, Minecraft), rekap update game (item/kendaraan baru, event, hadiah, harga, kode redeem — gaya DDS/CDID), explainer, berita produk/update. Atau ide sendiri. Sekalian ditanya: topik, durasi (default 45–75 dtk vertikal), bahasa, CTA akhir.

### 4. Voice over

- **Voice Muse** — dibuatkan 10 varian voice membaca kalimat yang sama, user pilih satu, lalu dikunci (voice id + speed)
- **ElevenLabs** — hubungkan akun lewat alur kredensial aman (key tidak diminta di chat), info dulu soal kredit
- **Suara sendiri** — dikasih script rekaman per baris (satu baris per segmen, catatan timing/tekanan, ejaan nama/angka), caption disesuaikan ke audio yang dikembalikan

Narasi dibuat per baris segmen, bukan satu blok. Kalau TTS error, tunggu dan ulangi voice yang sama — tidak pindah voice diam-diam.

### 5. Asset

| Kategori | Keterangan |
|---|---|
| Pose karakter | PNG transparan, ideal 6–9 pose (tunjuk kiri/kanan, present, fakta, mikir, kaget, jempol, angkat bahu, tunjuk papan). Kalau digenerate: background hijau murni `#00FF00` lalu chroma-key |
| Foto/render objek | Foto asli atau render resmi subjek dari internet; bukan gambar CSS/AI |
| Video background | Gameplay/klip relevan, crop vertikal, blur + gelap tipis; ada risiko Content ID untuk klip orang lain |
| Soundboard/SFX | Efek singkat di punchline, pelan di bawah narasi (volume Remotion ±0.15–0.22) |
| Musik | Opsional, royalty-free, pelan |
| Font/ikon/logo | Font display tebal, ikon/logo asli bila menyebut brand/game |

Tiap asset dicek di contact sheet sebelum dipakai; sumber dikreditkan di upload package.

### Terakhir: "Buat sekarang?"

Format yang dikunci diringkas beberapa baris, lalu ditanya. Kalau ya → produksi end-to-end → file + upload package (judul, teks cover, caption/deskripsi, hashtag, pengingat label AI) → posting hanya setelah user approve versi itu.

## Format terkunci (ringkas)

```
┌────────────────────────────────┐
│  TITLE ZONE (judul / hook)     │  y45–215
├───────────────┬────────────────┤
│ INFO 1        │                │
│ INFO 2        │  OBJECT ZONE   │  y250–735
│ INFO 3        │  (foto/popup)  │
├───────────────┴────────────────┤
│ CHARACTER        CONCLUSION    │  y760–1078
│ (pojok kiri)     (kanan)       │
├────────────────────────────────┤
│ SUBTITLE POP KATA (maks 2 brs) │  y1100–1235
└────────────────────────────────┘
```

- **Object zone** selalu di sisi berlawanan presenter; sisi kosong diisi **info rail** (chip tahun/angka/harga/status, muncul satu-satu mengikuti narasi).
- **Presenter** pojok bawah, pose sesuai beat, sisi bergantian tiap segmen; idle = goyang lembut (bob + tilt) atau diam sesuai pilihan user.
- **Animasi** hanya saat enter/exit (±0.45 dtk fade/slide/scale); saat idle zona diam.
- **Pop Kata**: tiap kata dalam kotak gelap transparan, kata aktif membesar + kuning, chunk ±4 kata, maksimal 2 baris.
- **Chart mode**: kartu chart memenuhi object zone dengan bar animasi + count-up.
- **Struktur**: hook ≤3 dtk, satu beat visual per baris, tanpa intro channel/sapaan/like-bait, tutup dengan punchline/loop/pertanyaan + CTA. Klaim absurd soal orang/game dibingkai sebagai satire dengan fakta terverifikasi di bawahnya. Bedakan rilis vs bocoran/rumor; sebut kalau harga belum diumumkan.

## Alur produksi per video

```mermaid
flowchart LR
  A[Verifikasi fakta<br/>web search] --> B[Script<br/>hook ≤3 dtk · 1 beat per baris]
  B --> C[Voice per baris]
  C --> D[Ukur durasi<br/>susun timing segmen]
  D --> E[Source asset<br/>+ contact sheet check]
  E --> F[Storyboard<br/>objek lawan presenter · info rail]
  F --> G[Render still tiap beat<br/>inspect frame]
  G --> H[Full render<br/>H.264 CRF 21–23]
  H --> I[Loudnorm ≈ −14 LUFS]
  I --> J[File + upload package]
  J --> K{Approve?}
  K -->|Ya| L[Posting]
  K -->|Tidak| B
```

Catatan render Remotion: pakai `<Video>` untuk klip background, klip harus menutup durasi penuh atau di-loop, pakai headless-shell bila Chromium sistem gagal.

## Mistakes — DO NOT repeat (ringkasan 14 aturan)

1. Jangan hapus background putih dari art karakter — baju/putih mata jadi bolong. Generate di hijau murni `#00FF00`, chroma-key + despill.
2. Jangan pakai gambar CSS/AI sebagai pengganti subjek nyata — pakai foto/render asli dari internet. Gambar tangan hanya untuk scaffolding (diagram, bar, count-up).
3. Jangan pakai ilustrasi penuh sebagai visual utama — campur bukti asli + popup di atas background bergerak.
4. Jangan biarkan karakter menutupi objek, dan jangan biarkan sisi kosong — objek lawan presenter, sisi kosong = info rail.
5. Jangan kirim tanpa frame-check tiap segmen — ekstrak dan inspect frame tiap beat.
6. Jangan buat caption lebih dari 2 baris atau chunk kata besar — Pop Kata ±4 kata.
7. Jangan kencangkan soundboard — pelan di bawah narasi.
8. Jangan geterkan semua elemen — idle diam, animasi hanya enter/exit; idle karakter tanya dulu.
9. Jangan ngarang fakta — harga, diskon, tanggal rilis, views, revenue/RPM. Verifikasi dulu.
10. Jangan sebut foto referensi sebagai screenshot in-game — sebut apa adanya; kredit + warning Content ID.
11. Jangan pakai voice TTS default mainstream kalau diminta khas, dan jangan ganti voice diam-diam saat error.
12. Jangan posting/upload sebelum user approve versi itu.
13. Jangan tumpuk menu tak terjawab — satu pilihan sekali waktu.
14. Jangan janjikan tool/akun berfungsi sebelum diverifikasi — sebut batasnya bareng solusinya.

## Install

Salin folder ini ke direktori skills harness kamu, misalnya OpenCode:

```powershell
git clone https://github.com/famgua-gif/content-video-with-character "$HOME\.config\opencode\skills\content-video-with-character"
```

Untuk Muse / agent lain: jadikan `SKILL.md` sebagai skill atau system prompt, dan lampirkan folder `assets/` + `templates/` sesuai kebutuhan.

## Contoh hasil

`examples/bocoran-update-dds-desember-natal.mp4` — rekap bocoran update DDS Desember (tema Natal): Hando CBR1000RR 2018, Yahamax Mio Soul GT 2014, Isuzi D-Max polisi, rumor Vario Karbu limited, perubahan map & modif, CTA. 61 dtk, 720×1280, 30 fps, H.264 + AAC.
