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
    title: "Romantic Melody ♫",
    artist: "A Special Song For You",
    customAudioPath: "assets/audio/lagu.mp3" // Ganti bila ada file lagu mp3 lokal
  },

  // Foto-foto Kenangan (Polaroid Gallery)
  // Keterangan disesuaikan dengan momen dan aktivitas di dalam setiap foto asli!
  photos: [
    {
      src: "assets/images/selfie_berdua.jpg",
      caption: "Selfie gemas kita berdua 🥰 Nggak pernah bosen pasang pose konyol bareng kamu yang selalu manis.",
      date: "Sweet Selfie"
    },
    {
      src: "assets/images/bromo.jpg",
      caption: "Bidadariku waktu liburan di Bromo 🏔️✨ Pemandangannya megah, tapi tetep kamu yang paling menawan di mataku.",
      date: "Trip to Bromo"
    },
    {
      src: "assets/images/photobooth_snapbox.png",
      caption: "Snapobox date kita yang seru banget! Dari gaya sok cool sampai pose teriak konyol bareng 🏠💕",
      date: "Snapobox Memories"
    },
    {
      src: "assets/images/cafe_pink.jpg",
      caption: "Kulineran date sama si cantik serba pink 🌸 Senyum manis kamu selalu bikin suasana jadi seribu kali lebih hangat.",
      date: "Cafe Date"
    },
    {
      src: "assets/images/mita_pink_sweater.jpg",
      caption: "Salah satu foto tercantik favoritku! Anggun, manis, dan senyumannya selalu bikin hati langsung adem 🌷",
      date: "My Favorite Smile"
    },
    {
      src: "assets/images/photobooth_beautyplus.png",
      caption: "Photobooth date BeautyPlus bareng kamu 📸 Selalu seru dan nggak pernah kehabisan gaya kalau sama kamu!",
      date: "BeautyPlus Photobooth"
    },
    {
      src: "assets/images/kebaya_rawr.jpg",
      caption: "Pose 'rawr' gemas kamu waktu pakai kebaya biru 💙 Selalu cantik dan lucu apa adanya!",
      date: "Kebaya Biru Cantik"
    },
    {
      src: "assets/images/kebaya_full.jpg",
      caption: "Penampilan anggun kamu berkebaya biru dan kain batik 🌷 Bener-bener memesona luar biasa.",
      date: "Anggun & Menawan"
    },
    {
      src: "assets/images/melet_kacamata.jpg",
      caption: "Pose melet gemas pakai kacamata 😜 Kelucuan alami kamu yang selalu sukses bikin kangen berat.",
      date: "Candid Gemas"
    },
    {
      src: "assets/images/mukena_pink.webp",
      caption: "Mode gemas di rumah pakai mukena pink kesayangan 🥊 Tetap lucu dan imut banget walaupun lagi random!",
      date: "Home Sweet Home"
    },
    {
      src: "assets/images/sleep_call.jpg",
      caption: "Sleep call malam kita 💤 Pemandangan paling tenang dan damai waktu nemenin kamu tidur lelap.",
      date: "Sleep Call Malam"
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
