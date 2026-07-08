import React from 'react';
import { Link } from 'react-router-dom';

const SUBJECT_EMOJIS = {
  java: '☕', python: '🐍', c: '🧩', cpp: '💎', html: '🌐', css: '🎨',
  javascript: '⚡', react: '⚛️', sql: '📊', dbms: '🗄️', operating_system: '💻',
  computer_networks: '🌐', oop: '🧱', dsa: '📈', aptitude: '🧮', logical_reasoning: '🧠'
};

const FEATURES = [
  { icon: '✨', title: '10+ Programming Categories', desc: 'Practice quizzes for Java, Python, C, C++, HTML, CSS, JavaScript, React, DBMS, SQL and more.' },
  { icon: '📊', title: 'Quiz History', desc: 'View all previous quiz attempts with score, date, percentage and subject.' },
  { icon: '🎯', title: 'Difficulty Levels', desc: 'Choose Easy, Medium or Hard before starting a quiz.' },
  { icon: '🌙', title: 'Dark & Light Theme', desc: 'Switch between themes with your preference saved in LocalStorage.' },
  { icon: '📱', title: 'Fully Responsive Design', desc: 'Optimized for desktop, tablet and mobile devices.' },
  { icon: '🔐', title: 'Login & Registration UI', desc: 'Beautiful authentication pages with client-side validation.' },
  { icon: '⚡', title: 'Instant Results', desc: 'Get score, percentage, correct answers and performance feedback immediately after finishing a quiz.' },
  { icon: '🎨', title: 'Modern User Interface', desc: 'Smooth animations, gradient effects and interactive cards for a premium experience.' }
];

const PROJECT_INFO = [
  { label: 'Version', value: '1.0', icon: 'ℹ️' },
  { label: 'Technologies', value: 'React, HTML5, CSS3, JavaScript, React Router, LocalStorage', icon: '🛠️' },
  { label: 'Developer', value: 'Pallavi Tiwari', icon: '👤' },
  { label: 'Project Type', value: 'Frontend Quiz Application', icon: '📁' }
];

