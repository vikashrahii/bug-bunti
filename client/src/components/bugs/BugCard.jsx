import { Link } from 'react-router-dom';
import BugStatusBadge from './BugStatusBadge';

export default function BugCard({ bug }) {
  return (
    <div className="card bug-card">
      <div className="bug-card-header">
        <Link to={`/bugs/${bug._id}`}>
          <h3>{bug.title}</h3>
        </Link>
        <BugStatusBadge status={bug.status} />
      </div>
      <p className="bug-card-desc">
        {bug.description.length > 150
          ? bug.description.slice(0, 150) + '...'
          : bug.description}
      </p>
      <div className="bug-card-footer">
        <span className="bounty">${bug.bountyAmount}</span>
        <span className="meta">
          by {bug.creator?.name} &middot; {bug.submissionCount} submissions
        </span>
      </div>
    </div>
  );
}
