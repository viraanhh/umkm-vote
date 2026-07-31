import './SuccessScreen.css';

export default function SuccessScreen({ tenantName }) {
  return (
    <div className="success-screen">
      <div className="success-icon">✅</div>
      <h2 className="success-title">Terima kasih telah berpartisipasi.</h2>
      <p className="success-subtitle">Vote Anda berhasil disimpan.</p>
      {tenantName && (
        <p className="success-tenant">Pilihan Anda: {tenantName}</p>
      )}
    </div>
  );
}
