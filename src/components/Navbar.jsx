import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import ConfirmationDialog from './ConfirmationDialog';
import { toast } from '../utils/toast';

const AVATARS = [
  { id: '1', emoji: '💻', name: 'Coder' },
  { id: '2', emoji: '🚀', name: 'Explorer' },
  { id: '3', emoji: '🎓', name: 'Scholar' },
  { id: '4', emoji: '👾', name: 'Gamer' },
  { id: '5', emoji: '🧠', name: 'Intellect' },
  { id: '6', emoji: '🔥', name: 'Achiever' }
];

export default function Navbar({ user, onLogout, theme, toggleTheme }) {
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleConfirmLogout = () => {
    setShowLogoutConfirm(false);
    onLogout();
    navigate('/login');
    toast.success('Logged out successfully.');
  };

  const currentAvatar = user ? (AVATARS.find(a => a.id === user.avatar) || AVATARS[0]) : null;

  return (
    <header style={styles.header}>
      <div className="container" style={styles.navContainer}>
        <Link to={user ? "/dashboard" : "/"} style={styles.logoLink}>
          <div style={styles.logoContainer}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-primary)' }}>
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
              <path d="M6 6h10" />
              <path d="M6 10h10" />
              <path d="M6 14h10" />
            </svg>
            <span style={styles.logoText}>DevQuiz</span>
          </div>
        </Link>

        <div style={styles.actionsContainer}>
          <nav style={styles.navLinks}>
            {user && (
              <>
                <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
                <NavLink to="/categories" className="nav-link">Practice Quizzes</NavLink>
                <NavLink to="/history" className="nav-link">History</NavLink>
                <NavLink to="/profile" className="nav-link">Profile</NavLink>
              </>
            )}
          </nav>

          <button onClick={toggleTheme} style={styles.themeBtn} title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}>
            {theme === 'light' ? (
              // Moon Icon
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
              </svg>
            ) : (
              // Sun Icon
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2"/>
                <path d="M12 20v2"/>
                <path d="m4.93 4.93 1.41 1.41"/>
                <path d="m17.66 17.66 1.41 1.41"/>
                <path d="M2 12h2"/>
                <path d="M20 12h2"/>
                <path d="m6.34 17.66-1.41 1.41"/>
                <path d="m19.07 4.93-1.41 1.41"/>
              </svg>
            )}
          </button>

          {user ? (
            <div style={styles.userBlock}>
              <div style={styles.avatar}>
                {currentAvatar?.emoji || user.name.charAt(0).toUpperCase()}
              </div>
              <span style={styles.username} className="desktop-only">{user.name}</span>
              <button onClick={handleLogoutClick} className="btn btn-secondary" style={styles.logoutBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span className="desktop-only">Logout</span>
              </button>
            </div>
          ) : (
            <div style={styles.authButtons}>
              <Link to="/login" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Login</Link>
              <Link to="/signup" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Sign Up</Link>
            </div>
          )}
        </div>
      </div>

      {showLogoutConfirm && (
        <ConfirmationDialog
          title="Logout Confirmation"
          message="Are you sure you want to log out? You will need to sign in again to continue."
          confirmText="Logout"
          cancelText="Cancel"
          onConfirm={handleConfirmLogout}
          onCancel={() => setShowLogoutConfirm(false)}
        />
      )}
    </header>
  );
}

const styles = {
  header: {
    height: '70px',
    background: 'var(--navbar-bg)',
    borderBottom: '1px solid var(--card-border)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    transition: 'background var(--transition-normal), border var(--transition-normal)',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logoLink: {
    textDecoration: 'none',
    color: 'inherit',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoText: {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.4rem',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    background: 'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  actionsContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },

  themeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background var(--transition-fast), color var(--transition-fast)',
  },
  userBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  avatar: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.95rem',
    boxShadow: '0 4px 10px rgba(99, 102, 241, 0.25)',
  },
  username: {
    fontWeight: '600',
    fontSize: '0.9rem',
    color: 'var(--text-primary)',
  },
  logoutBtn: {
    padding: '8px 12px',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  authButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  }
};
