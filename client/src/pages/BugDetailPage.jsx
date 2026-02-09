import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';
import useAuth from '../hooks/useAuth';
import BugStatusBadge from '../components/bugs/BugStatusBadge';
import SubmissionCard from '../components/bugs/SubmissionCard';
import Loader from '../components/common/Loader';
import Alert from '../components/common/Alert';

export default function BugDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [bug, setBug] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Submission form state
  const [description, setDescription] = useState('');
  const [proofLinks, setProofLinks] = useState('');
  const [files, setFiles] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');

  const fetchBug = async () => {
    try {
      const { data } = await API.get(`/bugs/${id}`);
      setBug(data.bug);
      setSubmissions(data.submissions);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load bug');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBug();
  }, [id]);

  const isCreator = user && bug && user._id === bug.creator?._id;
  const canSubmit = user && bug && bug.status !== 'Closed' && !isCreator;
  const canApprove = isCreator && bug && bug.status !== 'Closed';

  const handleSubmission = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg('');
    try {
      const formData = new FormData();
      formData.append('description', description);

      const links = proofLinks
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (links.length > 0) {
        formData.append('proofLinks', JSON.stringify(links));
      }

      if (files) {
        for (const file of files) {
          formData.append('proofFiles', file);
        }
      }

      await API.post(`/bugs/${id}/submissions`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setDescription('');
      setProofLinks('');
      setFiles(null);
      setSubmitMsg('Submission sent successfully!');
      await fetchBug();
    } catch (err) {
      setSubmitMsg(err.response?.data?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (subId) => {
    try {
      await API.patch(`/bugs/${id}/submissions/${subId}/approve`);
      await fetchBug();
    } catch (err) {
      setError(err.response?.data?.message || 'Approval failed');
    }
  };

  if (loading) return <Loader />;
  if (error) return <Alert message={error} />;
  if (!bug) return <Alert message="Bug not found" />;

  return (
    <div>
      <div className="card bug-detail-section">
        <div className="bug-card-header">
          <h1>{bug.title}</h1>
          <BugStatusBadge status={bug.status} />
        </div>
        <p style={{ margin: '1rem 0' }}>{bug.description}</p>
        <div className="bug-card-footer">
          <span className="bounty">${bug.bountyAmount}</span>
          <span className="meta">
            by {bug.creator?.name} &middot; {bug.submissionCount} submissions
          </span>
        </div>
      </div>

      {/* Submissions */}
      <div className="bug-detail-section">
        <h2>Submissions ({submissions.length})</h2>
        {submissions.length === 0 ? (
          <p>No submissions yet.</p>
        ) : (
          submissions.map((sub) => (
            <SubmissionCard
              key={sub._id}
              submission={sub}
              canApprove={canApprove}
              onApprove={handleApprove}
            />
          ))
        )}
      </div>

      {/* Submit Form */}
      {canSubmit && (
        <div className="card bug-detail-section">
          <h2>Submit a Solution</h2>
          {submitMsg && (
            <Alert
              type={submitMsg.includes('success') ? 'success' : 'error'}
              message={submitMsg}
            />
          )}
          <form onSubmit={handleSubmission}>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Proof Links (one per line)</label>
              <textarea
                value={proofLinks}
                onChange={(e) => setProofLinks(e.target.value)}
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Proof Files (images/PDFs, max 5)</label>
              <input
                type="file"
                multiple
                accept="image/*,.pdf"
                onChange={(e) => setFiles(e.target.files)}
              />
            </div>
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Solution'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
