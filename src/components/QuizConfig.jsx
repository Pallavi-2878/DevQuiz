import React, { useState } from 'react';

const CATEGORIES = [
  { id: 'javascript', name: 'JavaScript', icon: 'JS', color: '#f7df1e', bg: 'rgba(247, 223, 30, 0.1)' },
  { id: 'python', name: 'Python', icon: 'PY', color: '#3776ab', bg: 'rgba(55, 118, 171, 0.1)' },
  { id: 'html', name: 'HTML5', icon: 'H5', color: '#e34f26', bg: 'rgba(227, 79, 38, 0.1)' },
  { id: 'css', name: 'CSS3', icon: 'C3', color: '#1572b6', bg: 'rgba(21, 114, 182, 0.1)' },
  { id: 'java', name: 'Java', icon: 'JV', color: '#007396', bg: 'rgba(0, 115, 150, 0.1)' },
  { id: 'opentdb_computers', name: 'General Computers', icon: 'CS', color: '#818cf8', bg: 'rgba(129, 140, 248, 0.1)', isApi: true },
];

const DIFFICULTIES = [
  { id: 'easy', name: 'Easy', class: 'badge-easy' },
  { id: 'medium', name: 'Medium', class: 'badge-medium' },
  { id: 'hard', name: 'Hard', class: 'badge-hard' }
];

export default function QuizConfig({ onStartQuiz }) {
  const [selectedCategory, setSelectedCategory] = useState('javascript');
  const [selectedDifficulty, setSelectedDifficulty] = useState('easy');

  const handleSubmit = (e) => {
    e.preventDefault();
    const categoryInfo = CATEGORIES.find(c => c.id === selectedCategory);
    onStartQuiz({
      id: selectedCategory,
      name: categoryInfo.name,
      difficulty: selectedDifficulty,
      isApi: !!categoryInfo.isApi
    });
  };

  return (
    <div className="glass-card animate-slide-up" style={styles.configCard}>
      <h3 style={styles.title}>Configure Quiz Challenge</h3>
      <p style={styles.subtitle}>Select a category and difficulty to begin your challenge.</p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '24px' }}>
          <span className="form-label">1. Choose Category</span>
          <div style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    ...styles.categoryCard,
                    backgroundColor: isSelected ? cat.bg : 'var(--bg-secondary)',
                    borderColor: isSelected ? cat.color : 'var(--card-border)',
                    boxShadow: isSelected ? `0 4px 15px ${cat.bg}` : 'none',
                  }}
                >
                  <div style={{ ...styles.catIcon, color: cat.color, backgroundColor: isSelected ? 'var(--input-bg)' : 'var(--glass-bg)' }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h4 style={styles.catName}>{cat.name}</h4>
                    <span style={styles.catSource}>
                      {cat.isApi ? 'OpenTDB API Trivia' : 'Curated Quiz'}
                    </span>
                  </div>
                  {isSelected && (
                    <div style={{ ...styles.selectedCheck, backgroundColor: cat.color }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <span className="form-label" style={{ marginBottom: '12px' }}>2. Select Difficulty</span>
          <div style={styles.diffGroup}>
            {DIFFICULTIES.map((diff) => {
              const isSelected = selectedDifficulty === diff.id;
              return (
                <button
                  key={diff.id}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff.id)}
                  className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                  style={{
                    ...styles.diffBtn,
                    flex: '1',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--card-border)',
                  }}
                >
                  <span className={`badge ${diff.class}`} style={{ marginRight: '6px', fontSize: '0.7rem' }}>●</span>
                  {diff.name}
                </button>
              );
            })}
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
          Start Challenge
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </button>
      </form>
    </div>
  );
}

const styles = {
  configCard: {
    padding: '30px',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: '800',
    marginBottom: '4px',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    marginBottom: '24px',
  },
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
    marginTop: '8px',
  },
  categoryCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '16px',
    borderRadius: '14px',
    border: '1px solid var(--card-border)',
    cursor: 'pointer',
    position: 'relative',
    transition: 'all var(--transition-fast)',
  },
  catIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '800',
    fontSize: '1.1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  catName: {
    fontSize: '0.95rem',
    fontWeight: '700',
    marginBottom: '2px',
  },
  catSource: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  selectedCheck: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  diffGroup: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginTop: '8px',
  },
  diffBtn: {
    padding: '12px 16px',
    fontSize: '0.95rem',
  },
  submitBtn: {
    width: '100%',
    padding: '14px',
    fontSize: '1.05rem',
    gap: '10px',
  }
};
