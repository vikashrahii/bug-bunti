export default function BugStatusBadge({ status }) {
  const classMap = {
    Open: 'badge-open',
    'In Review': 'badge-review',
    Closed: 'badge-closed',
  };

  return <span className={`badge ${classMap[status] || ''}`}>{status}</span>;
}
