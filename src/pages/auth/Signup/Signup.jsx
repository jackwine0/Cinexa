import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../contexts/ToastContext';
import '../auth.css';

const Signup = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName,  setLastName]  = useState('');
  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [success,   setSuccess]   = useState('');

  const { signUp } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    const { data, error: authError } = await signUp({ email, password, firstName, lastName });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    // Supabase may require email confirmation depending on project settings
    if (data?.user?.identities?.length === 0) {
      setError('An account with this email already exists.');
      return;
    }

    // Clear so the welcome toast shows fresh after email confirmation
    sessionStorage.setItem('welcomeShown', '');

    addToast({
      message: `Account created! Check your email to confirm, then sign in.`,
      type: 'success',
      duration: 7000,
    });

    setSuccess('Account created! Check your inbox to confirm your email, then sign in.');
    setTimeout(() => navigate('/login'), 3000);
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
          <h1 className="auth-card__title">Create account</h1>
          <p className="auth-card__desc">Start watching in seconds.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {error   && <div className="auth-error"   role="alert">{error}</div>}
          {success && <div className="auth-success" role="status">{success}</div>}

          <div className="auth-name-row">
            <div className="auth-field">
              <label htmlFor="first-name">First name</label>
              <input
                id="first-name"
                type="text"
                placeholder="Samuel"
                autoComplete="given-name"
                required
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="auth-field">
              <label htmlFor="last-name">Last name</label>
              <input
                id="last-name"
                type="text"
                placeholder="Akande"
                autoComplete="family-name"
                required
                value={lastName}
                onChange={e => setLastName(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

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
              disabled={loading}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password <span style={{ color: 'var(--color-text-faint)', fontWeight: 400 }}>(min. 6 characters)</span></label>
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

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading && <span className="auth-btn__spinner" />}
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
