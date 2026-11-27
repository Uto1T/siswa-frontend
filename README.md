# Frontend - Sistem Manajemen Data Siswa

Antarmuka web berbasis React + Vite untuk mengelola data siswa secara interaktif dengan fitur **Tambah, Tampil, Edit, dan Hapus (CRUD penuh)**.

## Fitur Utama
- **Tampil Data:** Menampilkan daftar siswa dari server backend secara *real-time*.
- **Tambah Data:** Formulir input untuk menambahkan data siswa baru.
- **Edit Data:** Memperbarui data siswa langsung melalui formulir yang sama dengan kunci otomatis pada `kode_siswa`.
- **Hapus Data:** Menghapus data siswa dengan dialog konfirmasi.
- **Notifikasi Status:** Menampilkan pesan berhasil atau gagal pada setiap aksi pengguna.

## Teknologi yang Digunakan
- React 19
- Vite 8
- Axios
- CSS Murni (Responsive Grid Layout)

## Cara Menjalankan

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Pastikan server Backend sudah berjalan** di `http://localhost:5000`.

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```

4. Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`) melalui browser.