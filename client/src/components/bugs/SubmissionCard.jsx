export default function SubmissionCard({ submission, canApprove, onApprove }) {
  return (
    <div className={`card submission-card ${submission.isWinner ? 'winner' : ''}`}>
      <div className="submission-header">
        <strong>{submission.submitter?.name}</strong>
        {submission.isWinner && <span className="badge badge-winner">Winner</span>}
      </div>
      <p>{submission.description}</p>

      {submission.proofLinks?.length > 0 && (
        <div className="proof-section">
          <strong>Proof Links:</strong>
          <ul>
            {submission.proofLinks.map((link, i) => (
              <li key={i}>
                <a href={link} target="_blank" rel="noopener noreferrer">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {submission.proofFiles?.length > 0 && (
        <div className="proof-section">
          <strong>Proof Files:</strong>
          <ul>
            {submission.proofFiles.map((file, i) => (
              <li key={i}>
                <a href={file} target="_blank" rel="noopener noreferrer">
                  {file.split('/').pop()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="submission-meta">
        {new Date(submission.createdAt).toLocaleDateString()}
      </div>

      {canApprove && !submission.isWinner && (
        <button
          className="btn btn-success btn-sm"
          onClick={() => onApprove(submission._id)}
        >
          Approve as Winner
        </button>
      )}
    </div>
  );
}
