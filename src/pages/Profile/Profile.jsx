import { useState } from 'react';
import { FiEdit2, FiX, FiSave } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import Watchlist from '../Watchlist/Watchlist';
import '../auth/auth.css';
import './Profile.css';

const Profile = () => {
  const { user, displayName, updatePassword } = useAuth();
  const { addToast } = useToast();

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [newPassword,    setNewPassword]    = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  const initials = displayName
    ? displayName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const handleSave = async () => {
    setError('');
    if (newPassword !== confirmPassword) { setError("Passwords don't match."); return; }
    if (newPassword.length < 6)         { setError('Minimum 6 characters.'); return; }

    setSaving(true);
    const { error: authError } = await updatePassword(newPassword);
    setSaving(false);

    if (authError) {
      setError(authError.message);
    } else {
      addToast({ message: 'Password updated successfully.', type: 'success' });
      setIsPopupOpen(false);
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-info">
          <h1 className="profile-name">{displayName}</h1>
          <p className="profile-email">{user?.email}</p>
          <button className="profile-edit-btn" onClick={() => setIsPopupOpen(true)}>
            <FiEdit2 /> Edit profile
          </button>
        </div>
      </div>

      <h2 className="profile-section-title">My Watchlist</h2>
      <Watchlist showEmpty={false} showHeading={false} />

      {/* Edit popup */}
      {isPopupOpen && (
        <div className="profile-overlay" onClick={() => setIsPopupOpen(false)}>
          <div className="profile-popup" onClick={e => e.stopPropagation()}>
            <button className="profile-popup__close" onClick={() => setIsPopupOpen(false)} aria-label="Close">
              <FiX />
            </button>
            <h2 className="profile-popup__title">Edit Profile</h2>

            <div className="profile-popup__avatar">{initials}</div>
            <p className="profile-popup__email">{user?.email}</p>

            {error && <p className="profile-popup__error" role="alert">{error}</p>}

            <div className="auth-field">
              <label htmlFor="new-password">New password</label>
              <input
                id="new-password"
                type="password"
                placeholder="Min. 6 characters"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                disabled={saving}
              />
            </div>
            <div className="auth-field" style={{ marginTop: '1rem' }}>
              <label htmlFor="confirm-password">Confirm password</label>
              <input
                id="confirm-password"
                type="password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                disabled={saving}
              />
            </div>

            <button className="profile-popup__save" onClick={handleSave} disabled={saving}>
              {saving ? <span className="auth-btn__spinner" /> : <FiSave />}
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
