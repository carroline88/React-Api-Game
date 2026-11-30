import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import './App.css';
import TriviaGame from './components/TriviaGame';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    return isLoggedIn ? localStorage.getItem('username') : null;
  });

  const handleLoginSuccess = (username) => {
    setCurrentUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setCurrentUser(null);
  };

  const handleClearStorage = () => {
    localStorage.clear();
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="app-header">
          <h1>API Trivia Challenge</h1>
          <p>Test your knowledge with live questions fetched from the Open Trivia API</p>

          <nav className="app-nav">
            {currentUser ? (
              <div className="user-bar">
                <span className="welcome-badge">Player: {currentUser}</span>
                <button onClick={handleLogout} className="secondary-btn">
                  Log out
                </button>
                <button onClick={handleClearStorage} className="danger-btn">
                  Clear Account
                </button>
              </div>
            ) : (
              <div className="nav-links">
                <Link to="/register" className="nav-link">
                  Register
                </Link>
                <Link to="/login" className="nav-link">
                  Login
                </Link>
              </div>
            )}
          </nav>
        </header>

        <main>
          <Routes>
            <Route
              path="/"
              element={<Navigate to={currentUser ? '/game' : '/register'} replace />}
            />
            <Route
              path="/register"
              element={currentUser ? <Navigate to="/game" replace /> : <RegisterPage />}
            />
            <Route
              path="/login"
              element={
                currentUser ? (
                  <Navigate to="/game" replace />
                ) : (
                  <LoginPage onLoginSuccess={handleLoginSuccess} />
                )
              }
            />
            <Route
              path="/game"
              element={currentUser ? <TriviaGame /> : <Navigate to="/login" replace />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