export default function Dashboard({ user }) {
  const stats = user?.stats || {
    totalQuizzes: 0,
    bestScore: 0,
    averagePercentage: 0,
    history: []
  };

  const history = stats.history || [];

  // Compute Favorite Subject dynamically
  const getFavoriteSubject = () => {
    if (history.length === 0) return 'N/A';
    const counts = {};
    history.forEach((h) => {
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

  const favoriteSubject = getFavoriteSubject();

  // Get last attempted quiz
  const lastAttempt = history.length > 0 ? history[history.length - 1] : null;

  return (
    <div className="container animate-fade" style={styles.dashboardContainer}>
      {/* Welcome banner */}
      <section style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>
          Welcome back, <span style={styles.userName}>{user?.name}</span>!
        </h1>
        <p style={styles.welcomeSub}>
          Ready to level up your coding intelligence today? Customize your focus category and begin.
        </p>
      </section>

      {/* Stats Cards Grid */}
      <section style={styles.statsSection}>
        <div style={styles.statsGrid}>
          <div className="glass-card stat-card" style={styles.statCardCustom}>
            <div style={{ ...styles.iconBg, background: 'rgba(99, 102, 241, 0.12)' }}>
              <span style={{ fontSize: '1.4rem' }}>🎯</span>
            </div>
            <div style={styles.statInfo}>
              <div className="stat-value">{stats.totalQuizzes}</div>
              <div className="stat-label">Quizzes Taken</div>
            </div>
          </div>

          <div className="glass-card stat-card" style={styles.statCardCustom}>
            <div style={{ ...styles.iconBg, background: 'rgba(16, 185, 129, 0.12)' }}>
              <span style={{ fontSize: '1.4rem' }}>🏆</span>
            </div>
            <div style={styles.statInfo}>
              <div className="stat-value">{stats.bestScore}%</div>
              <div className="stat-label">Best Score</div>
            </div>
          </div>

          <div className="glass-card stat-card" style={styles.statCardCustom}>
            <div style={{ ...styles.iconBg, background: 'rgba(6, 182, 212, 0.12)' }}>
              <span style={{ fontSize: '1.4rem' }}>📈</span>
            </div>
            <div style={styles.statInfo}>
              <div className="stat-value">{Math.round(stats.averagePercentage || 0)}%</div>
              <div className="stat-label">Avg Percentage</div>
            </div>
          </div>

          <div className="glass-card stat-card" style={styles.statCardCustom}>
            <div style={{ ...styles.iconBg, background: 'rgba(245, 158, 11, 0.12)' }}>
              <span style={{ fontSize: '1.4rem' }}>❤️</span>
            </div>
            <div style={styles.statInfo}>
              <div className="stat-value" style={{ fontSize: '1.25rem', paddingTop: '6px', fontWeight: '800' }}>
                {favoriteSubject}
              </div>
              <div className="stat-label">Favorite Subject</div>
            </div>
          </div>
        </div>
      </section>

      <div style={styles.dashboardSplit}>
        {/* LEFT COLUMN: QUICK ACTIONS & CONTINUE */}
        <div style={styles.leftCol}>
          {lastAttempt && (
            <div className="glass-card" style={styles.actionCard}>
              <h3 style={styles.cardHeaderTitle}>🔄 Continue Practice</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '8px 0 16px 0' }}>
                Keep building confidence! Your last challenge was <strong>{lastAttempt.category}</strong> ({lastAttempt.difficulty}).
              </p>
              <Link to="/categories" className="btn btn-primary" style={{ display: 'inline-block', textAlign: 'center' }}>
                Launch New Quiz
              </Link>
            </div>
          )}

          <div className="glass-card" style={styles.actionCard}>
            <h3 style={styles.cardHeaderTitle}>⚡ Quick Links</h3>
            <div style={styles.quickLinksGrid}>
              <Link to="/categories" className="btn btn-outline" style={styles.quickBtn}>
                Practice Quizzes
              </Link>
              <Link to="/history" className="btn btn-outline" style={styles.quickBtn}>
                Score History
              </Link>
              <Link to="/profile" className="btn btn-outline" style={styles.quickBtn}>
                Profile Settings
              </Link>
              <Link to="/about" className="btn btn-outline" style={styles.quickBtn}>
                About DevQuiz
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RECENT QUIZZES */}
        <div style={styles.rightCol} className="glass-card">
          <h3 style={{ ...styles.cardHeaderTitle, marginBottom: '16px' }}>🕒 Recently Attempted Quizzes</h3>
          {history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px 10px' }}>
              <span style={{ fontSize: '2rem' }}>📂</span>
              <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.9rem' }}>No quizzes played yet.</p>
              <Link to="/categories" style={{ display: 'inline-block', marginTop: '12px', fontSize: '0.88rem', fontWeight: '600', color: 'var(--accent-primary)' }}>
                Start a quiz now
              </Link>
            </div>
          ) : (
            <div style={styles.recentList}>
              {history.slice().reverse().slice(0, 4).map((h, i) => {
                const icon = SUBJECT_EMOJIS[h.category.toLowerCase().replace(/ /g, '_').replace(/\+/g, 'p')] || '📝';
                return (
                  <div key={i} style={styles.recentItem}>
                    <div style={styles.recentInfo}>
                      <span style={{ fontSize: '1.6rem', marginRight: '10px' }}>{icon}</span>
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{h.category}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {h.difficulty} &bull; {new Date(h.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: '800', color: h.percentage >= 70 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                        {h.percentage}%
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {h.score}/{h.total}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* NEW SECTION: FEATURES */}
      <section style={styles.sectionWrapper}>
        <h2 style={styles.sectionHeaderTitle}>✨ Powerful Platform Features</h2>
        <p style={styles.sectionHeaderSubtitle}>Everything you need to master your technical interviews and exams.</p>
        <div style={styles.featuresGrid}>
          {FEATURES.map((f, i) => (
            <div key={i} className="glass-card feature-hover-card" style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h4 style={styles.featureCardTitle}>{f.title}</h4>
              <p style={styles.featureCardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEW SECTION: ABOUT DEVQUIZ */}
      <section style={styles.sectionWrapper}>
        <h2 style={styles.sectionHeaderTitle}>📖 About DevQuiz</h2>
        <div className="glass-card" style={styles.aboutMainCard}>
          <p style={styles.aboutDesc}>
            DevQuiz is a modern frontend-based coding quiz platform designed to help students improve their programming knowledge through interactive quizzes. It offers subject-wise practice, performance tracking, quiz history, custom quiz creation, and a clean responsive interface for an engaging learning experience.
          </p>

          <div style={styles.infoGrid}>
            {PROJECT_INFO.map((info, i) => (
              <div key={i} style={styles.infoCard}>
                <div style={styles.infoIcon}>{info.icon}</div>
                <div>
                  <div style={styles.infoLabel}>{info.label}</div>
                  <div style={styles.infoValue}>{info.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODERN CALL TO ACTION BUTTONS */}
      <section style={styles.ctaWrapper}>
        <Link to="/categories" className="btn btn-primary" style={styles.ctaButtonPrimary}>
          🚀 Start Practicing
        </Link>
        <Link to="/categories" className="btn btn-outline" style={styles.ctaButtonOutline}>
          🔍 Explore Categories
        </Link>
      </section>
    </div>
  );
}

const styles = {
  dashboardContainer: {
    paddingTop: '30px',
    paddingBottom: '80px',
  },
  welcomeSection: {
    marginBottom: '28px',
  },
  welcomeTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    marginBottom: '6px',
    color: 'var(--text-primary)',
  },
  userName: {
    background: 'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  welcomeSub: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
  },
  statsSection: {
    marginBottom: '32px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
  },
  statCardCustom: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '20px 24px',
    textAlign: 'left',
  },
  iconBg: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statInfo: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  dashboardSplit: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
    marginBottom: '40px',
  },
  leftCol: {
    flex: '1 1 350px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  rightCol: {
    flex: '1.2 1 400px',
    padding: '24px',
  },
  actionCard: {
    padding: '24px',
  },
  cardHeaderTitle: {
    fontSize: '1.15rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  quickLinksGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginTop: '16px',
  },
  quickBtn: {
    padding: '10px',
    fontSize: '0.85rem',
    textAlign: 'center',
  },
  recentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  recentItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: '10px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--card-border)',
  },
  recentInfo: {
    display: 'flex',
    alignItems: 'center',
  },
  sectionWrapper: {
    marginTop: '48px',
    marginBottom: '24px',
  },
  sectionHeaderTitle: {
    fontSize: '1.6rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  sectionHeaderSubtitle: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    marginBottom: '24px',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '20px',
  },
  featureCard: {
    padding: '24px',
    transition: 'all 0.3s ease',
  },
  featureIcon: {
    fontSize: '2rem',
    marginBottom: '12px',
  },
  featureCardTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  featureCardDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  aboutMainCard: {
    padding: '32px',
  },
  aboutDesc: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.7',
    marginBottom: '28px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px',
    borderTop: '1px solid var(--card-border)',
    paddingTop: '28px',
  },
  infoCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--card-border)',
    borderRadius: '12px',
    padding: '16px 20px',
  },
  infoIcon: {
    fontSize: '1.6rem',
  },
  infoLabel: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: '0.05em',
  },
  infoValue: {
    fontSize: '0.92rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginTop: '2px',
    lineHeight: '1.4',
  },
  ctaWrapper: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '48px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  ctaButtonPrimary: {
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '600',
    minWidth: '200px',
    textAlign: 'center',
  },
  ctaButtonOutline: {
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '600',
    minWidth: '200px',
    textAlign: 'center',
  }
};
