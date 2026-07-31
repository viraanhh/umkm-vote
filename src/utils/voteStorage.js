// Helper untuk menyimpan & membaca hasil voting di localStorage.
// Tidak ada backend/database - semua data tersimpan di browser device panitia.

import { TENANTS } from '../data/tenants';

const STORAGE_KEY = 'umkm_bazaar_votes_v1';

/**
 * Ambil seluruh data vote dari localStorage.
 * Bentuk data: { [tenantId]: jumlahVote }
 * Tenant yang belum pernah divote otomatis diisi 0.
 */
export function getVotes() {
  let raw = {};

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    raw = stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Gagal membaca data vote dari localStorage:', error);
    raw = {};
  }

  // Pastikan semua tenant di tenants.js selalu punya entri,
  // walau localStorage belum pernah menyimpannya (misal tenant baru ditambahkan).
  const votes = {};
  TENANTS.forEach((tenant) => {
    votes[tenant.id] = raw[tenant.id] ?? 0;
  });

  return votes;
}

/**
 * Tambah 1 vote untuk tenant tertentu, lalu simpan ke localStorage.
 * Mengembalikan data vote terbaru.
 */
export function incrementVote(tenantId) {
  const votes = getVotes();
  votes[tenantId] = (votes[tenantId] ?? 0) + 1;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
  } catch (error) {
    console.error('Gagal menyimpan vote ke localStorage:', error);
  }

  return votes;
}

/**
 * Hitung total seluruh vote yang sudah masuk.
 */
export function getTotalVotes() {
  const votes = getVotes();
  return Object.values(votes).reduce((sum, count) => sum + count, 0);
}

/**
 * Reset semua data vote (opsional, berguna untuk keperluan testing
 * atau jika panitia ingin memulai ulang sebelum acara dimulai).
 */
export function resetVotes() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Gagal menghapus data vote dari localStorage:', error);
  }
}
