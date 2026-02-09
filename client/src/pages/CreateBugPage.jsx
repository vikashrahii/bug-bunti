import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import Alert from '../components/common/Alert';

export default function CreateBugPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [bountyAmount, setBountyAmount] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await API.post('/bugs', {
        title,
        description,
        bountyAmount: Number(bountyAmount),
      });
      navigate(`/bugs/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create bug');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1>Post a Bug Bounty</h1>
      </div>
      <Alert message={error} />
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={5000}
            required
          />
        </div>
        <div className="form-group">
          <label>Bounty Amount ($)</label>
          <input
            type="number"
            value={bountyAmount}
            onChange={(e) => setBountyAmount(e.target.value)}
            min="0"
            required
          />
        </div>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Bug'}
        </button>
      </form>
    </div>
  );
}
