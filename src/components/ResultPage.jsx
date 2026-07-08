import React from 'react';
import { Link } from 'react-router-dom';
import { toast } from '../utils/toast';

export default function ResultPage({ quizResults, onRestartQuiz }) {
  if (!quizResults) {
    return (
      <div className="container flex-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <div className="glass-card text-center" style={{ padding: '40px', maxWidth: '500px' }}>
          <h2>No Results Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Please complete a quiz to view performance results.</p>
          <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '20px' }}>Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  const {
    categoryName,
    difficulty,
    correctCount,
    wrongCount,
    skippedCount,
    totalCount,
    percentage
  } = quizResults;

  const isPassed = percentage >= 50;

  // Performance Evaluation Messaging
  const getFeedbackMessage = () => {
    if (percentage >= 90) {
      return {
        title: "Outstanding!",
        text: "You are a master coder! Flawless knowledge of concepts.",
        color: "var(--color-success)",
        icon: "🏆"
      };
    }
    if (percentage >= 70) {
      return {
        title: "Excellent Job!",
        text: "Great understanding of the subject. You're doing amazing!",
        color: "var(--accent-secondary)",
        icon: "🌟"
      };
    }
    if (percentage >= 50) {
      return {
        title: "Good Effort!",
        text: "A solid attempt! Keep practicing to sharpen your skills.",
        color: "var(--color-warning)",
        icon: "👍"
      };
    }
    return {
      title: "Keep Learning!",
      text: "Don't give up! Review your answers and try again to improve.",
      color: "var(--color-error)",
      icon: "📚"
    };
  };

  const feedback = getFeedbackMessage();

  // Share score option
  const handleShare = () => {
    const shareText = `I scored ${percentage}% (${correctCount}/${totalCount} correct) in the ${categoryName} (${difficulty}) quiz on DevQuiz! Can you beat my score? 🚀`;
    if (navigator.share) {
      navigator.share({
        title: 'My DevQuiz Score',
        text: shareText,
        url: window.location.origin
      }).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success('Quiz results summary copied to clipboard!');
    }
  };

  // Dynamic Print PDF Certificate
  const handleDownloadPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Pop-up blocker prevented certificate generation. Please allow popups.');
      return;
    }

    printWindow.document.write(`
      <html>
        <head>
          <title>DevQuiz Achievement Certificate</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap');
            body {
              font-family: 'Poppins', sans-serif;
              background-color: #f8fafc;
              margin: 0;
              padding: 40px;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 90vh;
            }
            .certificate-border {
              border: 8px solid #6366f1;
              padding: 60px 40px;
              background-color: #ffffff;
              width: 80%;
              max-width: 750px;
              box-shadow: 0 10px 40px rgba(0,0,0,0.1);
              border-radius: 12px;
              text-align: center;
              position: relative;
            }
            .certificate-border::before {
              content: '';
              position: absolute;
              top: 10px; left: 10px; right: 10px; bottom: 10px;
              border: 2px solid #cbd5e1;
              pointer-events: none;
              border-radius: 8px;
            }
            h1 {
              color: #1e1b4b;
              font-size: 2.6rem;
              font-weight: 800;
              margin-bottom: 5px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
            }
            .subtitle {
              color: #6366f1;
              font-size: 1.1rem;
              font-weight: 600;
              letter-spacing: 0.15em;
              text-transform: uppercase;
              margin-bottom: 40px;
            }
            .recipient {
              font-size: 1.8rem;
              font-weight: 700;
              color: #0f172a;
              text-decoration: underline;
              margin: 20px 0;
            }
            .details {
              color: #475569;
              font-size: 1.05rem;
              line-height: 1.6;
              margin: 20px auto 40px auto;
              max-width: 550px;
            }
            .score-circle {
              width: 130px;
              height: 130px;
              border-radius: 50%;
              background-color: #f1f5f9;
              border: 5px solid #10b981;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              margin: 0 auto 30px auto;
            }
            .score-val {
              font-size: 2.2rem;
              font-weight: 800;
              color: #0f172a;
              line-height: 1;
            }
            .score-lbl {
              font-size: 0.75rem;
              text-transform: uppercase;
              color: #64748b;
              font-weight: 600;
              margin-top: 4px;
            }
            .footer-meta {
              display: flex;
              justify-content: space-between;
              border-top: 1px solid #e2e8f0;
              padding-top: 20px;
              font-size: 0.85rem;
              color: #64748b;
            }
            @media print {
              body { background: none; padding: 0; }
              .certificate-border { box-shadow: none; border-width: 12px; margin: 0 auto; }
            }
          </style>
        </head>
        <body>
          <div class="certificate-border">
            <h1>Certificate of Completion</h1>
            <div class="subtitle">DevQuiz Assessment Engine</div>
            
            <p>This is proudly presented to</p>
            <div class="recipient">Developer Challenger</div>
            
            <p class="details">
              For demonstrating conceptual proficiency in <strong>${categoryName} (${difficulty})</strong>, 
              correctly answering <strong>${correctCount}</strong> out of <strong>${totalCount}</strong> questions under timed conditions.
            </p>
            
            <div class="score-circle" style="border-color: ${isPassed ? '#10b981' : '#ef4444'}">
              <span class="score-val">${percentage}%</span>
              <span class="score-lbl">Score</span>
            </div>

            <div class="footer-meta">
              <span>Date: <strong>${new Date().toLocaleDateString()}</strong></span>
              <span>Status: <strong style="color: ${isPassed ? '#10b981' : '#ef4444'}">${isPassed ? 'PASSED' : 'NEEDS STUDY'}</strong></span>
              <span>Issuer: <strong>DevQuiz Academy</strong></span>
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
    toast.success('Certificate download initialized.');
  };

  return (
    <div className="container animate-fade" style={styles.resultsContainer}>
      <div className="glass-card text-center animate-slide-up" style={styles.resultsCard}>
        {/* Pass/Fail badge */}
        <div style={{ display: 'inline-block', marginBottom: '16px' }}>
          <span className={`badge badge-${isPassed ? 'easy' : 'hard'}`} style={{ fontSize: '0.9rem', padding: '6px 14px' }}>
            {isPassed ? '🎉 PASSED' : '⚠️ FAILED'}
          </span>
        </div>

        {/* Animated Icon badge */}
        <div style={{ ...styles.iconContainer, border: `3px solid ${feedback.color}` }}>
          <span style={{ fontSize: '3rem' }}>{feedback.icon}</span>
        </div>

        <h1 style={{ fontSize: '2.2rem', marginTop: '16px', fontWeight: '800' }}>
          {feedback.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '1rem', maxWidth: '460px', margin: '8px auto 0 auto' }}>
          {feedback.text}
        </p>

        {/* Big percentage indicator */}
        <div style={styles.percentageWrapper}>
          <div style={{ ...styles.percentageCircle, border: `6px solid ${feedback.color}` }}>
            <span style={styles.percentageText}>{percentage}%</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Score</span>
          </div>
        </div>

        <p style={styles.summarySub}>
          You answered <strong>{correctCount}</strong> out of <strong>{totalCount}</strong> questions correctly.
        </p>

        {/* Breakouts Grid */}
        <div style={styles.breakoutGrid}>
          <div style={styles.breakoutCard}>
            <div style={styles.breakoutDotSuccess}></div>
            <div style={styles.breakoutLabel}>Correct</div>
            <div style={styles.breakoutVal}>{correctCount}</div>
          </div>
          <div style={styles.breakoutCard}>
            <div style={styles.breakoutDotError}></div>
            <div style={styles.breakoutLabel}>Wrong</div>
            <div style={styles.breakoutVal}>{wrongCount}</div>
          </div>
          <div style={styles.breakoutCard}>
            <div style={styles.breakoutDotWarning}></div>
            <div style={styles.breakoutLabel}>Skipped</div>
            <div style={styles.breakoutVal}>{skippedCount}</div>
          </div>
        </div>

        <div style={styles.detailsStrip}>
          <span className="badge badge-accent">{categoryName}</span>
          <span className={`badge badge-${difficulty}`} style={{ marginLeft: '8px' }}>{difficulty}</span>
          <span style={{ marginLeft: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            🕒 {new Date().toLocaleDateString()}
          </span>
        </div>

        {/* ACTION BUTTONS */}
        <div style={styles.actionRow}>
          <button onClick={onRestartQuiz} className="btn btn-outline" style={styles.actionBtn}>
            🔄 Play Again
          </button>
          
          <Link to="/review" className="btn btn-primary" style={styles.actionBtn}>
            📖 Review Answers
          </Link>
        </div>

        <div style={{ ...styles.actionRow, marginTop: '12px' }}>
          <button onClick={handleShare} className="btn btn-secondary" style={styles.actionBtn}>
            🔗 Share Score
          </button>

          <button onClick={handleDownloadPDF} className="btn btn-accent" style={styles.actionBtn}>
            📄 Download PDF Result
          </button>
        </div>

        <div style={{ marginTop: '28px' }}>
          <Link to="/dashboard" style={styles.dashboardLink}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  resultsContainer: {
    paddingTop: '40px',
    paddingBottom: '80px',
    maxWidth: '650px',
  },
  resultsCard: {
    padding: '40px 30px',
  },
  iconContainer: {
    width: '90px',
    height: '90px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
  },
  percentageWrapper: {
    display: 'flex',
    justifyContent: 'center',
    margin: '24px 0 20px 0',
  },
  percentageCircle: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-secondary)',
    boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)',
  },
  percentageText: {
    fontSize: '2.2rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    lineHeight: '1',
    marginBottom: '2px',
  },
  summarySub: {
    color: 'var(--text-secondary)',
    fontSize: '1.05rem',
    marginBottom: '25px',
  },
  breakoutGrid: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  breakoutCard: {
    flex: '1 1 120px',
    padding: '12px',
    borderRadius: '12px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--card-border)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  breakoutDotSuccess: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-success)' },
  breakoutDotError: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-error)' },
  breakoutDotWarning: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-warning)' },
  breakoutLabel: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },
  breakoutVal: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  detailsStrip: {
    marginBottom: '32px',
  },
  actionRow: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  actionBtn: {
    padding: '12px 20px',
    fontSize: '0.95rem',
    flex: '1 1 180px',
    maxWidth: '240px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  dashboardLink: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--accent-primary)',
  }
};
