import { test, expect } from "@playwright/test";

// Gunakan nama unik agar pengujian berulang tidak bertabrakan dengan data sebelumnya.
const unique = () => `Keyboard-${Date.now()}-${Math.floor(Math.random()*10000)}`;

test("01: halaman Product Manager berhasil dibuka", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Product Manager" })).toBeVisible();
});

test("02: daftar produk awal tampil", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("cell", { name: "Keyboard" })).toBeVisible();
});

test("03: pengguna dapat menambah produk", async ({ page }) => {
  const productName = unique();
  await page.goto("/");
  await page.getByLabel("Nama Produk").fill(productName);
  await page.getByLabel("Harga").fill("150000");
  await page.getByRole("button", { name: "Simpan Produk" }).click();
  await expect(page.getByRole("cell", { name: productName })).toBeVisible();
});

test("04: nama kosong harus ditolak dengan pesan yang jelas", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Nama Produk").fill("");
  await page.getByLabel("Harga").fill("50000");
  await page.getByRole("button", { name: "Simpan Produk" }).click();
  // SENGAJA GAGAL: server menolak, namun UI belum menampilkan pesan spesifik.
  await expect(page.getByRole("alert")).toContainText("Nama produk wajib diisi");
});

test("05: latihan mandiri - perubahan harga produk", async ({ page }) => {
  // TODO MAHASISWA:
  // 1. Buka halaman.
  // 2. Cari tombol 'Ubah Harga' untuk produk Keyboard.
  // 3. Tangani dialog prompt menggunakan page.once('dialog', ...).
  // 4. Periksa harga baru muncul pada baris yang sesuai.
  // Referensi: https://playwright.dev/docs/dialogs
  test.skip(true, "Lengkapi skenario 05 sesuai panduan praktikum");
});
