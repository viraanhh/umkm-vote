import { useEffect, useRef, useState } from 'react';
import { TENANTS } from '../data/tenants';
import { incrementVote } from '../utils/voteStorage';
import VoteList from '../components/VoteList';
import ConfirmationModal from '../components/ConfirmationModal';
import SuccessScreen from '../components/SuccessScreen';
import './VotePage.css';

// State machine halaman voting:
// idle       -> pengunjung melihat daftar UMKM
// selected   -> modal konfirmasi tampil untuk 1 tenant yang dipilih
// submitting -> vote sedang disimpan (tombol dikunci, cegah klik ganda)
// success    -> animasi sukses tampil, lalu auto reset ke idle

const RESET_DELAY_MS = 2500;
const SUBMIT_DELAY_MS = 600; // delay ringan agar terasa "menyimpan"

export default function VotePage() {
  const [step, setStep] = useState('idle');
  const [selectedTenant, setSelectedTenant] = useState(null);
  const resetTimerRef = useRef(null);

  // Bersihkan timer kalau komponen unmount, supaya tidak ada
  // setState pada komponen yang sudah tidak ada.
  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  function handleSelectTenant(tenant) {
    setSelectedTenant(tenant);
    setStep('selected');
  }

  function handleCancel() {
    setSelectedTenant(null);
    setStep('idle');
  }

  function handleConfirm() {
    if (!selectedTenant) return;
    setStep('submitting');

    // Delay ringan supaya ada kesan "loading" saat submit.
    setTimeout(() => {
      incrementVote(selectedTenant.id);
      setStep('success');

      resetTimerRef.current = setTimeout(() => {
        setStep('idle');
        setSelectedTenant(null);
      }, RESET_DELAY_MS);
    }, SUBMIT_DELAY_MS);
  }

  const isSubmitting = step === 'submitting';

  return (
    <div className="vote-page">
      {step === 'success' ? (
        <SuccessScreen tenantName={selectedTenant?.name} />
      ) : (
        <>
          <header className="vote-page__header">
            <h1 className="vote-page__title">Vote UMKM Favoritmu ⭐</h1>
            <p className="vote-page__desc">
              Terima kasih telah mengunjungi Bazaar UMKM.
              <br />
              Silakan pilih 1 UMKM favorit menurut Anda.
            </p>
          </header>

          <VoteList
            tenants={TENANTS}
            onSelect={handleSelectTenant}
            disabled={isSubmitting}
          />
        </>
      )}

      {(step === 'selected' || step === 'submitting') && (
        <ConfirmationModal
          tenant={selectedTenant}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}
