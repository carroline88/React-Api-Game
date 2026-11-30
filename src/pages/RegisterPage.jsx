import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function RegisterPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setError('');

        const trimmedUsername = username.trim();

        if (trimmedUsername.length < 3) {
            setError('Username must be at least 3 characters long.');
            return;
        }

        if (password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        const symbolRegex = /[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\;/]/;
        if (!symbolRegex.test(password)) {
            setError('Password must contain at least one symbol (e.g. !, @, #, $).');
            return;
        }

        localStorage.setItem('username', trimmedUsername);
        localStorage.setItem('password', password);

        navigate('/login');
    };

    return (
        <div className="auth-card">
            <h2>Create Account</h2>
            <p className="auth-subtitle">Register to play the API Trivia Challenge</p>

            <form onSubmit={handleRegister} className="auth-form">
                <div className="form-group">
                    <label htmlFor="reg-username">Username</label>
                    <input
                        id="reg-username"
                        type="text"
                        placeholder="Choose a username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="reg-password">Password</label>
                    <input
                        id="reg-password"
                        type="password"
                        placeholder="Min 8 characters & 1 symbol"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <small className="password-hint">
                        Must contain at least 8 characters and one symbol (e.g. ! @ # $).
                    </small>
                </div>

                {error && <p className="error-text">{error}</p>}

                <button type="submit" className="primary-btn full-width">
                    Register
                </button>
            </form>

            <p className="auth-switch">
                Already have an account? <Link to="/login">Log in here</Link>
            </p>
        </div>
    );
}

export default RegisterPage;