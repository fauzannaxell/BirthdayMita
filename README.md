# Website Ulang Tahun Spesial untuk Mita 💖

Website ucapan ulang tahun interaktif, romantis, dan responsif (dioptimalkan khusus untuk layar Handphone / Smartphone).

---

## ✨ Fitur-Fitur Interaktif

1. **Kotak Kado Kejutan (The Surprise Box)**
   - Animasi kado berpita 3D interaktif.
   - Sekali ketuk, musik romantis langsung diputar & beralih ke kejutan berikutnya.

2. **Kue Ulang Tahun & Tiup Lilin Virtual (Make a Wish & Blow Candles) 🎂🕯️**
   - Kue bertingkat dengan lilin dan api animasi.
   - Pacar bisa berdoa dalam hati lalu **mengetuk lilin/kue untuk meniup apinya**.
   - Efek asap lilin, suara lonceng, serta **ledakan konfeti warna-warni** di layar!

3. **Galeri Foto Polaroid (Memory Lane) 📸**
   - Foto-foto kenangan asli ditampilkan dalam bingkai polaroid vintage dengan selotip washi tape.
   - **Mendukung gestur swipe layar sentuh HP (geser kiri/kanan)** untuk melihat foto berikutnya.

4. **6 Alasan Kenapa Kamu Begitu Spesial (Flip Cards) 💌**
   - 6 kartu interaktif yang bisa diketuk untuk membalik (3D flip) dan membaca alasan-alasan romantis.
   - Penghitung otomatis sampai semua kartu terbuka.

5. **Surat Cinta Digital (Love Letter) 📜**
   - Surat di atas kertas perkamen vintage berstempel lilin romantis.
   - Berisi doa, ungkapan terima kasih, dan harapan tulus.

6. **Mini Game Lucu & Pelukan Virtual 🥰**
   - Pertanyaan: *"Sayang nggak sama Mas Fauzan?"*
   - Tombol **"SAYANG BANGET!"** memicu efek perayaan dan popup manis.
   - Tombol **"Nggak"** adalah tombol jahil yang akan **kabur/loncat otomatis** setiap kali disentuh!
   - **Counter Peluk Virtual**: Pacar bisa mengetuk tombol untuk mengirim pelukan hangat virtual dengan hujan love.

7. **Pemutar Musik Romantis (Music Player) ♫**
   - Desain piringan hitam (vinyl) berputar di pojok kanan atas.
   - Memiliki synthesizer melodi romantis bawaan (Web Audio API) yang **pasti berbunyi tanpa butuh download file**.
   - Bisa juga diganti dengan lagu mp3 pilihan sendiri (cukup taruh di `assets/audio/lagu.mp3`).

8. **Tombol Balas ke WhatsApp 📲**
   - Di akhir halaman, terdapat tombol satu-klik untuk langsung mengirim pesan balasan manis ke WhatsApp kamu.

---

## 🛠️ Cara Mengubah Pesan, Nama, dan Foto

Buka file **`config.js`** menggunakan teks editor (Notepad, VS Code, dll). Semua pengaturan sudah dibuat sangat mudah diedit:

- **Nama**: Ubah `girlfriendName` dan `boyfriendName`.
- **Nomor WhatsApp**: Isi `whatsappNumber` dengan format `628xxxxxxxxxx`.
- **Foto**: Foto-foto sudah dimasukkan ke folder `assets/images/`. Kamu bisa mengganti foto atau menambah caption di array `photos`.
- **Surat Cinta**: Edit paragraf surat di bagian `letter.paragraphs`.
- **6 Alasan**: Sesuaikan 6 poin alasan di bagian `reasons`.

---

## 🚀 Cara Membuka & Menampilkan di Handphone

### Opsi 1: Uji Coba Cepat di Laptop / Komputer
Cukup **klik dua kali file `index.html`** untuk membukanya di browser (Chrome, Edge, dll). Tampilannya sudah didesain pas seukuran layar HP!

### Opsi 2: Buka Langsung di HP Kamu (Satu Jaringan Wi-Fi)
1. Di folder proyek ini, jalankan command prompt atau terminal:
   ```bash
   npx serve .
   # atau
   python -m http.server 8080
   ```
2. Buka browser di HP kamu dan ketik alamat IP laptop (misal: `http://192.168.1.10:8080`).

### Opsi 3: Kirim Link Online ke Pacar (Gratis & Selamanya Aktif)
Agar bisa dikirim lewat chat WhatsApp dan dibuka langsung di HP pacarmu di mana saja:
- **Pakai Netlify Drop (Paling Mudah, Tanpa Coding)**:
  1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop)
  2. Drag & drop folder `ultah` ini ke halaman tersebut.
  3. Dalam hitungan detik kamu akan mendapatkan link website (misal: `mita-ultah.netlify.app`) yang siap dikirim ke pacarmu!
- **Pakai Vercel** atau **GitHub Pages**.
