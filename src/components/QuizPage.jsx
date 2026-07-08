import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { quizQuestions } from '../data/quizQuestions';

// HTML Entity Decoder Helper
function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// Fisher-Yates Shuffle Helper
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuizPage({ activeQuiz, onCompleteQuiz }) {
  const navigate = useNavigate();

  // If no active quiz configuration exists, redirect to dashboard
  useEffect(() => {
    if (!activeQuiz) {
      navigate('/dashboard');
    }
  }, [activeQuiz, navigate]);

  // Quiz States
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionIdx: { selectedAnswer, isCorrect, timeSpent } }
  const [timeLeft, setTimeLeft] = useState(15);
  const [timerActive, setTimerActive] = useState(false);

  // Timer reference to clear intervals
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  const { id: categoryId, name: categoryName, difficulty, isApi } = activeQuiz || {};

  // Load / Fetch Questions
  useEffect(() => {
    let active = true;

    const loadQuestions = async () => {
      setLoading(true);
      setError('');
      try {
        if (isApi) {
          // Fetch from OpenTDB
          const url = `https://opentdb.com/api.php?amount=10&category=18&difficulty=${difficulty}&type=multiple`;
          const response = await axios.get(url);
          
          if (!active) return;

          const data = response.data;
          
          // OpenTDB response codes: 0 = Success, 5 = Rate Limit
          if (data.response_code === 0) {
            const formatted = data.results.map((q, index) => {
              const decodedCorrect = decodeHtml(q.correct_answer);
              const decodedIncorrect = q.incorrect_answers.map(ans => decodeHtml(ans));
              const allOptions = shuffle([decodedCorrect, ...decodedIncorrect]);

              return {
                id: `api_${index}`,
                question: decodeHtml(q.question),
                options: allOptions,
                answer: decodedCorrect
              };
            });
            setQuestions(formatted);
          } else if (data.response_code === 5) {
            throw new Error('Rate limit hit. OpenTDB requests are limited to once every 5 seconds.');
          } else {
            throw new Error('Failed to retrieve trivia questions from the database.');
          }
        } else {
          // Load curated local questions
          const catQuestions = quizQuestions[categoryId]?.[difficulty] || [];
          if (catQuestions.length === 0) {
            throw new Error(`No questions available for ${categoryName} (${difficulty}).`);
          }
          
          if (!active) return;

          // Shuffle options for local questions
          const formatted = catQuestions.map((q) => ({
            ...q,
            options: shuffle(q.options)
          }));
          setQuestions(shuffle(formatted).slice(0, 10)); // Take max 10 questions shuffled
        }
        setLoading(false);
      } catch (err) {
        if (!active) return;
        console.error(err);
        setError(err.message || 'Something went wrong while fetching questions.');
        setLoading(false);
      }
    };

    loadQuestions();

    return () => {
      active = false;
    };
  }, [categoryId, difficulty, isApi, categoryName]);

  // Manage 15-second Question Timer
  useEffect(() => {
    if (loading || error || questions.length === 0) return;

    // Start timer for the current question if not already answered
    const alreadyAnswered = answers[currentIdx] !== undefined;

    if (!alreadyAnswered) {
      setTimeLeft(15);
      setTimerActive(true);
      startTimeRef.current = Date.now();
    } else {
      setTimerActive(false);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIdx, loading, error, questions, answers]);

  // Tick the timer
  useEffect(() => {
    if (!timerActive) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerActive, currentIdx]);

  if (!activeQuiz) return null;

  // Handle Question Timeout (Auto Skip/Fail)
  const handleTimeOut = () => {
    setTimerActive(false);
    
    // Save timeout result
    setAnswers((prev) => ({
      ...prev,
      [currentIdx]: {
        selectedAnswer: null, // null means skipped/timed-out
        isCorrect: false,
        timeSpent: 15
      }
    }));
  };

  // Option Click Handler
  const handleOptionSelect = (option) => {
    if (answers[currentIdx] !== undefined) return; // Already answered
    
    setTimerActive(false);
    if (timerRef.current) clearInterval(timerRef.current);

    const currentQuestion = questions[currentIdx];
    const isCorrect = option === currentQuestion.answer;
    const timeSpent = startTimeRef.current ? Math.round((Date.now() - startTimeRef.current) / 1000) : 0;

    setAnswers((prev) => ({
      ...prev,
      [currentIdx]: {
        selectedAnswer: option,
        isCorrect,
        timeSpent: Math.min(timeSpent, 15)
      }
    }));
  };

  // Navigation: Next
  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  // Navigation: Previous
  const handlePrevious = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  // Navigation: Skip
  const handleSkip = () => {
    if (answers[currentIdx] !== undefined) return; // Can't skip if already answered

    setTimerActive(false);
    if (timerRef.current) clearInterval(timerRef.current);

    // Save as skipped
    setAnswers((prev) => ({
      ...prev,
      [currentIdx]: {
        selectedAnswer: null,
        isCorrect: false,
        timeSpent: 15
      }
    }));

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  // Submit Quiz Action
  const handleSubmit = () => {
    // Generate results report
    const totalQuestions = questions.length;
    const resultsSummary = questions.map((q, idx) => {
      const ansInfo = answers[idx] || { selectedAnswer: null, isCorrect: false, timeSpent: 15 };
      return {
        question: q.question,
        options: q.options,
        correctAnswer: q.answer,
        selectedAnswer: ansInfo.selectedAnswer,
        isCorrect: ansInfo.isCorrect,
        timeSpent: ansInfo.timeSpent
      };
    });

    const correctAnswersCount = resultsSummary.filter(r => r.isCorrect).length;
    const wrongAnswersCount = resultsSummary.filter(r => r.selectedAnswer !== null && !r.isCorrect).length;
    const skippedAnswersCount = resultsSummary.filter(r => r.selectedAnswer === null).length;
    const percentage = Math.round((correctAnswersCount / totalQuestions) * 100);

    onCompleteQuiz({
      categoryName,
      difficulty,
      correctCount: correctAnswersCount,
      wrongCount: wrongAnswersCount,
      skippedCount: skippedAnswersCount,
      totalCount: totalQuestions,
      percentage,
      questionsReview: resultsSummary
    });

    navigate('/result');
  };

  // Helper values for timer SVG
  const strokeDasharray = 2 * Math.PI * 18; // radius is 18
  const strokeDashoffset = strokeDasharray - (timeLeft / 15) * strokeDasharray;
  
  // Dynamic color indicator based on remaining time
  const getTimerClass = () => {
    if (timeLeft <= 4) return 'danger';
    if (timeLeft <= 8) return 'warning';
    return '';
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="container flex-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <div className="glass-card text-center animate-fade" style={{ width: '100%', maxWidth: '600px', padding: '40px' }}>
          <div style={styles.spinner}></div>
          <h3 style={{ marginTop: '20px' }}>Loading Questions...</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Fetching questions for {categoryName} ({difficulty})</p>
        </div>
      </div>
    );
  }

  // Error Screen
  if (error) {
    return (
      <div className="container flex-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <div className="glass-card text-center animate-fade" style={{ width: '100%', maxWidth: '600px', padding: '40px', borderColor: 'var(--color-error)' }}>
          <div style={{ ...styles.iconError, background: 'var(--color-error-bg)' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <h3 style={{ marginTop: '20px', color: 'var(--text-primary)' }}>Failed to Start Quiz</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', lineHeight: '1.5' }}>{error}</p>
          
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '28px' }}>
            <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
              Back to Dashboard
            </button>
            <button className="btn btn-primary" onClick={() => navigate(0)}>
              Try Again
            </button>
          </div>

          {isApi && (
            <div style={styles.fallbackNotice}>
              <p><strong>Tip:</strong> The Open Trivia Database API might be rate-limiting requests. You can select one of the curated programming categories (JavaScript, Python, etc.) to play offline instantly!</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const totalQuestions = questions.length;
  const currentAnswerState = answers[currentIdx];
  const isAnswered = currentAnswerState !== undefined;
  const progressPercent = ((currentIdx) / totalQuestions) * 100;

  return (
    <div className="container animate-fade" style={styles.quizContainer}>
      <div style={styles.headerRow}>
        <div>
          <span className="badge badge-accent" style={{ marginRight: '8px' }}>{categoryName}</span>
          <span className={`badge badge-${difficulty}`}>{difficulty}</span>
        </div>
        
        {/* TIMER RING */}
        <div style={styles.timerWrapper}>
          <svg className="timer-svg" width="46" height="46">
            <circle className="timer-circle-bg" cx="23" cy="23" r="18" />
            <circle
              className={`timer-circle-progress ${getTimerClass()}`}
              cx="23"
              cy="23"
              r="18"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={isAnswered ? 0 : strokeDashoffset}
            />
          </svg>
          <span style={{
            ...styles.timerText,
            color: isAnswered 
              ? 'var(--text-muted)' 
              : timeLeft <= 4 
                ? 'var(--color-error)' 
                : timeLeft <= 8 
                  ? 'var(--color-warning)' 
                  : 'var(--text-primary)'
          }}>
            {isAnswered ? '✓' : timeLeft}
          </span>
        </div>
      </div>

      {/* PROGRESS BAR */}
      <div style={{ margin: '15px 0 25px 0' }}>
        <div style={styles.progressLabel}>
          <span>Question {currentIdx + 1} of {totalQuestions}</span>
          <span>{Math.round(progressPercent)}% Complete</span>
        </div>
        <div className="progress-container">
          <div className="progress-fill" style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}></div>
        </div>
      </div>

      {/* QUIZ BOARD CARD */}
      <div className="glass-card animate-slide-up" style={styles.questionCard}>
        <h2 style={styles.questionText}>
          {currentQuestion.question}
        </h2>

        <div style={styles.optionsContainer}>
          {currentQuestion.options.map((option, oIdx) => {
            const isCorrectOption = option === currentQuestion.answer;
            const isSelectedOption = isAnswered && currentAnswerState.selectedAnswer === option;
            
            // Class names calculation
            let optionClass = 'option-btn';
            if (isAnswered) {
              if (isCorrectOption) {
                optionClass += ' correct';
              } else if (isSelectedOption) {
                optionClass += ' wrong';
              }
            }

            return (
              <button
                key={oIdx}
                onClick={() => handleOptionSelect(option)}
                className={optionClass}
                disabled={isAnswered}
              >
                <span>{option}</span>
                
                {/* Visual correct/wrong icons */}
                {isAnswered && isCorrectOption && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                )}
                {isAnswered && isSelectedOption && !isCorrectOption && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" strokeWidth="3">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        {/* FEEDBACK STRIP */}
        {isAnswered && (
          <div
            style={{
              ...styles.feedbackStrip,
              backgroundColor: currentAnswerState.selectedAnswer === null 
                ? 'var(--color-warning-bg)' 
                : currentAnswerState.isCorrect 
                  ? 'var(--color-success-bg)' 
                  : 'var(--color-error-bg)',
              borderColor: currentAnswerState.selectedAnswer === null 
                ? 'var(--color-warning)' 
                : currentAnswerState.isCorrect 
                  ? 'var(--color-success)' 
                  : 'var(--color-error)',
            }}
          >
            {currentAnswerState.selectedAnswer === null ? (
              <p style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
                ⏱ <strong>Time's up!</strong> The correct answer was: <strong>{currentQuestion.answer}</strong>
              </p>
            ) : currentAnswerState.isCorrect ? (
              <p style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
                🎉 <strong>Correct answer!</strong> Well done. (Completed in {currentAnswerState.timeSpent}s)
              </p>
            ) : (
              <p style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
                ❌ <strong>Incorrect answer.</strong> The correct answer was: <strong>{currentQuestion.answer}</strong>
              </p>
            )}
          </div>
        )}
      </div>

      {/* NAVIGATION CONTROLS */}
      <div style={styles.navRow}>
        <button
          onClick={handlePrevious}
          className="btn btn-secondary"
          disabled={currentIdx === 0}
          style={styles.navBtn}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Previous
        </button>

        {!isAnswered ? (
          <button
            onClick={handleSkip}
            className="btn btn-secondary"
            style={styles.navBtn}
          >
            Skip Question
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="13 17 18 12 13 7"></polyline>
              <polyline points="6 17 11 12 6 7"></polyline>
            </svg>
          </button>
        ) : (
          <div style={{ flex: 1 }}></div> /* Spacer */
        )}

        {currentIdx < totalQuestions - 1 ? (
          <button
            onClick={handleNext}
            className="btn btn-primary"
            disabled={!isAnswered}
            style={styles.navBtn}
          >
            Next Question
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="btn btn-accent"
            disabled={!isAnswered}
            style={styles.navBtn}
          >
            Submit Quiz
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  quizContainer: {
    paddingTop: '30px',
    paddingBottom: '60px',
    maxWidth: '800px',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  timerWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    position: 'absolute',
    fontSize: '0.85rem',
    fontWeight: '700',
  },
  progressLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    marginBottom: '6px',
    fontWeight: '500',
  },
  questionCard: {
    padding: '36px',
    marginBottom: '24px',
  },
  questionText: {
    fontSize: '1.4rem',
    fontWeight: '700',
    lineHeight: '1.5',
    marginBottom: '30px',
    color: 'var(--text-primary)',
  },
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  feedbackStrip: {
    marginTop: '24px',
    padding: '16px 20px',
    borderRadius: '12px',
    border: '1px solid',
    fontSize: '0.95rem',
    animation: 'fadeIn 0.3s ease',
  },
  navRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  navBtn: {
    padding: '12px 20px',
    fontSize: '0.95rem',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '4px solid var(--bg-secondary)',
    borderTop: '4px solid var(--accent-primary)',
    borderRadius: '50%',
    margin: '0 auto',
    animation: 'spin 1s linear infinite',
  },
  iconError: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
  },
  fallbackNotice: {
    marginTop: '24px',
    padding: '16px',
    borderRadius: '10px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--card-border)',
    fontSize: '0.85rem',
    textAlign: 'left',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  }
};
