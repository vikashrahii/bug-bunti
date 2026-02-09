import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 0' }}>
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/" className="btn" style={{ marginTop: '1rem' }}>
        Go Home
      </Link>
    </div>
  );
}
