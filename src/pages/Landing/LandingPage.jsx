import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './LandingPage.css';

const LandingPage = () => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  // If already logged in, skip landing page
  useEffect(() => {
    if (!loading && isAuthenticated) navigate('/home', { replace: true });
  }, [isAuthenticated, loading, navigate]);

  if (loading) return null;

  return (
    <div className="landing">
      {/* Cinematic background */}
      <div className="landing__bg" aria-hidden="true">
        <div className="landing__bg-grid" />
        <div className="landing__bg-glow" />
      </div>

      {/* Nav */}
      <nav className="landing__nav">
        <span className="landing__logo">
          <span className="logo-mark">C</span>INEXA
        </span>
        <Link to="/login" className="landing__login-btn">Sign in</Link>
      </nav>

      {/* Hero content */}
      <main className="landing__main">
        <div className="landing__badge">✦ Now streaming</div>
        <h1 className="landing__headline">
          Unlimited cinema.<br />
          <span className="landing__headline-accent">Your way.</span>
        </h1>
        <p className="landing__sub">
          Stream thousands of movies and TV shows. Watch anywhere, cancel anytime.
        </p>
        <div className="landing__cta-row">
          <Link to="/signup" className="landing__cta-btn">
            Get started free →
          </Link>
          <Link to="/login" className="landing__cta-secondary">
            I already have an account
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="landing__footer">
        <p>Questions? <a href="mailto:support@cinexa.tv">support@cinexa.tv</a></p>
        <p>© {new Date().getFullYear()} Cinexa. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
