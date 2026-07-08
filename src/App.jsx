import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Dashboard from './components/Dashboard';
import QuizPage from './components/QuizPage';
import ResultPage from './components/ResultPage';
import ReviewPage from './components/ReviewPage';
import ProfilePage from './components/ProfilePage';
import CategoriesPage from './pages/CategoriesPage';
import HistoryPage from './pages/HistoryPage';
import ToastContainer from './components/ToastContainer';

export default function App() {
  const navigate = useNavigate();

  // 1. Theme State Initialization
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // 2. User State Initialization (check sessionStorage for active session)
  const [user, setUser] = useState(() => {
    const activeUserId = sessionStorage.getItem('activeUserId');
    if (activeUserId) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      return users.find((u) => u.id === activeUserId) || null;
    }
    return null;
  });

  // 3. Quiz Configuration & Results States
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizResults, setQuizResults] = useState(null);

  // Apply theme to document documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const nextTheme = prev === 'light' ? 'dark' : 'light';
      // Sync to user DB if logged in
      if (user) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const idx = users.findIndex(u => u.id === user.id);
        if (idx !== -1) {
          users[idx].theme = nextTheme;
          localStorage.setItem('users', JSON.stringify(users));
        }
      }
      return nextTheme;
    });
  };

  // Auth Handlers
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    sessionStorage.setItem('activeUserId', loggedInUser.id);
    if (loggedInUser.theme) {
      setTheme(loggedInUser.theme);
    }
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem('activeUserId');
    navigate('/');
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  // Quiz Control Handlers
  const handleStartQuiz = (config) => {
    setQuizResults(null);
    setActiveQuiz(config);
    navigate('/quiz');
  };

  const handleRestartQuiz = () => {
    if (activeQuiz) {
      setQuizResults(null);
      setActiveQuiz({ ...activeQuiz });
      navigate('/quiz');
    }
  };

  // Update user stats & history on quiz completion
  const handleCompleteQuiz = (results) => {
    if (!user) return;

    setQuizResults(results);

    // Save quiz attempt data to user stats in local storage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u) => u.id === user.id);

    if (userIndex !== -1) {
      const dbUser = users[userIndex];
      
      if (!dbUser.stats) {
        dbUser.stats = { totalQuizzes: 0, bestScore: 0, averagePercentage: 0, history: [] };
      }

      const newHistoryEntry = {
        date: new Date().toISOString(),
        category: results.categoryName,
        difficulty: results.difficulty,
        score: results.correctCount,
        total: results.totalCount,
        percentage: results.percentage,
        questionsReview: results.questionsReview // Store the question breakdown for future details lookups
      };

      dbUser.stats.history = dbUser.stats.history || [];
      dbUser.stats.history.push(newHistoryEntry);

      // Recalculate parameters
      dbUser.stats.totalQuizzes = dbUser.stats.history.length;
      
      const highestPercentage = Math.max(...dbUser.stats.history.map(h => h.percentage));
      dbUser.stats.bestScore = Math.max(dbUser.stats.bestScore || 0, highestPercentage);

      const sumPercentages = dbUser.stats.history.reduce((sum, h) => sum + h.percentage, 0);
      dbUser.stats.averagePercentage = Math.round(sumPercentages / dbUser.stats.totalQuizzes);

      users[userIndex] = dbUser;
      localStorage.setItem('users', JSON.stringify(users));

      setUser(dbUser);
    }
  };

  // Protected Route component check
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <div style={styles.appContainer}>
      <Navbar user={user} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />
      
      <main style={styles.mainContent}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage user={user} />} />
          <Route
            path="/login"
            element={user ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />}
          />
          <Route
            path="/signup"
            element={user ? <Navigate to="/dashboard" replace /> : <SignUp onLogin={handleLogin} />}
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard user={user} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/categories"
            element={
              <ProtectedRoute>
                <CategoriesPage onStartQuiz={handleStartQuiz} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz"
            element={
              <ProtectedRoute>
                <QuizPage activeQuiz={activeQuiz} onCompleteQuiz={handleCompleteQuiz} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/result"
            element={
              <ProtectedRoute>
                <ResultPage quizResults={quizResults} onRestartQuiz={handleRestartQuiz} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/review"
            element={
              <ProtectedRoute>
                <ReviewPage quizResults={quizResults} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <HistoryPage user={user} onUpdateUser={handleUpdateUser} onSetResults={setQuizResults} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage user={user} onUpdateUser={handleUpdateUser} />
              </ProtectedRoute>
            }
          />

          {/* Fallback Catch-All */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <ToastContainer />
    </div>
  );
}

const styles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  }
};
