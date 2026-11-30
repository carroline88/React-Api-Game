import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginPage({ onLoginSuccess }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        const savedUsername = localStorage.getItem('username');
        const savedPassword = localStorage.getItem('password');

        if (!savedUsername || !savedPassword) {
            setError('No account found in LocalStorage. Please register first.');
            return;
        }

        if (username.trim() === savedUsername && password === savedPassword) {
            localStorage.setItem('isLoggedIn', 'true');
            onLoginSuccess(savedUsername);
            navigate('/game');
        } else {
            setError('Incorrect username or password. Please try again.');
        }
    };

    return (
        <div className="auth-card">
            <h2>Login</h2>
            <p className="auth-subtitle">Enter your credentials to access the game</p>

            <form onSubmit={handleLogin} className="auth-form">
                <div className="form-group">
                    <label htmlFor="login-username">Username</label>
                    <input
                        id="login-username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {error && <p className="error-text">{error}</p>}

                <button type="submit" className="primary-btn full-width">
                    Login
                </button>
            </form>

            <p className="auth-switch">
                Need an account? <Link to="/register">Register here</Link>
            </p>
        </div>
    );
}

export default LoginPage;