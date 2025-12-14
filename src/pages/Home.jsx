import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Home() {
    const [recentTech, setRecentTech] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        completed: 0,
        inProgress: 0
    });

    useEffect(() => {
        const saved = localStorage.getItem('technologies');
        if (saved) {
            const technologies = JSON.parse(saved);
            setRecentTech(technologies.slice(0, 3));
            
            const completed = technologies.filter(t => t.status === 'completed').length;
            const inProgress = technologies.filter(t => t.status === 'in-progress').length;
            
            setStats({
                total: technologies.length,
                completed,
                inProgress
            });
        }
    }, []);

    return (
        <div className="page home-page">
            <div className="hero-section">
                <h1>Добро пожаловать в трекер технологий!</h1>
                <p className="hero-subtitle">
                    Отслеживайте свой прогресс в изучении современных технологий
                </p>
                
                <div className="hero-actions">
                    <Link to="/technologies" className="btn btn-primary">
                        📚 Смотреть все технологии
                    </Link>
                    <Link to="/add-technology" className="btn btn-secondary">
                        ➕ Добавить новую
                    </Link>
                </div>
            </div>

            <div className="dashboard-cards">
                <div className="dashboard-card">
                    <h3>📊 Быстрая статистика</h3>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <span className="stat-number">{stats.total}</span>
                            <span className="stat-label">Всего технологий</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{stats.completed}</span>
                            <span className="stat-label">Завершено</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{stats.inProgress}</span>
                            <span className="stat-label">В процессе</span>
                        </div>
                    </div>
                </div>

                <div className="dashboard-card">
                    <h3>🕐 Недавние технологии</h3>
                    {recentTech.length > 0 ? (
                        <div className="recent-tech">
                            {recentTech.map(tech => (
                                <div key={tech.id} className="recent-tech-item">
                                    <Link to={`/technology/${tech.id}`} className="tech-link">
                                        <strong>{tech.title}</strong>
                                        <span className={`status-badge status-${tech.status}`}>
                                            {tech.status === 'completed' ? '✓' : 
                                             tech.status === 'in-progress' ? '⏳' : '📋'}
                                        </span>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="empty-message">Технологий пока нет</p>
                    )}
                    <Link to="/technologies" className="view-all-link">
                        Смотреть все →
                    </Link>
                </div>

                <div className="dashboard-card">
                    <h3>🚀 Быстрый старт</h3>
                    <ul className="quick-links">
                        <li>
                            <Link to="/add-technology">
                                ➕ Добавить первую технологию
                            </Link>
                        </li>
                        <li>
                            <Link to="/statistics">
                                📊 Посмотреть статистику
                            </Link>
                        </li>
                        <li>
                            <Link to="/settings">
                                ⚙️ Настроить приложение
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="features-section">
                <h2>Возможности приложения</h2>
                <div className="features-grid">
                    <div className="feature">
                        <div className="feature-icon">📱</div>
                        <h4>Отслеживание прогресса</h4>
                        <p>Статусы: "Не начато", "В процессе", "Завершено"</p>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">💾</div>
                        <h4>Автосохранение</h4>
                        <p>Все данные сохраняются в localStorage</p>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">🔍</div>
                        <h4>Поиск и фильтрация</h4>
                        <p>Быстрый поиск по названию и описанию</p>
                    </div>
                    <div className="feature">
                        <div className="feature-icon">📊</div>
                        <h4>Детальная статистика</h4>
                        <p>Графики и аналитика вашего прогресса</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;