import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from '../utils/toast';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email.trim() || !password) {
      triggerError('Please fill in all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      triggerError('Please enter a valid email address.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      triggerError('Invalid email or password.');
      return;
    }

    if (!user.stats) {
      user.stats = {
        totalQuizzes: 0,
        bestScore: 0,
        averagePercentage: 0,
        history: []
      };
    }

    onLogin(user);
    toast.success(`Welcome back, ${user.name}!`);
    navigate('/dashboard');
  };

  const triggerError = (msg) => {
    setError(msg);
    toast.error(msg);
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="container flex-center" style={styles.authContainer}>
      <div className={`glass-card animate-slide-up ${shake ? 'shake' : ''}`} style={styles.authCard}>
        <div style={styles.authHeader}>
          <h2 style={styles.authHeaderTitle}>Welcome Back</h2>
          <p style={styles.authHeaderSub}>Login to resume your quiz practice</p>
        </div>

        {error && (
          <div style={styles.errorAlert}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input
              type="email"
              name="email"
              id="email"
              className="form-control"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label" htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              className="form-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Login to Account
          </button>
        </form>

        <div style={styles.authFooter}>
          <span>Don't have an account? </span>
          <Link to="/signup" style={{ fontWeight: '600' }}>Register here</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  authContainer: {
    minHeight: 'calc(100vh - 120px)',
    padding: '40px 20px',
  },
  authCard: {
    width: '100%',
    maxWidth: '450px',
    padding: '40px',
  },
  authHeader: {
    textAlign: 'center',
    marginBottom: '28px',
  },
  authHeaderTitle: {
    fontSize: '1.8rem',
    fontWeight: '800',
    marginBottom: '6px',
    color: 'var(--text-primary)',
  },
  authHeaderSub: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
  },
  errorAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    borderRadius: '10px',
    backgroundColor: 'var(--color-error-bg)',
    border: '1px solid var(--color-error)',
    color: 'var(--text-primary)',
    fontSize: '0.88rem',
    fontWeight: '500',
    marginBottom: '20px',
    animation: 'fadeIn 0.3s ease',
  },
  authFooter: {
    marginTop: '24px',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
  }
};

