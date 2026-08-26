import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TENANTS } from '../data/tenants';
import { getVotes, getTotalVotes, resetVotes } from '../utils/voteStorage';
import '../components/ConfirmationModal.css';
import './ResultPage.css';

const MEDALS = ['🥇', '🥈', '🥉'];

export default function ResultPage() {
  const [ranking, setRanking] = useState([]);
  const [total, setTotal] = useState(0);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  function loadResults() {
    const votes = getVotes();
    const totalVotes = getTotalVotes();

    const sorted = TENANTS
      .map((tenant) => {
        const count = votes[tenant.id] ?? 0;
        const percentage = totalVotes > 0 ? (count / totalVotes) * 100 : 0;
        return { ...tenant, count, percentage };
      })
      .sort((a, b) => b.count - a.count);

    setRanking(sorted);
    setTotal(totalVotes);
  }

  function handleConfirmReset() {
    resetVotes();
    loadResults();
    setShowResetConfirm(false);
  }

  useEffect(() => {
    loadResults();
  }, []);

  return (
    <div className="result-page">
      <header className="result-page__header">
        <Link to="/" className="result-page__back">
          ← Kembali ke Halaman Utama
        </Link>

        <h1 className="result-page__title">Rekap Hasil Voting</h1>
        <p className="result-page__total">
          Total seluruh vote: <strong>{total}</strong>
        </p>

        <div className="result-page__actions">
          <button
            type="button"
            className="result-page__btn result-page__btn--refresh"
            onClick={loadResults}
          >
            🔄 Muat Ulang
          </button>
          <button
            type="button"
            className="result-page__btn result-page__btn--reset"
            onClick={() => setShowResetConfirm(true)}
          >
            🗑️ Reset Data
          </button>
        </div>
      </header>

      <div className="result-list">
        {ranking.map((tenant, index) => (
          <div key={tenant.id} className="result-item">
            <div className="result-item__top">
              <div className="result-item__rank">
                {MEDALS[index] ?? `#${index + 1}`}
              </div>
              <div className="result-item__info">
                <span className="result-item__name">{tenant.name}</span>
                {tenant.category && (
                  <span className="result-item__category">
                    {tenant.category}
                  </span>
                )}
              </div>
              <div className="result-item__stats">
                <span className="result-item__count">{tenant.count}</span>
                <span className="result-item__percentage">
                  {tenant.percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="result-item__bar-track">
              <div
                className="result-item__bar-fill"
                style={{ width: `${tenant.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {showResetConfirm && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-box">
            <p className="modal-question">
              Yakin ingin menghapus semua data vote?
            </p>
            <p className="modal-tenant-name">
              Tindakan ini tidak bisa dibatalkan.
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn modal-btn--cancel"
                onClick={() => setShowResetConfirm(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="modal-btn modal-btn--danger"
                onClick={handleConfirmReset}
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
