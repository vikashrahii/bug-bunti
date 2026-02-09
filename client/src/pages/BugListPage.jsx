import { useState, useEffect } from 'react';
import API from '../api/axios';
import BugCard from '../components/bugs/BugCard';
import Loader from '../components/common/Loader';
import Alert from '../components/common/Alert';

const STATUSES = ['All', 'Open', 'In Review', 'Closed'];

export default function BugListPage() {
  const [bugs, setBugs] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBugs = async () => {
      setLoading(true);
      setError('');
      try {
        const params = { page };
        if (status !== 'All') params.status = status;
        const { data } = await API.get('/bugs', { params });
        setBugs(data.bugs);
        setPages(data.pages);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load bugs');
      } finally {
        setLoading(false);
      }
    };
    fetchBugs();
  }, [page, status]);

  const handleFilter = (s) => {
    setStatus(s);
    setPage(1);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Bug Bounties</h1>
      </div>

      <div className="filters">
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`filter-btn ${status === s ? 'active' : ''}`}
            onClick={() => handleFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <Alert message={error} />

      {loading ? (
        <Loader />
      ) : bugs.length === 0 ? (
        <p>No bugs found.</p>
      ) : (
        <>
          {bugs.map((bug) => (
            <BugCard key={bug._id} bug={bug} />
          ))}
          {pages > 1 && (
            <div className="pagination">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i + 1}
                  className={`btn btn-sm ${page === i + 1 ? '' : 'filter-btn'}`}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
