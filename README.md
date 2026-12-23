# Buku Cerita Interaktif Ulang Tahun

Website ulang tahun romantis berbentuk **Buku Cerita Interaktif** yang dirancang khusus untuk layar HP (**iPhone Safari & Android Chrome**), terkunci dalam satu layar penuh (`100dvh`), dan siap di-deploy ke **Netlify**.

---

## 1. Cara Menaruh File Foto, Video, Lagu, dan Voice Note

Seluruh aset media diletakkan di dalam folder `public/media/`:

```text
public/media/
├── photos/     -> Semua foto polaroid Bab 1 & Bab 2 (.webp / .jpg)
├── videos/     -> Video kenangan (.mp4) dan thumbnail poster (.webp / .jpg)
└── audio/      -> Lagu latar tiap halaman (.mp3) dan voice-note.mp3
```

### Rekomendasi Format Agar Ringan di HP (4G/5G):
- **Foto (`public/media/photos/`)**: Gunakan format `.webp` atau `.jpg` dengan lebar sekitar `1080px–1280px` (ukuran file ~100–300 KB per foto).
- **Video (`public/media/videos/`)**: Gunakan format `.mp4` (codec video **H.264**, audio **AAC**) agar bisa diputar mulus di iPhone Safari tanpa layar penuh paksa. Jangan lupa siapkan gambar thumbnail `poster-01.webp` untuk setiap video.
- **Audio & Voice Note (`public/media/audio/`)**: Gunakan format `.mp3` (`128–192 kbps`).
  - Daftar nama file default:
    - `lagu-1-prolog.mp3` (Halaman 1)
    - `lagu-2-bab1.mp3` (Halaman 2)
    - `lagu-3-bab2.mp3` (Halaman 3)
    - `lagu-4-video.mp3` (Halaman 4)
    - `lagu-5-alasan.mp3` (Halaman 5)
    - `lagu-6-lilin.mp3` (Halaman 6)
    - `lagu-7-surat.mp3` (Halaman 7 & 8 — opsional, bisa set `null` di `storyData.js` jika ingin melanjutkan lagu Halaman 6)
    - `voice-note.mp3` (Rekaman suara asli di halaman surat)

---

## 2. Cara Mengedit Konten di `src/data/storyData.js`

Buka file [`src/data/storyData.js`](src/data/storyData.js). Semua teks, PIN, daftar foto, daftar video, judul lagu, isi surat, dan nomor WhatsApp ada di sana:

1. **PIN & Sampul (`cover`)**:
   - Ubah `correctPin` ke 6 digit tanggal spesial kalian (contoh: `'231201'`).
   - Isi `title`, `subtitle`, dan pesan salah PIN di `wrongPinMessages`.
2. **Menambah Foto (`chapter1.photos` & `chapter2.photos`)**:
   - Tambahkan objek baru ke dalam array `photos` (bisa 20, 30, atau 50+ foto):
     ```js
     {
       src: '/media/photos/bab1-06.webp',
       date: '15 Juni 2024 • Yogyakarta',
       caption: 'Cerita singkat di balik foto ini...',
     }
     ```
3. **Menambah Video (`chapter3.videos`)**:
   - Tambahkan objek baru ke dalam array `videos`:
     ```js
     {
       src: '/media/videos/video-04.mp4',
       poster: '/media/videos/poster-04.webp',
       title: 'Judul Video',
       caption: 'Cerita singkat video...',
     }
     ```
4. **Surat & Voice Note (`letterPage`)**:
   - Isi `salutation`, `paragraphs`, `closing`, dan `signature`.
5. **WhatsApp (`backCover`)**:
   - Isi `whatsappNumber` dengan format kode negara tanpa `+` atau `0` di depan (contoh: `'6281234567890'`).

---

## 3. Cara Build & Deploy ke Netlify (Drag & Drop)

1. Jalankan instalasi (cukup sekali jika belum):
   ```bash
   npm install
   ```
2. Untuk melihat pratinjau lokal di komputer / HP:
   ```bash
   npm run dev
   ```
3. Untuk membuat file produksi siap upload:
   ```bash
   npm run build
   ```
   Perintah ini akan menghasilkan folder **`dist/`** yang sudah berisi seluruh website dan aset di `public/media/`.
4. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop), lalu **drag & drop folder `dist/`** ke area upload. Dalam beberapa detik website buku ceritamu langsung online dan siap dibagikan!
   *(File `netlify.toml` sudah disertakan jika kamu ingin deploy via GitHub).*
