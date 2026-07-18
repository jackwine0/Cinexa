import { useState, useRef, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiSearch, FiUser, FiLogOut, FiBookmark, FiMenu, FiX, FiMoon, FiSun,
} from 'react-icons/fi';
import { useAuth } from '../../../contexts/AuthContext';
import { useTheme } from '../../../contexts/ThemeContext';
import { useScrolled } from '../../../hooks/useScrolled';
import './Navbar.css';

const Navbar = () => {
  const [showSearch,  setShowSearch]  = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);
  const searchInputRef = useRef(null);
  const scrolled = useScrolled(20);

  const { user, displayName, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Close profile dropdown on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    if (showSearch) searchInputRef.current?.focus();
  }, [showSearch]);

  const handleSignOut = useCallback(async () => {
    setProfileOpen(false);
    await signOut();
    sessionStorage.removeItem('welcomeShown');
    navigate('/');
  }, [signOut, navigate]);

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setShowSearch(false);
    setProfileOpen(false);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search-results?query=${encodeURIComponent(searchValue.trim())}`);
      setShowSearch(false);
      setSearchValue('');
    }
  };

  const initials = displayName
    ? displayName.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Left */}
        <div className="navbar__left">
          <Link to="/home" className="navbar__logo" onClick={closeAll}>
            <span className="navbar__logo-mark">C</span>INEXA
          </Link>
          <nav className="navbar__links" aria-label="Main">
            <Link to="/home" className="navbar__link">Home</Link>
            <Link to="/browse" className="navbar__link">Browse</Link>
            <Link to="/watchlist" className="navbar__link">Watchlist</Link>
          </nav>
        </div>

        {/* Right */}
        <div className="navbar__right">
          <form
            className={`navbar__search${showSearch ? ' is-open' : ''}`}
            onSubmit={handleSearchSubmit}
            role="search"
          >
            <input
              ref={searchInputRef}
              className="navbar__search-input"
              type="text"
              placeholder="Search titles…"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              tabIndex={showSearch ? 0 : -1}
            />
            <button
              type={showSearch ? 'submit' : 'button'}
              className="navbar__icon-btn navbar__search-toggle"
              onClick={() => !showSearch && setShowSearch(true)}
              aria-label="Search"
              aria-expanded={showSearch}
            >
              <FiSearch />
            </button>
          </form>

          <button
            className="navbar__icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>

          {/* Profile dropdown */}
          <div className="navbar__profile" ref={profileRef}>
            <button
              className="navbar__avatar"
              onClick={() => setProfileOpen((p) => !p)}
              aria-label="Profile menu"
              aria-expanded={profileOpen}
              aria-haspopup="true"
            >
              {initials}
            </button>
            {profileOpen && (
              <div className="navbar__dropdown" role="menu">
                <div className="navbar__dropdown-user">
                  <span className="navbar__dropdown-name">{displayName}</span>
                  <span className="navbar__dropdown-email">{user?.email}</span>
                </div>
                <hr className="navbar__dropdown-divider" />
                <Link to="/profile" className="navbar__dropdown-item" onClick={() => setProfileOpen(false)} role="menuitem">
                  <FiUser /> Profile
                </Link>
                <Link to="/watchlist" className="navbar__dropdown-item" onClick={() => setProfileOpen(false)} role="menuitem">
                  <FiBookmark /> My Watchlist
                </Link>
                <hr className="navbar__dropdown-divider" />
                <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={handleSignOut} role="menuitem">
                  <FiLogOut /> Sign out
                </button>
              </div>
            )}
          </div>

          {/* Hamburger — mobile only */}
          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`navbar__drawer${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="navbar__drawer-links" aria-label="Mobile navigation">
          <Link to="/home" className="navbar__drawer-link" onClick={closeAll}>Home</Link>
          <Link to="/browse" className="navbar__drawer-link" onClick={closeAll}>Browse</Link>
          <Link to="/watchlist" className="navbar__drawer-link" onClick={closeAll}>Watchlist</Link>
          <Link to="/profile" className="navbar__drawer-link" onClick={closeAll}>Profile</Link>
        </nav>
        <div className="navbar__drawer-foot">
          <button className="navbar__drawer-theme" onClick={toggleTheme}>
            {theme === 'dark' ? <><FiSun /> Light mode</> : <><FiMoon /> Dark mode</>}
          </button>
          <p className="navbar__drawer-user">Signed in as <strong>{displayName}</strong></p>
          <button className="navbar__drawer-signout" onClick={handleSignOut}>
            <FiLogOut /> Sign out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
