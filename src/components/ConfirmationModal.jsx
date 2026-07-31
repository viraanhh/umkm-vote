import './ConfirmationModal.css';

export default function ConfirmationModal({
  tenant,
  onConfirm,
  onCancel,
  isSubmitting,
}) {
  if (!tenant) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-box">
        <p className="modal-question">Apakah Anda yakin memilih UMKM ini?</p>
        <p className="modal-tenant-name">{tenant.name}</p>

        <div className="modal-actions">
          <button
            type="button"
            className="modal-btn modal-btn--cancel"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Batal
          </button>
          <button
            type="button"
            className="modal-btn modal-btn--confirm"
            onClick={onConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Menyimpan...' : 'Ya'}
          </button>
        </div>
      </div>
    </div>
  );
}
