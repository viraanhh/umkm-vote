import VoteCard from './VoteCard';
import './VoteList.css';

export default function VoteList({ tenants, onSelect, disabled }) {
  return (
    <div className="vote-list">
      {tenants.map((tenant) => (
        <VoteCard
          key={tenant.id}
          tenant={tenant}
          onSelect={onSelect}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
