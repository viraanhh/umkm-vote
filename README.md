# UMKM Go Digital - Vote Bazaar

Website voting digital favorit pengunjung untuk kegiatan Bazaar UMKM KKN.
Dipakai bergantian di 1 device panitia (tidak untuk publik).

## Cara Menjalankan (lokal)

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Cara Deploy ke Vercel

1. Push project ini ke GitHub.
2. Import repo di [vercel.com](https://vercel.com).
3. Framework preset: **Vite** (otomatis terdeteksi).
4. Build command: `npm run build`, Output directory: `dist` (default, tidak perlu diubah).
5. Deploy.

File `vercel.json` sudah disiapkan agar route `/hasil` tidak 404 saat diakses langsung.

## Halaman

- `/` — Halaman voting utama (dibuka di device panitia).
- `/hasil` — Halaman rekap hasil vote, ada tautan kecil "Rekap" di pojok kanan bawah halaman voting.

## Menambah / Mengubah Daftar UMKM

Edit file `src/data/tenants.js`. Tambahkan objek baru ke array `TENANTS`:

```js
{
  id: 'nama-unik-tanpa-spasi',
  name: 'Nama UMKM',
  category: 'Jenis usaha (opsional)',
}
```

> Catatan: jangan mengubah `id` tenant yang sudah pernah menerima vote,
> karena `id` dipakai sebagai kunci penyimpanan di localStorage.

## Reset Data Vote

Data vote tersimpan di localStorage browser (key: `umkm_bazaar_votes_v1`).
Untuk reset (misalnya sebelum acara dimulai), buka DevTools Console pada
halaman web ini dan jalankan:

```js
localStorage.removeItem('umkm_bazaar_votes_v1')
```

Lalu refresh halaman.

## Teknologi

- React + Vite
- React Router (routing `/` dan `/hasil`)
- CSS biasa (tanpa Tailwind)
- localStorage (tanpa backend/database)
