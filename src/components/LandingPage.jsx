import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage({ user }) {
  return (
    <div className="container animate-fade" style={styles.landingContainer}>
      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroContent}>
          <div style={styles.badgeContainer}>
            <span className="badge badge-accent" style={styles.heroBadge}>
              🚀 Level Up Your Coding Knowledge
            </span>
          </div>
          <h1 style={styles.heroTitle}>
            Test Your Coding Skills with{' '}
            <span style={styles.gradientText}>DevQuiz</span>
          </h1>
          <p style={styles.heroSub}>
            Challenge yourself with interactive quizzes covering Java, Python, HTML, CSS, JavaScript, and general Computer Science trivia. Track your progress, unlock achievements, and climb the leaderboard!
          </p>

          <div style={styles.ctaGroup}>
            {user ? (
              <Link to="/dashboard" className="btn btn-primary" style={styles.ctaBtn}>
                Go to Dashboard
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn btn-primary" style={styles.ctaBtn}>
                  Get Started for Free
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link to="/login" className="btn btn-secondary" style={styles.ctaBtnSecondary}>
                  Login to Account
                </Link>
              </>
            )}
          </div>
        </div>

        <div style={styles.heroVisual}>
          <div className="glass-card" style={styles.mockupCard}>
            <div style={styles.mockupHeader}>
              <div style={styles.dots}>
                <span style={{ ...styles.dot, backgroundColor: '#ff5f56' }}></span>
                <span style={{ ...styles.dot, backgroundColor: '#ffbd2e' }}></span>
                <span style={{ ...styles.dot, backgroundColor: '#27c93f' }}></span>
              </div>
              <span style={styles.mockupTitle}>Quiz Console</span>
            </div>
            <div style={styles.mockupBody}>
              <span className="badge badge-accent">Question 7 of 10</span>
              <h3 style={styles.mockupQuestion}>
                Which array method creates a new array with all elements that pass a test?
              </h3>
              <div style={styles.mockupOptions}>
                <div style={styles.mockOption}>
                  <span>A. map()</span>
                </div>
                <div style={{ ...styles.mockOption, borderColor: 'var(--color-success)', backgroundColor: 'var(--color-success-bg)' }}>
                  <span>B. filter()</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div style={styles.mockOption}>
                  <span>C. reduce()</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={styles.featuresSection}>
        <div className="text-center" style={{ marginBottom: '40px' }}>
          <h2 style={styles.sectionTitle}>Why Choose DevQuiz?</h2>
          <p style={styles.sectionSub}>All the features you need to study, practice, and learn coding effectively.</p>
        </div>

        <div style={styles.featuresGrid}>
          <div className="glass-card" style={styles.featureCard}>
            <div style={{ ...styles.featureIcon, background: 'rgba(99, 102, 241, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                <path d="M6 6h10" />
                <path d="M6 10h10" />
              </svg>
            </div>
            <h3 style={styles.featureTitle}>Curated Categories</h3>
            <p style={styles.featureText}>Quizzes tailored for core technologies: JavaScript, HTML, CSS, Python, and Java.</p>
          </div>

          <div className="glass-card" style={styles.featureCard}>
            <div style={{ ...styles.featureIcon, background: 'rgba(34, 211, 238, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <h3 style={styles.featureTitle}>OpenTDB Integration</h3>
            <p style={styles.featureText}>Fetch dynamic computer science questions in real-time from the Open Trivia Database API.</p>
          </div>

          <div className="glass-card" style={styles.featureCard}>
            <div style={{ ...styles.featureIcon, background: 'rgba(245, 158, 11, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h3 style={styles.featureTitle}>15s Speed Challenge</h3>
            <p style={styles.featureText}>Answer questions against the clock. Improve your speed, recall, and debugging intuition.</p>
          </div>

          <div className="glass-card" style={styles.featureCard}>
            <div style={{ ...styles.featureIcon, background: 'rgba(16, 185, 129, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
              </svg>
            </div>
            <h3 style={styles.featureTitle}>Detailed Reviews</h3>
            <p style={styles.featureText}>Review correct and wrong choices immediately after completing a quiz to study key concepts.</p>
          </div>
        </div>
      </section>

      {/* Stats Summary */}
      <section style={styles.statsSection} className="glass-card">
        <div style={styles.statsGrid}>
          <div style={styles.statItem}>
            <h2 style={styles.statItemVal}>15+</h2>
            <p style={styles.statItemLbl}>Curated Quizzes</p>
          </div>
          <div style={{ ...styles.statItem, borderLeft: '1px solid var(--card-border)', borderRight: '1px solid var(--card-border)' }}>
            <h2 style={styles.statItemVal}>3</h2>
            <p style={styles.statItemLbl}>Difficulty Modes</p>
          </div>
          <div style={styles.statItem}>
            <h2 style={styles.statItemVal}>100%</h2>
            <p style={styles.statItemLbl}>Offline Stats</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  landingContainer: {
    paddingTop: '60px',
    paddingBottom: '80px',
  },
  heroSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '40px',
    marginBottom: '80px',
    flexWrap: 'wrap',
  },
  heroContent: {
    flex: '1 1 500px',
  },
  heroVisual: {
    flex: '1 1 400px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeContainer: {
    marginBottom: '20px',
  },
  heroBadge: {
    fontSize: '0.85rem',
    fontWeight: '600',
    padding: '6px 14px',
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: '800',
    letterSpacing: '-0.03em',
    marginBottom: '20px',
    color: 'var(--text-primary)',
  },
  gradientText: {
    background: 'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSub: {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    color: 'var(--text-secondary)',
    marginBottom: '35px',
  },
  ctaGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  ctaBtn: {
    padding: '14px 28px',
    fontSize: '1rem',
  },
  ctaBtnSecondary: {
    padding: '14px 28px',
    fontSize: '1rem',
  },
  mockupCard: {
    width: '100%',
    maxWidth: '440px',
    padding: '20px',
    transform: 'rotate(2deg)',
    transition: 'transform var(--transition-slow)',
  },
  mockupHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: '16px',
    borderBottom: '1px solid var(--card-border)',
    marginBottom: '16px',
  },
  dots: {
    display: 'flex',
    gap: '6px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
  mockupTitle: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  mockupBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  mockupQuestion: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    lineHeight: '1.4',
  },
  mockupOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  mockOption: {
    padding: '10px 14px',
    border: '1px solid var(--card-border)',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuresSection: {
    marginBottom: '80px',
  },
  sectionTitle: {
    fontSize: '2.2rem',
    fontWeight: '800',
    marginBottom: '12px',
  },
  sectionSub: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px',
  },
  featureCard: {
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '16px',
  },
  featureIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
  },
  featureText: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: '1.5',
  },
  statsSection: {
    padding: '40px',
  },
  statsGrid: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
  },
  statItem: {
    flex: '1 1 200px',
    textAlign: 'center',
  },
  statItemVal: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: 'var(--accent-primary)',
    marginBottom: '6px',
  },
  statItemLbl: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    fontWeight: '500',
  }
};
