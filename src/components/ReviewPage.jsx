import React from 'react';
import { Link } from 'react-router-dom';

export default function ReviewPage({ quizResults }) {
  if (!quizResults || !quizResults.questionsReview) {
    return (
      <div className="container flex-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <div className="glass-card text-center" style={{ padding: '40px', maxWidth: '500px' }}>
          <h2>No Review Data Available</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Please complete a quiz first to review answers.</p>
          <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '20px' }}>Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  const { categoryName, difficulty, questionsReview } = quizResults;

  return (
    <div className="container animate-fade" style={styles.reviewContainer}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Review Answers</h1>
          <p style={styles.subtitle}>
            Review correct answers and analyze your choices for <strong>{categoryName}</strong> ({difficulty}).
          </p>
        </div>
        <Link to="/result" className="btn btn-secondary" style={styles.backBtn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Results
        </Link>
      </div>

      <div style={styles.questionsList}>
        {questionsReview.map((q, idx) => {
          const isSkipped = q.selectedAnswer === null;
          const isCorrect = q.isCorrect;

          return (
            <div key={idx} className="glass-card animate-slide-up" style={{ ...styles.questionCard, animationDelay: `${idx * 0.05}s` }}>
              {/* Question Header */}
              <div style={styles.qHeader}>
                <span className="badge badge-accent" style={styles.qNumber}>Question {idx + 1}</span>
                {isSkipped ? (
                  <span className="badge badge-medium">⚠️ Skipped / Timed Out</span>
                ) : isCorrect ? (
                  <span className="badge badge-easy" style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}>✓ Correct</span>
                ) : (
                  <span className="badge badge-hard" style={{ background: 'var(--color-error-bg)', color: 'var(--color-error)' }}>✗ Incorrect</span>
                )}
              </div>

              <h3 style={styles.questionText}>{q.question}</h3>

              {/* Options List */}
              <div style={styles.optionsList}>
                {q.options.map((option, oIdx) => {
                  const isCorrectOption = option === q.correctAnswer;
                  const isUserSelection = option === q.selectedAnswer;

                  let optionStyle = styles.optionItem;
                  let checkIcon = null;

                  if (isCorrectOption) {
                    optionStyle = {
                      ...optionStyle,
                      borderColor: 'var(--color-success)',
                      backgroundColor: 'var(--color-success-bg)',
                    };
                    checkIcon = (
                      <span style={{ color: 'var(--color-success)', fontWeight: '700', fontSize: '0.85rem' }} className="badge badge-easy">
                        Correct Answer
                      </span>
                    );
                  } else if (isUserSelection && !isCorrect) {
                    optionStyle = {
                      ...optionStyle,
                      borderColor: 'var(--color-error)',
                      backgroundColor: 'var(--color-error-bg)',
                    };
                    checkIcon = (
                      <span style={{ color: 'var(--color-error)', fontWeight: '700', fontSize: '0.85rem' }} className="badge badge-hard">
                        Your Answer
                      </span>
                    );
                  }

                  return (
                    <div key={oIdx} style={optionStyle}>
                      <span style={{ color: isCorrectOption ? 'var(--text-primary)' : isUserSelection ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: isCorrectOption || isUserSelection ? '600' : '400' }}>
                        {option}
                      </span>
                      {checkIcon}
                    </div>
                  );
                })}
              </div>

              {/* Summary details */}
              <div style={styles.timeStrip}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>Time spent: <strong>{q.timeSpent}s</strong></span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={styles.footerRow}>
        <Link to="/dashboard" className="btn btn-primary" style={{ padding: '14px 28px' }}>
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

const styles = {
  reviewContainer: {
    paddingTop: '30px',
    paddingBottom: '80px',
    maxWidth: '800px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '20px',
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    marginTop: '4px',
  },
  backBtn: {
    padding: '10px 16px',
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  questionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  questionCard: {
    padding: '28px',
    borderRadius: '16px',
  },
  qHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  qNumber: {
    fontSize: '0.75rem',
    fontWeight: '700',
  },
  questionText: {
    fontSize: '1.2rem',
    fontWeight: '700',
    lineHeight: '1.45',
    color: 'var(--text-primary)',
    marginBottom: '20px',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  optionItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 18px',
    borderRadius: '10px',
    border: '1px solid var(--card-border)',
    fontSize: '0.95rem',
  },
  timeStrip: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginTop: '20px',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '40px',
  }
};
