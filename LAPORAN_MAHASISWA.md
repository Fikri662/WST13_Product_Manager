# Laporan Praktikum Pertemuan 13
Nama: Fikri Ramadandi Irawan
NPM: 12523011
Kelas: Teknik Informatika B
URL GitHub: https://github.com/Fikri662/WST13_Product_Manager.git

## 1. Pemeriksaan lingkungan
- **URL aplikasi:** `http://localhost:3000`
- **Hasil `docker compose ps`:**
  - `wst13_product_manager-app-1`: berstatus `Up` pada port `0.0.0.0:3000->3000/tcp, [::]:3000->3000/tcp`
  - `wst13_product_manager-db-1` (`mysql:8.4`): berstatus `Up (healthy)` pada port `3306/tcp, 33060/tcp`

## 2. Hasil pengujian awal
| Skenario | Passed / Failed / Skipped | Bukti pemeriksaan |
|---|---|---|
| 01 | Passed | Halaman `Product Manager` berhasil dibuka dan heading terlihat (`7.0s`). |
| 02 | Failed | *Strict mode violation*: `getByRole('cell', { name: 'Keyboard' })` menemukan 2 elemen (`<td>Keyboard</td>` dan tombol `Ubah Harga Keyboard`). |
| 03 | Failed | *Strict mode violation*: `getByLabel('Harga')` menemukan 3 elemen (input `Harga` dan 2 tombol `Ubah Harga`). |
| 04 | Failed | Assertion `toContainText("Nama produk wajib diisi")` gagal karena alert yang muncul adalah `"Gagal menyimpan produk"`. |
| 05 | Skipped | Sengaja dilewati (`test.skip`) karena skenario perubahan harga produk belum diimplementasikan (TODO). |

## 3. Investigasi kasus 04
- **Gejala:** Saat kolom `Nama Produk` dikosongkan dan tombol `Simpan Produk` diklik, elemen `role="alert"` menampilkan pesan umum `"Gagal menyimpan produk"` alih-alih `"Nama produk wajib diisi"`.
- **Penyebab:** Pada event listener `submit` formulir, belum ada validasi di sisi klien (browser) untuk memeriksa apakah nilai `name` kosong setelah `.trim()`, sehingga request tetap dikirim ke server (`/api/products`).
- **Lokasi kode:** `public/app.js` pada blok `form.addEventListener('submit', async (event) => { ... })`.
- **Perbaikan:** Menambahkan pengecekan validasi nama kosong sebelum validasi harga dan sebelum pemanggilan `fetch('/api/products')`:
  ```javascript
  if (!name) {
    error.textContent = 'Nama produk wajib diisi';
    return;
  }

## 4. Skenario 05
Langkah pengujian yang ditulis:

1. Membuka halaman utama (await page.goto("/")).
2. Menyiapkan listener dialog prompt sebelum tombol diklik menggunakan page.once("dialog", async (dialog) => { await dialog.accept("275000"); }).
3. Mengeklik tombol Ubah Harga khusus untuk produk Keyboard menggunakan page.getByRole("button", { name: "Ubah Harga Keyboard", exact: true }).click().
4. Memilih baris tabel produk Keyboard menggunakan page.getByRole("row").filter({ has: page.getByRole("cell", { name: "Keyboard", exact: true }) })

Assertion yang digunakan:
await expect(keyboardRow).toContainText("Rp275.000");

Hasil:
Hasil: Passed (1.6s). Baris produk Keyboard berhasil menampilkan harga baru Rp275.000.

## 5. Refleksi
- Apa perbedaan unit testing dengan browser E2E testing?
Unit testing memeriksa fungsi kecil atau logika bisnis secara terpisah di memori (contoh: validasi harga atau perhitungan total) tanpa membuka antarmuka web, sehingga prosesnya sangat cepat. Namun, unit testing tidak bisa mendeteksi masalah penghubung antara tampilan (UI) dan logika di belakang layar.

- Browser E2E (End-to-End) testing menjalankan alur pemakaian nyata di browser (seperti mengisi formulir, mengeklik tombol, berinteraksi dengan API/database MySQL, hingga memeriksa perubahan yang tampil di layar). Prosesnya lebih lambat karena harus mengoperasikan browser asli, tetapi mampu membuktikan bahwa seluruh sistem benar-benar bekerja dari ujung ke ujung seperti yang dirasakan pengguna.
