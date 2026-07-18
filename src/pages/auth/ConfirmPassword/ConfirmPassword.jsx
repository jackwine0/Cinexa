import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import '../auth.css';

const ConfirmPassword = () => {
  const [password,  setPassword]  = useState('');
  const [password2, setPassword2] = useState('');
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [success,   setSuccess]   = useState('');

  const { updatePassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== password2) { setError("Passwords don't match."); return; }
    if (password.length < 6)    { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    const { error: authError } = await updatePassword(password);
    setLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      setSuccess('Password updated! Redirecting to sign in…');
      setTimeout(() => navigate('/login'), 2000);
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
          <h1 className="auth-card__title">New password</h1>
          <p className="auth-card__desc">Choose a strong password for your account.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {error   && <div className="auth-error"   role="alert">{error}</div>}
          {success && <div className="auth-success" role="status">{success}</div>}

          <div className="auth-field">
            <label htmlFor="password">New password</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              value={password}
              onChange={e => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password2">Confirm password</label>
            <input
              id="password2"
              type="password"
              autoComplete="new-password"
              required
              value={password2}
              onChange={e => setPassword2(e.target.value)}
              disabled={loading}
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading || !!success}>
            {loading && <span className="auth-btn__spinner" />}
            {loading ? 'Updating…' : 'Update password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ConfirmPassword;
