import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navigation({ isLoggedIn, username, onLogout }) {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <nav className="navigation">
            <div className="nav-brand">
                <Link to="/" className="brand-link">
                    <span className="brand-icon">🚀</span>
                    <h2>Трекер технологий</h2>
                </Link>
            </div>

            <ul className="nav-menu">
                <li>
                    <Link 
                        to="/" 
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        <span className="nav-icon">🏠</span>
                        Главная
                    </Link>
                </li>
                
                <li>
                    <Link 
                        to="/technologies" 
                        className={`nav-link ${location.pathname.startsWith('/technologies') ? 'active' : ''}`}
                    >
                        <span className="nav-icon">📚</span>
                        Технологии
                    </Link>
                </li>
                
                <li>
                    <Link 
                        to="/add-technology" 
                        className={`nav-link ${location.pathname === '/add-technology' ? 'active' : ''}`}
                    >
                        <span className="nav-icon">➕</span>
                        Добавить
                    </Link>
                </li>
                
                <li>
                    <Link 
                        to="/statistics" 
                        className={`nav-link ${location.pathname === '/statistics' ? 'active' : ''}`}
                    >
                        <span className="nav-icon">📊</span>
                        Статистика
                    </Link>
                </li>
                
                {isLoggedIn && (
                    <li>
                        <Link 
                            to="/dashboard" 
                            className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                        >
                            <span className="nav-icon">⚙️</span>
                            Панель
                        </Link>
                    </li>
                )}
            </ul>

            <div className="nav-auth">
                {isLoggedIn ? (
                    <div className="user-menu">
                        <span className="username">👤 {username}</span>
                        <button onClick={handleLogout} className="logout-btn">
                            Выйти
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="login-btn">
                        Войти
                    </Link>
                )}
            </div>
        </nav>
    );
}

export default Navigation;