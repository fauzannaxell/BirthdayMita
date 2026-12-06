/**
 * KONFIGURASI WEBSITE ULANG TAHUN
 * Kamu bisa dengan mudah mengubah teks, nama, foto, dan pesan di sini!
 */

const CONFIG = {
  // Nama panggilan pacar yang akan tampil
  girlfriendName: "Mita",
  girlfriendNickname: "Sayang / Cantik",

  // Nama kamu
  boyfriendName: "Fauzan",

  // Tanggal Ulang Tahun (Format: YYYY-MM-DD atau teks bebas)
  birthdayDate: "13 Desember 2026",

  // Usia atau teks penanda (contoh: "21", "22", atau "Spesial")
  ageBadge: "Happy Birthday! ✨",

  // Nomor WhatsApp kamu (format internasional tanpa tanda +, contoh: 6288245925272)
  // Ini untuk tombol "Kirim Pesan ke Mas Fauzan di WhatsApp"
  whatsappNumber: "088245925272",

  // Musik Latar Belakang (BGM)
  // website memiliki built-in synthesizer nada romantis otomatis (Web Audio API)
  // Jika kamu punya file lagu MP3 sendiri, masukkan ke folder "assets/audio/lagu.mp3"
  music: {
    title: "Happy Birthday ♫",
    artist: "A Special Song For You",
    customAudioPath: "assets/audio/ultahh.mp3" // Ganti bila ada file lagu mp3 lokal
  },

  // Foto-foto Kenangan (Polaroid Gallery)
  // Keterangan disesuaikan dengan momen dan aktivitas di dalam setiap foto asli!
  photos: [
    {
      src: "assets/images/selfie_berdua.avif",
      date: "Sweet Selfie"
    },
    {
      src: "assets/images/bromo.avif",
      date: "Trip to Bromo"
    },
    {
      src: "assets/images/photobooth_snapbox.avif",
      date: "Snapobox Memories"
    },
    {
      src: "assets/images/cafe_pink.avif",
      date: "Pinky Girl"
    },
    {
      src: "assets/images/mita_pink_sweater.avif",
      date: "My Favorite Smile"
    },
    {
      src: "assets/images/photobooth_beautyplus.avif",
      date: "BeautyPlus Photobooth"
    },
    {
      src: "assets/images/kebaya_rawr.jpg",
      date: "Rawrrr"
    },
    {
      src: "assets/images/kebaya_full.avif",
      date: "Orang Imupp"
    },
    {
      src: "assets/images/melet_kacamata.avif",
      date: "Candid Gemaccc"
    },
    {
      src: "assets/images/mukena_pink.webp",
      date: "Meh Pukul Meh"
    },
    {
      src: "assets/images/sleep_call.avif",
      date: "Wayah Mlongo Rekk"
    }
  ],

  // 6 Alasan Kenapa Kamu Begitu Spesial (Interactive Reveal Cards)
  reasons: [
    {
      icon: "heart",
      title: "Orang Imup",
      desc: "Nggak ada yang lebih menenangkan selain ngelihat kamu senyum tulus dan bahagia."
    },
    {
      icon: "sparkles",
      title: "Perhatian Kecilmu",
      desc: "Caramu memperhatikan hal-hal kecil bikin aku selalu ngerasa dihargai dan disayang."
    },
    {
      icon: "home",
      title: "Tempat Paling Nyaman",
      desc: "Di tengah padat dan capeknya dunia luar, ngobrol sama kamu selalu jadi tempat pulang ternyaman."
    },
    {
      icon: "sun",
      title: "Tawa yang Menular",
      desc: "Suara tawamu dan yapping random kamu yang selalu bisa bikin hariku berwarna."
    },
    {
      icon: "shield",
      title: "Kesabaranmu",
      desc: "Makasih udah selalu sabar dan ngertiin aku dalam segala kondisi."
    },
    {
      icon: "crown",
      title: "Apa Adanya Kamu",
      desc: "Kamu nggak perlu jadi orang lain. Kamu yang sekarang adalah orang terbaik yang pernah ada di hidupku."
    }
  ],

  // Isi Surat Cinta Digital
  letter: {
    greeting: "Haii Sayangkuuu,",
    paragraphs: [
      "Selamat ulang tahun yaa perempuan favoritku! Di hari yang sangat spesial ini, aku cuma mengucapkan terima kasih yang sebesar-besarnya karena kamu sudah hadir di hidupku.",
      "Melihat caramu tersenyum, mendengar ceritamu setiap hari, dan berjalan berdampingan sama kamu adalah salah satu anugerah terindah yang selalu aku syukuri.",
      "Semoga di usiamu yang baru ini, kamu selalu diberikan kesehatan, kelancaran dalam segala urusan dan cita-citamu, serta dikelilingi orang baik dan juga kebahagiaan yang nggak ada habisnya.",
      "Jangan pernah merasa sendirian yaa, karena ada aku yang akan selalu siap mendengarkan, mendukung, dan ada di samping kamu.",
      "Sekali lagi, Happy Birthday Sayangg! I love you so much, today, tomorrow, and always. ❤️"
    ],
    closing: "Dengan segenap rasa sayang,",
    sender: "Tengill"
  }
};
