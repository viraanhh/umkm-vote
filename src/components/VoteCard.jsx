import './VoteCard.css';

export default function VoteCard({ tenant, onSelect, disabled }) {
  return (
    <div className="vote-card">
      <div className="vote-card__body">
        <h3 className="vote-card__name">{tenant.name}</h3>
        {tenant.category && (
          <span className="vote-card__category">{tenant.category}</span>
        )}
      </div>
      <button
        type="button"
        className="vote-card__button"
        onClick={() => onSelect(tenant)}
        disabled={disabled}
      >
        Pilih
      </button>
    </div>
  );
}
