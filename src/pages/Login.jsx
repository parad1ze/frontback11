import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Login({ onLogin }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        rememberMe: false
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const from = location.state?.from?.pathname || '/';

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Имитация запроса к API
        setTimeout(() => {
            if (formData.username === 'admin' && formData.password === 'password') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', formData.username);
                
                if (formData.rememberMe) {
                    localStorage.setItem('rememberMe', 'true');
                }
                
                onLogin(formData.username);
                navigate(from, { replace: true });
            } else if (formData.username === 'user' && formData.password === '123456') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', formData.username);
                localStorage.setItem('userRole', 'user');
                
                if (formData.rememberMe) {
                    localStorage.setItem('rememberMe', 'true');
                }
                
                onLogin(formData.username);
                navigate(from, { replace: true });
            } else {
                setError('Неверное имя пользователя или пароль');
            }
            setIsLoading(false);
        }, 1000);
    };

    const handleDemoLogin = (role) => {
        const demoUsers = {
            admin: { username: 'admin', password: 'password' },
            user: { username: 'user', password: '123456' }
        };

        setFormData(demoUsers[role]);
    };

    return (
        <div className="page login-page">
            <div className="login-container">
                <div className="login-header">
                    <h1>🔐 Вход в систему</h1>
                    <p>Войдите в свой аккаунт для доступа ко всем функциям</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <div className="error-message">
                            ⚠️ {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="username">Имя пользователя</label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            value={formData.username}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Введите имя пользователя"
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Пароль</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Введите пароль"
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-options">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                name="rememberMe"
                                checked={formData.rememberMe}
                                onChange={handleChange}
                                className="checkbox-input"
                                disabled={isLoading}
                            />
                            <span className="checkbox-text">Запомнить меня</span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        className={`btn btn-primary login-btn ${isLoading ? 'loading' : ''}`}
                        disabled={isLoading}
                    >
                        {isLoading ? '⏳ Вход...' : '🚀 Войти'}
                    </button>
                </form>

                <div className="demo-section">
                    <h3>👥 Демо аккаунты</h3>
                    <div className="demo-buttons">
                        <button
                            onClick={() => handleDemoLogin('admin')}
                            className="btn demo-btn admin-btn"
                            disabled={isLoading}
                        >
                            👑 Администратор
                        </button>
                        <button
                            onClick={() => handleDemoLogin('user')}
                            className="btn demo-btn user-btn"
                            disabled={isLoading}
                        >
                            👤 Обычный пользователь
                        </button>
                    </div>
                    <div className="demo-credentials">
                        <div className="credential">
                            <strong>Администратор:</strong> admin / password
                        </div>
                        <div className="credential">
                            <strong>Пользователь:</strong> user / 123456
                        </div>
                    </div>
                </div>

                <div className="login-footer">
                    <p>
                        Нет аккаунта?{' '}
                        <button 
                            onClick={() => alert('Регистрация в демо-версии не требуется')}
                            className="link-btn"
                        >
                            Создать аккаунт
                        </button>
                    </p>
                    <button 
                        onClick={() => navigate('/')}
                        className="btn btn-secondary"
                    >
                        ← Вернуться на главную
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Login;