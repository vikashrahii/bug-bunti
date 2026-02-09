import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div>
      <div className="hero">
        <h1>Bug Bunti</h1>
        <p>
          Post bugs with bounty rewards. Solve bugs and earn money.
          The best bug bounty platform for developers.
        </p>
        <div className="hero-actions">
          <Link to="/bugs" className="btn btn-lg">
            Browse Bugs
          </Link>
          {!user && (
            <Link to="/register" className="btn btn-lg btn-success">
              Get Started
            </Link>
          )}
          {user && (
            <Link to="/bugs/new" className="btn btn-lg btn-success">
              Post a Bug
            </Link>
          )}
        </div>
      </div>

      <div className="features">
        <div className="card feature-card">
          <h3>Post Bugs</h3>
          <p>Found a bug? Post it with a bounty reward and let the community help.</p>
        </div>
        <div className="card feature-card">
          <h3>Earn Rewards</h3>
          <p>Submit solutions to open bugs and earn bounty rewards for accepted fixes.</p>
        </div>
        <div className="card feature-card">
          <h3>Build Reputation</h3>
          <p>Track your earnings and build a profile as a top bug hunter.</p>
        </div>
      </div>
    </div>
  );
}
