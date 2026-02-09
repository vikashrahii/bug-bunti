import { useState, useEffect } from 'react';
import API from '../api/axios';
import useAuth from '../hooks/useAuth';
import Loader from '../components/common/Loader';
import Alert from '../components/common/Alert';

export default function ProfilePage() {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get('/auth/me');
        setProfile(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <Loader />;
  if (error) return <Alert message={error} />;
  if (!profile) return null;

  return (
    <div>
      <div className="page-header">
        <h1>{profile.name}</h1>
        <p style={{ color: '#888' }}>{profile.email}</p>
      </div>

      <div className="profile-stats">
        <div className="stat">
          <div className="stat-value">${profile.totalRewards}</div>
          <div className="stat-label">Total Rewards</div>
        </div>
        <div className="stat">
          <div className="stat-value">{profile.rewards?.length || 0}</div>
          <div className="stat-label">Bugs Solved</div>
        </div>
      </div>

      {profile.rewards?.length > 0 && (
        <div className="card">
          <h2 style={{ marginBottom: '1rem' }}>Reward History</h2>
          <ul className="rewards-list">
            {profile.rewards.map((r, i) => (
              <li key={i}>
                <span>{r.bugId?.title || 'Bug'}</span>
                <span className="bounty">${r.amount}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
