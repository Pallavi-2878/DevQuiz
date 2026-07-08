import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from '../utils/toast';

export default function HistoryPage({ user, onUpdateUser, onSetResults }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('latest'); // latest | highest

  const stats = user?.stats || {
    totalQuizzes: 0,
    bestScore: 0,
    averagePercentage: 0,
    history: []
  };

  const history = stats.history || [];

  // Recalculate statistics dynamically to handle deleted records properly
  const totalQuizzesCount = history.length;
  const percentages = history.map(h => h.percentage);
  const highestScore = totalQuizzesCount > 0 ? Math.max(...percentages) : 0;
  const lowestScore = totalQuizzesCount > 0 ? Math.min(...percentages) : 0;
  const avgScore = totalQuizzesCount > 0 ? Math.round(percentages.reduce((sum, val) => sum + val, 0) / totalQuizzesCount) : 0;

  // Filter & Search Logic
  let processedHistory = history.filter((item) => {
    const matchesSearch = item.category.toLowerCase().includes(search.toLowerCase());
    const matchesDiff = difficultyFilter === 'all' || item.difficulty.toLowerCase() === difficultyFilter.toLowerCase();
    return matchesSearch && matchesDiff;
  });

  // Sorting Logic
  if (sortBy === 'latest') {
    processedHistory = [...processedHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sortBy === 'highest') {
    processedHistory = [...processedHistory].sort((a, b) => b.percentage - a.percentage);
  }

  // Delete single record
  const handleDeleteRecord = (dateString) => {
    const updatedHistory = history.filter(h => h.date !== dateString);
    updateHistoryAndUserStats(updatedHistory);
    toast.success('Quiz attempt record deleted.');
  };

  // Clear all history
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your entire quiz history? This cannot be undone.')) {
      updateHistoryAndUserStats([]);
      toast.success('Quiz history cleared completely.');
    }
  };

  // View details of past quiz
  const handleViewDetails = (item) => {
    // Set the results back to parent state so ReviewPage can load it
    onSetResults({
      categoryName: item.category,
      difficulty: item.difficulty,
      correctCount: item.score,
      totalCount: item.total,
      percentage: item.percentage,
      questionsReview: item.questionsReview || [] // fallback if missing
    });
    navigate('/review');
  };

  // Synchronize localStorage and active user state
  const updateHistoryAndUserStats = (newHistory) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      const updatedUser = { ...users[userIndex] };
      
      const newPercentages = newHistory.map(h => h.percentage);
      const newTotal = newHistory.length;
      const newBest = newTotal > 0 ? Math.max(...newPercentages) : 0;
      const newAvg = newTotal > 0 ? Math.round(newPercentages.reduce((sum, v) => sum + v, 0) / newTotal) : 0;

      updatedUser.stats = {
        totalQuizzes: newTotal,
        bestScore: newBest,
        averagePercentage: newAvg,
        history: newHistory
      };

      users[userIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(users));
      onUpdateUser(updatedUser); // Update parent user session state
    }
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
    <div className="container animate-fade" style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Quiz History</h1>
        <p style={styles.subtitle}>Review your performances, search logs, and analyze key stats.</p>
      </div>

      {/* STATISTICS MODULE */}
      <section style={styles.statsSection} className="glass-card">
        <h2 style={styles.sectionTitle}>Global Statistics</h2>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <span style={styles.statIcon}>🎯</span>
            <div style={styles.statVal}>{totalQuizzesCount}</div>
            <div style={styles.statLbl}>Total Played</div>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statIcon}>🏆</span>
            <div style={styles.statVal}>{highestScore}%</div>
            <div style={styles.statLbl}>Highest Score</div>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statIcon}>📉</span>
            <div style={styles.statVal}>{lowestScore}%</div>
            <div style={styles.statLbl}>Lowest Score</div>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statIcon}>📈</span>
            <div style={styles.statVal}>{avgScore}%</div>
            <div style={styles.statLbl}>Average Score</div>
          </div>
        </div>
      </section>

      {/* SEARCH AND FILTERS */}
      <div style={styles.filterBar} className="glass-card">
        <input
          type="text"
          placeholder="Search by subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <div style={styles.selectGroup}>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            style={styles.select}
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={styles.select}
          >
            <option value="latest">Sort: Latest Attempt</option>
            <option value="highest">Sort: Highest Score</option>
          </select>

          {history.length > 0 && (
            <button onClick={handleClearAll} className="btn btn-hard" style={styles.clearBtn}>
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* HISTORY TABLE CONTAINER */}
      {processedHistory.length === 0 ? (
        <div className="glass-card text-center" style={styles.emptyCard}>
          <span style={{ fontSize: '3rem' }}>📂</span>
          <h3>No records found</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Adjust search/filters or attempt a quiz to log entries.</p>
          <Link to="/categories" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Practice Quizzes
          </Link>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={styles.tableResponsive}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.theadRow}>
                  <th style={styles.th}>Date & Time</th>
                  <th style={styles.th}>Category</th>
                  <th style={styles.th}>Difficulty</th>
                  <th style={styles.th}>Score</th>
                  <th style={styles.th}>Percentage</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {processedHistory.map((item, index) => (
                  <tr key={index} style={styles.tr}>
                    <td style={styles.td}>{formatDate(item.date)}</td>
                    <td style={{ ...styles.td, fontWeight: '600' }}>{item.category}</td>
                    <td style={styles.td}>
                      <span className={`badge badge-${item.difficulty.toLowerCase()}`}>
                        {item.difficulty}
                      </span>
                    </td>
                    <td style={styles.td}>{item.score} / {item.total}</td>
                    <td style={{ ...styles.td, fontWeight: '700', color: item.percentage >= 70 ? 'var(--color-success)' : item.percentage >= 50 ? 'var(--color-warning)' : 'var(--color-error)' }}>
                      {item.percentage}%
                    </td>
                    <td style={styles.td}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleViewDetails(item)}
                          className="btn btn-secondary"
                          style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleDeleteRecord(item.date)}
                          style={styles.deleteBtn}
                          title="Delete record"
                        >
                          &times;
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    paddingTop: '30px',
    paddingBottom: '80px',
  },
  header: {
    marginBottom: '32px',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.2rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    marginTop: '6px',
  },
  statsSection: {
    padding: '24px',
    marginBottom: '30px',
  },
  sectionTitle: {
    fontSize: '1.2rem',
    fontWeight: '800',
    marginBottom: '16px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
  },
  statCard: {
    padding: '16px',
    borderRadius: '12px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--card-border)',
    textAlign: 'center',
  },
  statIcon: {
    fontSize: '1.6rem',
  },
  statVal: {
    fontSize: '1.6rem',
    fontWeight: '800',
    color: 'var(--accent-primary)',
    margin: '6px 0',
  },
  statLbl: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  filterBar: {
    padding: '20px',
    marginBottom: '24px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    flex: '1 1 240px',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid var(--input-border)',
    background: 'var(--input-bg)',
    color: 'var(--text-primary)',
    outline: 'none',
    fontSize: '0.9rem',
  },
  selectGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    alignItems: 'center',
  },
  select: {
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid var(--input-border)',
    background: 'var(--input-bg)',
    color: 'var(--text-primary)',
    outline: 'none',
    fontSize: '0.9rem',
    cursor: 'pointer',
  },
  clearBtn: {
    padding: '10px 16px',
    fontSize: '0.9rem',
    background: 'var(--color-error-bg)',
    color: 'var(--color-error)',
    border: '1px solid var(--color-error)',
    borderRadius: '8px',
    cursor: 'pointer',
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
    verticalAlign: 'middle',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-error)',
    fontSize: '1.4rem',
    cursor: 'pointer',
    opacity: 0.8,
    padding: '0 4px',
    lineHeight: 1,
    transition: 'opacity var(--transition-fast)',
    '&:hover': {
      opacity: 1
    }
  }
};
