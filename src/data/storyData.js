/**
 * ============================================================================
 * PUSAT DATA BUKU CERITA INTERAKTIF (storyData.js)
 * Khusus untuk: Siti Nur Aisyah (23 Desember)
 * ============================================================================
 *
 * PANDUAN SINGKAT:
 * 1. Taruh foto di:        public/media/photos/
 * 2. Taruh video & poster: public/media/videos/
 * 3. Taruh lagu & VN:      public/media/audio/
 * 4. Kamu bisa ubah PIN, judul lagu, foto, video, dan nomor WhatsApp di bawah ini.
 * ============================================================================
 */

export const storyData = {
  meta: {
    siteTitle: 'Untuk Siti Nur Aisyah — 23 Desember',
    recipientName: 'Siti Nur Aisyah',
  },

  // ==========================================================================
  // HALAMAN 0: SAMPUL BUKU & GERBANG PIN
  // ==========================================================================
  cover: {
    eyebrow: 'Happy Birthday',
    title: 'My Siti Nur Aisyah',
    dateText: '23 Desember',
    soundHint: 'Nyalain suara HP-nya dulu ya, Sayang',
    tapHint: 'Ketuk hati ini ya, Sayang',
    // PIN 6 digit: 231204 (23 Desember 2004)
    correctPin: '231204',
    pinPrompt: 'Tanggal lahir kamu berapa hayo?',
    wrongPinMessages: [
      'Ih masa tanggal lahir sendiri lupa sih?',
      'Pelan-pelan coba diingat lagi ya cantik',
      'Salah tuh, coba cek lagi dua angka belakangnya',
    ],
  },

  // ==========================================================================
  // HALAMAN 1: LEMBAR PENGANTAR (PROLOG) + PIRINGAN HITAM
  // ==========================================================================
  prolog: {
    musicLabel: 'Lagu Kita',
    chapterLabel: 'Ucapan',
    vinylPrompt:
      'putar lagunya dulu sayang biar romantis nya kerasa, semoga kamu suka dengan lagunya yaaaa,.....',
    audio: {
      src: '/media/audio/lagu-1-prolog.mp3',
      youtubeId: 'OErndIcI8gE',
      title: 'Alamak',
      artist: 'Rizky Febian & Adrian Khalif',
    },
    paragraphs: [
      'Dari awal tahun kita bertemu 2019 bukanlah waktu yang singkat melainkan waktu yang sangat panjang sampai saat ini 2026 telah kita lalui bersama.',
      'makasi ya udah hadir di hidup aku semoga kamu panjang umur dan sehat selalu sayang. ohhhhh satu lagiii semoga kita juga bisa sampai menikah, semoga kamu suka yaaaaa <3',
    ],
    nextButtonText: 'Buka Halaman Berikutnya',
  },

  // ==========================================================================
  // HALAMAN 3: BAB 1 — FOTO-FOTO KITA (15 KENANGAN / 18 FOTO DENGAN PART)
  // ==========================================================================
  chapter1: {
    chapterLabel: 'Bab I',
    title: 'Foto-Foto Kita',
    intro: 'Kumpulan momen manis yang sempat kita abadikan bareng—tiap dilihat lagi, rasanya selalu jatuh cinta lagi sama kamu.',
    audio: {
      src: '/media/audio/lagu-2-bab1.mp3',
      title: 'Lagu Bab I',
    },
    photos: [
      {
        src: '/media/photos/01-kebun-mawar.webp',
        date: 'Kebun Mawar',
        badge: '#01',
        caption:
          'Waktu kita berdua di Kebun Mawar, pakai baju kembaran warna krem dan kamu waktu itu pose manyun gemes banget di depan kamera sementara aku di belakang cuma ikut gaya seadanya.',
      },
      {
        src: '/media/photos/02-1-otw-pantai.webp',
        date: 'OTW Pantai',
        badge: '#02 · Part 1',
        partGroup: 'Menuju Pantai',
        caption:
          'Waktu kita berdua lagi OTW ke pantai lewat kebun teh, dan kamu waktu itu semangat banget selfie dari atas motor sambil senyum manis dari balik helm.',
      },
      {
        src: '/media/photos/02-2-pantai.webp',
        date: 'Di Pantai',
        badge: '#02 · Part 2',
        isPartContinuation: true,
        caption:
          'Sampai di pantai, panas-panasan tetap kompak pakai kacamata hitam—dan kamu waktu itu langsung pose gemes lagi yang selalu bikin aku senyum tiap lihat fotonya.',
      },
      {
        src: '/media/photos/03-1-bioskop.webp',
        date: 'Bioskop',
        badge: '#03 · Part 1',
        partGroup: 'Ngedate di Bioskop',
        caption:
          'Waktu kita berdua di bioskop, sama-sama pakai baju nuansa putih—dan kamu waktu itu langsung ngajak mirror selfie dulu sebelum masuk studio.',
      },
      {
        src: '/media/photos/03-2-bioskop.webp',
        date: 'Dalam Studio Bioskop',
        badge: '#03 · Part 2',
        isPartContinuation: true,
        caption:
          'Pas udah duduk di kursi merah bioskop, dan kamu waktu itu nyender manis sambil topang dagu—jujur fokusku malah lebih sering ke kamu daripada ke layarnya.',
      },
      {
        src: '/media/photos/04-1-cipta-bela.webp',
        date: 'Cipta Bela',
        badge: '#04 · Part 1',
        partGroup: 'Berenang di Cipta Bela',
        caption:
          'Waktu kita berdua berenang di Cipta Bela, dan kamu waktu itu nyandar di pinggir kolam sambil kita saling tatap—salah satu foto paling tenang yang paling aku suka.',
      },
      {
        src: '/media/photos/04-2-cipta-bela.webp',
        date: 'Cipta Bela',
        badge: '#04 · Part 2',
        isPartContinuation: true,
        caption:
          'Masih di Cipta Bela pas rambut udah basah semua, dan kamu waktu itu pakai kaos merah malah ngisengin pegang dagu aku sambil pasang muka lucu.',
      },
      {
        src: '/media/photos/05-foto-studio.webp',
        date: 'Foto Studio',
        badge: '#05',
        caption:
          'Waktu kita berdua foto studio berpose nyender punggung, dan kamu waktu itu tampil kece banget pakai kacamata hitam—rasanya pengen punya banyak foto studio lagi sama kamu.',
      },
      {
        src: '/media/photos/06-curug.webp',
        date: 'Curug',
        badge: '#06',
        caption:
          'Waktu kita berdua main ke curug pakai baju serba hitam, duduk bareng di atas batu depan air terjun—dinginnya air langsung kalah sama hangatnya duduk di sebelah kamu.',
      },
      {
        src: '/media/photos/07-olahraga.webp',
        date: 'Olahraga Pagi',
        badge: '#07',
        caption:
          'Waktu kita berdua olahraga pagi, dan kamu waktu itu pakai jaket pink sambil pose peace—capeknya langsung hilang tiap lihat senyum segarnya kamu.',
      },
      {
        src: '/media/photos/08-foto-studio.webp',
        date: 'Foto Studio',
        badge: '#08',
        caption:
          'Waktu kita berdua di foto studio pakai kacamata putih kembaran, dan kamu waktu itu nyender di bahu aku sementara tanganku ngusap kepala kamu—nyaman banget.',
      },
      {
        src: '/media/photos/09-dirumah.webp',
        date: 'Di Rumah',
        badge: '#09',
        caption:
          'Waktu kita berdua santai di rumah, iseng main filter topi pink bareng—dan kamu waktu itu melet lucu banget yang selalu sukses bikin aku ketawa.',
      },
      {
        src: '/media/photos/10-dirumah.webp',
        date: 'Di Rumah',
        badge: '#10',
        caption:
          'Masih di rumah, momen sederhana pas kamu nyenderin kepala di bahu aku sambil senyum tenang—nggak perlu ke mana-mana, cukup ada kamu aja udah paling betah.',
      },
      {
        src: '/media/photos/11-perum-hafidz.webp',
        date: 'Perum Hafidz',
        badge: '#11',
        caption:
          'Waktu kita berdua jalan malam di Perum Hafidz, dan kamu waktu itu nyender di pundak sambil meluk erat pinggang aku—rasa amannya masih kerasa sampai sekarang.',
      },
      {
        src: '/media/photos/12-mewarnai-di-pameran.webp',
        date: 'Mewarnai di Pameran',
        badge: '#12',
        caption:
          'Waktu kita berdua di pameran pasar malam, duduk di kursi kecil sibuk mewarnai gambar bareng—hal sesimpel ini aja bareng kamu rasanya selalu seru banget.',
      },
      {
        src: '/media/photos/13-garland.webp',
        date: 'Garland',
        badge: '#13',
        caption:
          'Waktu kita berdua di Garland dengan pemandangan gunung di belakang, dan kamu waktu itu pose gemes ke arah aku sementara tanganku ngerangkul kamu—cantik banget, Sayang.',
      },
      {
        src: '/media/photos/14-waktu-kkn.webp',
        date: 'Waktu KKN',
        badge: '#14',
        caption:
          'Waktu kita ketemu pas aku lagi KKN masih pakai baju kerja biru, dan kamu waktu itu ngajak bercanda pasang gaya tinju kecil sambil kita saling tatap—rindu banget momen ini.',
      },
      {
        src: '/media/photos/15-boneka.webp',
        date: 'Boneka & Cokelat',
        badge: '#15',
        caption:
          'Boneka gurita pink lucu sama cokelat SilverQueen ini—kecil sih, tapi tiap lihat ini selalu keingat hal-hal manis yang pengen terus aku kasih buat bikin kamu senyum.',
      },
    ],
  },

  // ==========================================================================
  // HALAMAN 3: BAB 2 — HARI-HARI PALING SERU (GALERI POLAROID)
  // ==========================================================================
  chapter2: {
    chapterLabel: 'Bab II',
    title: 'Hari-Hari Paling Seru',
    intro: 'Kumpulan momen paling random, paling berisik, dan paling bikin aku bersyukur bisa bareng kamu.',
    audio: {
      src: '/media/audio/lagu-3-bab2.mp3',
      title: 'Lagu Bab II',
    },
    photos: [
      {
        src: '/media/photos/bab2-01.webp',
        date: 'Ketawa Lepas',
        caption: 'Rambut udah berantakan kena angin, tapi ini salah satu ketawa kamu yang paling aku suka.',
      },
      {
        src: '/media/photos/bab2-02.webp',
        date: 'Kulineran Berdua',
        caption: 'Ujung-ujungnya selalu kekenyangan tiap jalan sama kamu, tapi nggak pernah kapok.',
      },
      {
        src: '/media/photos/bab2-03.webp',
        date: 'Foto Iseng',
        caption: 'Pose nggak siap tapi tetap aja kelihatan gemes. Nggak mungkin nggak aku simpen.',
      },
      {
        src: '/media/photos/bab2-04.webp',
        date: 'Pergi Berdua',
        caption: 'Cuma butuh kamu, motor atau jalan kaki berdua, sama lagu yang muter pelan udah cukup banget.',
      },
      {
        src: '/media/photos/bab2-05.webp',
        date: 'Favorit Aku',
        caption: 'Tiap lihat foto ini aku selalu mikir, beruntung banget ya aku bisa dapetin kamu, Aisyah.',
      },
      // Tambahkan foto lainnya di bawah sini sesuai kebutuhan.
    ],
  },

  // ==========================================================================
  // HALAMAN 4: BAB 2 — VIDEO KENANGAN & CATATAN HAL KECIL
  // Musik latar otomatis berhenti saat masuk halaman ini.
  // ==========================================================================
  chapter3: {
    chapterLabel: 'Bab II',
    title: 'Satu Momen yang Bergerak',
    intro: 'Video kenangan kita.',
    audio: {
      src: '/media/audio/lagu-4-video.mp3',
      title: 'Lagu Bab II',
    },
    videos: [
      {
        src: '/media/videos/video-01.mp4',
        poster: '/media/videos/poster-01.webp',
        title: 'Momen Favorit Kita',
        caption: '',
      },
    ],
    notesTitle: 'Hal kecil yang aku suka dari kamu',
    reasons: [
      'Aku senang banget tiap lihat kamu senyum waktu bareng sama aku, apalagi pas lagi dapat makanan yang kamu pengen.',
      'Kebiasaan kamu yang suka cerita panjang lebar soal hari kamu, bahkan hal-hal kecil yang sepele—aku selalu suka dengerinnya.',
      'Meski kamu sering minta ini itu, justru hal-hal gemes kayak gitu yang malah bikin aku makin suka sama kamu.',
      'Kamu selalu bisa sabar ke aku. Aku bahagia banget kamu bisa begitu, meski aku juga tahu kok kadang kamu lagi capek banget.',
      'Kamu selalu nerima aku apa adanya dan mau terus berjuang bersama sama aku sampai sejauh ini.',
    ],
  },

  // ==========================================================================
  // HALAMAN 6: KLIMAKS 1 — TIUP LILIN & BUAT HARAPAN
  // ==========================================================================
  candlePage: {
    chapterLabel: 'Tiup Lilin',
    title: 'Make a Wish Dulu, Sayang',
    audio: {
      src: '/media/audio/lagu-6-lilin.mp3',
      youtubeId: 'WN8jJWBXSRg',
      startSeconds: 3,
      volume: 100,
      title: 'Selamat Ulang Tahun',
      artist: 'Jamrud',
    },
    instruction:
      'Pejamin mata sebentar, minta satu doa paling baik buat kamu di umur yang baru ini, habis itu tiup lilinnya ya.',
    holdButtonText: 'Tahan buat Tiup Lilin',
    micButtonText: 'Atau tiup lewat mikrofon HP',
    micListeningText: 'Coba tiup ke arah mikrofon HP-nya ya...',
    wishGrantedTitle: 'Selamat Ulang Tahun, Sayang',
    wishGrantedText:
      'Aamiin. Semoga semua hal baik yang barusan kamu doain pelan-pelan kejadian satu per satu ya.',
    nextButtonText: 'Buka Surat dari Aku',
  },

  // ==========================================================================
  // HALAMAN 7: KLIMAKS 2 — AMPLOP SEGEL LILIN + SURAT & VOICE NOTE
  // ==========================================================================
  letterPage: {
    chapterLabel: 'Surat buat Kamu',
    envelopePrompt: 'Ketuk segel lilinnya buat buka surat',
    // Null agar lagu "Selamat Ulang Tahun - Jamrud" lanjut mengalun ke Surat (bisa diisi lagu lain kapan saja)
    audio: null,
    voiceNote: {
      src: '/media/audio/voice-note.mp3',
      label: 'Dengerin suaraku dulu sambil baca ya',
      durationHint: 'Voice Note',
    },
    salutation: 'Untuk Siti Nur Aisyah,',
    paragraphs: [
      'Selamat ulang tahun ya, Sayang. Makasih udah bertahan sampai hari ini, udah tumbuh jadi pribadi yang hangat banget, dan udah mau jalan bareng aku sejauh ini.',
      'Aku tahu nggak semua hari kamu gampang. Kadang kamu capek, kadang ada banyak hal yang bikin pikiranmu penuh. Tapi aku mau kamu ingat, sekarang kamu nggak sendirian lagi. Kalau lagi berat, bagi aja ceritanya ke aku.',
      'Di tanggal 23 Desember ini, doa aku sederhana: semoga kamu selalu sehat, hatinya selalu dijaga biar tenang terus, makin banyak hal baik yang datang ke kamu, dan semoga di ulang tahunmu tahun depan dan seterusnya, aku masih tetap orang yang nemenin kamu tiup lilin.',
    ],
    closing: 'Dari orang yang selalu sayang kamu ♡',
    signature: '',
  },

  // ==========================================================================
  // HALAMAN 8: SAMPUL BELAKANG — PENUTUP & WHATSAPP
  // ==========================================================================
  backCover: {
    chapterLabel: 'Penutup',
    title: 'Makasih Udah Baca Sampai Sini',
    closingLine:
      'Sekali lagi selamat ulang tahun ya, Sayang. Tahun depan dan tahun-tahun setelahnya, kita rayain bareng lagi.',
    noteLabel:
      'langsung aja ketik disini sayang kalau mau balesan atau ada kata kata yang mau kamu ucapin',
    notePlaceholder: 'Tulis apa aja buat aku di sini...',
    // Nomor WhatsApp tujuan: 089507777975 (format internasional 6289507777975)
    whatsappNumber: '6289507777975',
    defaultWhatsappMessage:
      'Sayang, aku udah selesai baca semuanya! Makasih banyak ya udah bikin ini ❤️',
    sendButtonText: 'Kirim ke WhatsApp Aku',
    replayButtonText: 'Baca Lagi dari Awal',
  },
};
