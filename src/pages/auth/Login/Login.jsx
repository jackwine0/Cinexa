import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../contexts/ToastContext';
import '../auth.css';

const Login = () => {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const { signIn } = useAuth();
  const { addToast }            = useToast();
  const navigate                = useNavigate();
  const location                = useLocation();

  // Redirect to the page they were trying to reach, or /home
  const from = location.state?.from?.pathname || '/home';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await signIn({ email, password });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    // Welcome toast — show once per session
    if (!sessionStorage.getItem('welcomeShown')) {
      sessionStorage.setItem('welcomeShown', '1');
      addToast({
        message: `Welcome back! Good to see you.`,
        type: 'welcome',
        duration: 5000,
      });
    }

    navigate(from, { replace: true });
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
          <h1 className="auth-card__title">Sign in</h1>
          <p className="auth-card__desc">Welcome back — enter your details below.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {error && <div className="auth-error" role="alert">{error}</div>}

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
            <div className="auth-field__row">
              <label htmlFor="password">Password</label>
              <Link to="/forgot-password" className="auth-field__hint">Forgot password?</Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? <span className="auth-btn__spinner" /> : null}
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="auth-footer">
          New to Cinexa?{' '}
          <Link to="/signup" className="auth-link">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
