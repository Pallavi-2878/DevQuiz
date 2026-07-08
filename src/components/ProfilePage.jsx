import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from '../utils/toast';

const AVATARS = [
  { id: '1', emoji: '💻', name: 'Coder' },
  { id: '2', emoji: '🚀', name: 'Explorer' },
  { id: '3', emoji: '🎓', name: 'Scholar' },
  { id: '4', emoji: '👾', name: 'Gamer' },
  { id: '5', emoji: '🧠', name: 'Intellect' },
  { id: '6', emoji: '🔥', name: 'Achiever' }
];

export default function ProfilePage({ user, onUpdateUser }) {
  const [editingAvatar, setEditingAvatar] = useState(false);
  
  // Edit Profile Modal States
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [newName, setNewName] = useState(user.name);
  const [newEmail, setNewEmail] = useState(user.email);
  const [selectedAvatarId, setSelectedAvatarId] = useState(user.avatar || '1');

  const stats = user?.stats || {
    totalQuizzes: 0,
    bestScore: 0,
    averagePercentage: 0,
    history: []
  };

  const currentAvatar = AVATARS.find(a => a.id === user.avatar) || AVATARS[0];

  const handleOpenEditModal = () => {
    setNewName(user.name);
    setNewEmail(user.email);
    setSelectedAvatarId(user.avatar || '1');
    setEditModalOpen(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!newName.trim()) {
      toast.error('Full Name is required.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      const updatedUser = {
        ...users[userIndex],
        name: newName.trim(),
        email: newEmail.trim(),
        avatar: selectedAvatarId
      };
      users[userIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(users));
      onUpdateUser(updatedUser); // sync App.jsx session state immediately
      setEditModalOpen(false);
      toast.success('Profile updated successfully.');
    }
  };

  const handleSelectAvatar = (avatarId) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      const updatedUser = { ...users[userIndex], avatar: avatarId };
      users[userIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(users));
      onUpdateUser(updatedUser); // sync App.jsx session state
      setEditingAvatar(false);
      toast.success('Profile avatar updated successfully!');
    }
  };

  // Convert registration ID timestamp to Joined Date
  const getJoinedDate = () => {
    try {
      const timestamp = parseInt(user.id);
      if (isNaN(timestamp)) throw new Error();
      return new Date(timestamp).toLocaleDateString(undefined, {
        month: 'long',
        year: 'numeric',
        day: 'numeric'
      });
    } catch {
      return 'July 8, 2026';
    }
  };

  // Calculate favorite subject dynamically
  const getFavoriteSubject = () => {
    if (stats.history?.length === 0) return 'None yet';
    const counts = {};
    stats.history.forEach((h) => {
      counts[h.category] = (counts[h.category] || 0) + 1;
    });
    let favorite = '';
    let max = 0;
    Object.entries(counts).forEach(([subject, count]) => {
      if (count > max) {
        max = count;
        favorite = subject;
      }
    });
    return favorite;
  };

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="container animate-fade" style={styles.profileContainer}>
      <section className="glass-card animate-slide-up" style={styles.profileHeader}>
        <div style={styles.headerFlex}>
          <div style={styles.avatarWrapper}>
            <div style={styles.avatarLarge}>
              {currentAvatar.emoji}
            </div>
            <button onClick={() => setEditingAvatar(!editingAvatar)} className="btn btn-secondary" style={styles.changeAvatarBtn}>
              Edit
            </button>
          </div>
          
          <div style={{ flex: 1 }}>
            <h1 style={styles.userName}>{user.name}</h1>
            <p style={styles.userEmail}>{user.email}</p>
            <div style={styles.badgeRow}>
              <span className="badge badge-accent">Rank: Junior Dev</span>
              {stats.bestScore >= 90 && (
                <span className="badge badge-easy" style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}>🏆 Code Master</span>
              )}
            </div>
          </div>

          <div>
            <button onClick={handleOpenEditModal} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>✏️</span> Edit Profile
            </button>
          </div>
        </div>

        {/* AVATAR CHOOSER PANEL */}
        {editingAvatar && (
          <div style={styles.avatarChooser}>
            <h4 style={{ marginBottom: '12px' }}>Choose your avatar character:</h4>
            <div style={styles.avatarGrid}>
              {AVATARS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => handleSelectAvatar(a.id)}
                  style={{
                    ...styles.avatarOption,
                    borderColor: user.avatar === a.id ? 'var(--accent-primary)' : 'var(--card-border)',
                    background: user.avatar === a.id ? 'var(--bg-secondary)' : 'none',
                  }}
                  title={a.name}
                >
                  <span style={{ fontSize: '1.8rem' }}>{a.emoji}</span>
                  <span style={{ fontSize: '0.75rem', display: 'block', marginTop: '4px' }}>{a.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* NEW ACCOUNT INFORMATION SECTION */}
      <section style={{ marginBottom: '30px' }} className="glass-card">
        <div style={styles.accountInfoCard}>
          <h3 style={styles.accountHeaderTitle}>👤 Account Information</h3>
          <div style={styles.accountInfoGrid}>
            <div style={styles.accountItem}>
              <span style={styles.accountLabel}>Full Name</span>
              <span style={styles.accountVal}>{user.name}</span>
            </div>
            <div style={styles.accountItem}>
              <span style={styles.accountLabel}>Email Address</span>
              <span style={styles.accountVal}>{user.email}</span>
            </div>
            <div style={styles.accountItem}>
              <span style={styles.accountLabel}>Joined Date</span>
              <span style={styles.accountVal}>{getJoinedDate()}</span>
            </div>
            <div style={styles.accountItem}>
              <span style={styles.accountLabel}>Total Quizzes</span>
              <span style={styles.accountVal}>{stats.totalQuizzes}</span>
            </div>
            <div style={styles.accountItem}>
              <span style={styles.accountLabel}>Best Score</span>
              <span style={styles.accountVal}>{stats.bestScore}%</span>
            </div>
            <div style={styles.accountItem}>
              <span style={styles.accountLabel}>Favorite Subject</span>
              <span style={styles.accountVal}>{getFavoriteSubject()}</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS ANALYTICS */}
      <section style={styles.statsSection}>
        <h2 style={styles.sectionTitle}>Performance Metrics</h2>
        <div style={styles.statsGrid}>
          <div className="glass-card stat-card" style={styles.statCardCustom}>
            <span style={styles.statIcon}>🎯</span>
            <div style={styles.statInfo}>
              <div className="stat-value">{stats.totalQuizzes}</div>
              <div className="stat-label">Total Played</div>
            </div>
          </div>

          <div className="glass-card stat-card" style={styles.statCardCustom}>
            <span style={styles.statIcon}>🏆</span>
            <div style={styles.statInfo}>
              <div className="stat-value">{stats.bestScore}%</div>
              <div className="stat-label">Best Score</div>
            </div>
          </div>

          <div className="glass-card stat-card" style={styles.statCardCustom}>
            <span style={styles.statIcon}>📈</span>
            <div style={styles.statInfo}>
              <div className="stat-value">{Math.round(stats.averagePercentage || 0)}%</div>
              <div className="stat-label">Average Score</div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT ATTEMPTS PREVIEW */}
      <section style={styles.historySection}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={styles.sectionTitle}>Recent Quiz Attempts</h2>
          {stats.history?.length > 0 && (
            <Link to="/history" style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
              View All History &rarr;
            </Link>
          )}
        </div>
        
        {stats.history?.length === 0 ? (
          <div className="glass-card text-center" style={styles.emptyCard}>
            <span style={{ fontSize: '2.5rem' }}>📂</span>
            <h3>No quiz attempts logged</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>Take your first quiz challenge to track detailed performance analytics.</p>
            <Link to="/categories" className="btn btn-primary" style={{ marginTop: '18px' }}>
              Practice Quizzes
            </Link>
          </div>
        ) : (
          <div className="glass-card" style={{ padding: '0px', overflow: 'hidden' }}>
            <div style={styles.tableResponsive}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.theadRow}>
                    <th style={styles.th}>Date & Time</th>
                    <th style={styles.th}>Category</th>
                    <th style={styles.th}>Difficulty</th>
                    <th style={styles.th}>Score</th>
                    <th style={styles.th}>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.history.slice().reverse().slice(0, 3).map((entry, index) => (
                    <tr key={index} style={styles.tr}>
                      <td style={styles.td}>{formatDate(entry.date)}</td>
                      <td style={{ ...styles.td, fontWeight: '600' }}>{entry.category}</td>
                      <td style={styles.td}>
                        <span className={`badge badge-${entry.difficulty.toLowerCase()}`}>
                          {entry.difficulty}
                        </span>
                      </td>
                      <td style={styles.td}>{entry.score} / {entry.total}</td>
                      <td style={{ ...styles.td, fontWeight: '700' }}>{entry.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* EDIT PROFILE MODAL */}
      {editModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card" style={{ maxWidth: '440px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px', color: 'var(--text-primary)' }}>
              Edit Profile
            </h3>
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '10px 14px', 
                    borderRadius: '8px', 
                    border: '1px solid var(--card-border)', 
                    background: 'var(--bg-secondary)', 
                    color: 'var(--text-primary)',
                    outline: 'none'
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '10px 14px', 
                    borderRadius: '8px', 
                    border: '1px solid var(--card-border)', 
                    background: 'var(--bg-secondary)', 
                    color: 'var(--text-primary)',
                    outline: 'none'
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Choose Profile Character
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '8px' }}>
                  {AVATARS.map((a) => (
                    <button
                      type="button"
                      key={a.id}
                      onClick={() => setSelectedAvatarId(a.id)}
                      style={{
                        padding: '10px 0',
                        border: '1px solid',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        background: selectedAvatarId === a.id ? 'var(--bg-secondary)' : 'none',
                        borderColor: selectedAvatarId === a.id ? 'var(--accent-primary)' : 'var(--card-border)',
                        fontSize: '1.5rem',
                        textAlign: 'center',
                        transition: 'all var(--transition-fast)'
                      }}
                      title={a.name}
                    >
                      {a.emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="btn btn-secondary"
                  style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  profileContainer: {
    paddingTop: '30px',
    paddingBottom: '80px',
  },
  profileHeader: {
    padding: '30px',
    marginBottom: '24px',
  },
  headerFlex: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    flexWrap: 'wrap',
  },
  avatarWrapper: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  avatarLarge: {
    width: '80px',
    height: '80px',
    borderRadius: '24px',
    background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '3rem',
    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
  },
  changeAvatarBtn: {
    position: 'absolute',
    bottom: '-8px',
    padding: '4px 10px',
    fontSize: '0.75rem',
    borderRadius: '20px',
  },
  userName: {
    fontSize: '1.8rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  userEmail: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    marginTop: '2px',
  },
  badgeRow: {
    display: 'flex',
    gap: '8px',
    marginTop: '10px',
  },
  avatarChooser: {
    marginTop: '24px',
    paddingTop: '20px',
    borderTop: '1px solid var(--card-border)',
  },
  avatarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))',
    gap: '10px',
  },
  avatarOption: {
    border: '1px solid',
    borderRadius: '12px',
    padding: '8px 0',
    cursor: 'pointer',
    textAlign: 'center',
    color: 'var(--text-primary)',
    transition: 'all var(--transition-fast)',
  },
  accountInfoCard: {
    padding: '24px',
  },
  accountHeaderTitle: {
    fontSize: '1.15rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: '20px',
  },
  accountInfoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  accountItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '12px 16px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--card-border)',
    borderRadius: '10px',
  },
  accountLabel: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: '0.05em',
  },
  accountVal: {
    fontSize: '0.92rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  sectionTitle: {
    fontSize: '1.3rem',
    fontWeight: '800',
    marginBottom: '18px',
  },
  statsSection: {
    marginBottom: '36px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
  },
  statCardCustom: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '24px',
    textAlign: 'left',
  },
  statIcon: {
    fontSize: '2rem',
  },
  statInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  historySection: {
    marginBottom: '40px',
  },
  emptyCard: {
    padding: '50px 30px',
  },
  tableResponsive: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  theadRow: {
    backgroundColor: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--card-border)',
  },
  th: {
    padding: '16px 20px',
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  tr: {
    borderBottom: '1px solid var(--card-border)',
    transition: 'background var(--transition-fast)',
  },
  td: {
    padding: '16px 20px',
    fontSize: '0.92rem',
    color: 'var(--text-primary)',
  }
};
