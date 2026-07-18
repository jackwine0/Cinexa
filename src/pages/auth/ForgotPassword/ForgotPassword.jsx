import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import '../auth.css';

const ForgotPassword = () => {
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');

  const { resetPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const { error: authError } = await resetPassword(email);
    setLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      setSuccess('Check your inbox — we sent a password reset link.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-nav">
        <Link to="/" className="auth-logo">
          <span className="logo-mark">C</span>INEXA
        </Link>
      </div>

      <div className="auth-card">
        <div className="auth-card__header">
          <h1 className="auth-card__title">Reset password</h1>
          <p className="auth-card__desc">Enter your email and we'll send a reset link.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {error   && <div className="auth-error"   role="alert">{error}</div>}
          {success && <div className="auth-success" role="status">{success}</div>}

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={loading || !!success}
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading || !!success}>
            {loading && <span className="auth-btn__spinner" />}
            {loading ? 'Sending…' : 'Send reset link'}
          </button>
        </form>

        <p className="auth-footer">
          <Link to="/login" className="auth-link">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
