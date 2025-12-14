import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
    const [technologies, setTechnologies] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        completed: 0,
        inProgress: 0,
        notStarted: 0
    });
    const [recentActivity, setRecentActivity] = useState([]);
    const [userStats, setUserStats] = useState({
        totalHours: 0,
        avgCompletionTime: 0,
        productivity: 0
    });

    useEffect(() => {
        const saved = localStorage.getItem('technologies');
        if (saved) {
            const data = JSON.parse(saved);
            setTechnologies(data);
            
            const completed = data.filter(t => t.status === 'completed').length;
            const inProgress = data.filter(t => t.status === 'in-progress').length;
            const notStarted = data.filter(t => t.status === 'not-started').length;
            
            setStats({
                total: data.length,
                completed,
                inProgress,
                notStarted
            });

            const activity = [...data]
                .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
                .slice(0, 5);
            setRecentActivity(activity);

            const totalHours = data.reduce((acc, tech) => {
                const difficultyHours = {
                    'beginner': 10,
                    'intermediate': 30,
                    'advanced': 50
                };
                return acc + (difficultyHours[tech.difficulty] || 20);
            }, 0);

            const completedTech = data.filter(t => t.status === 'completed');
            const avgCompletionTime = completedTech.length > 0 
                ? Math.round(totalHours / completedTech.length)
                : 0;

            const productivity = stats.total > 0 
                ? Math.round((stats.completed / stats.total) * 100)
                : 0;

            setUserStats({
                totalHours,
                avgCompletionTime,
                productivity
            });
        }
    }, [stats.total, stats.completed]);

    const getCompletionPercentage = () => {
        return stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
    };

    const getCategoryDistribution = () => {
        const categories = technologies.reduce((acc, tech) => {
            acc[tech.category] = (acc[tech.category] || 0) + 1;
            return acc;
        }, {});

        return Object.entries(categories).map(([category, count]) => ({
            category,
            count,
            percentage: Math.round((count / stats.total) * 100)
        }));
    };

    const handleQuickAction = (action) => {
        switch (action) {
            case 'markAllCompleted':
                const allCompleted = technologies.map(tech => ({
                    ...tech,
                    status: 'completed',
                    updatedAt: new Date().toISOString()
                }));
                localStorage.setItem('technologies', JSON.stringify(allCompleted));
                setTechnologies(allCompleted);
                alert('Все технологии отмечены как завершённые!');
                break;
                
            case 'resetAll':
                const allReset = technologies.map(tech => ({
                    ...tech,
                    status: 'not-started',
                    updatedAt: new Date().toISOString()
                }));
                localStorage.setItem('technologies', JSON.stringify(allReset));
                setTechnologies(allReset);
                alert('Статусы всех технологий сброшены!');
                break;
                
            case 'exportData':
                const exportData = {
                    exportedAt: new Date().toISOString(),
                    statistics: stats,
                    technologies: technologies,
                    userStats: userStats
                };
                const dataStr = JSON.stringify(exportData, null, 2);
                const blob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `dashboard_export_${new Date().toISOString().split('T')[0]}.json`;
                a.click();
                break;
        }
    };

    return (
        <div className="page dashboard-page">
            <div className="dashboard-header">
                <h1>📊 Панель управления</h1>
                <p>Обзор вашего прогресса и управление данными</p>
            </div>

            <div className="dashboard-grid">
                <div className="dashboard-card">
                    <h3>📈 Общая статистика</h3>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-value">{stats.total}</div>
                            <div className="stat-label">Всего технологий</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">{stats.completed}</div>
                            <div className="stat-label">Завершено</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">{stats.inProgress}</div>
                            <div className="stat-label">В процессе</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">{stats.notStarted}</div>
                            <div className="stat-label">Не начато</div>
                        </div>
                    </div>
                </div>

                <div className="dashboard-card">
                    <h3>🎯 Прогресс</h3>
                    <div className="progress-section">
                        <div className="progress-header">
                            <span>Общий прогресс</span>
                            <span>{getCompletionPercentage()}%</span>
                        </div>
                        <div className="progress-bar">
                            <div 
                                className="progress-fill"
                                style={{ width: `${getCompletionPercentage()}%` }}
                            ></div>
                        </div>
                    </div>
                    
                    <div className="user-stats">
                        <div className="user-stat">
                            <span className="stat-icon">⏱️</span>
                            <div className="stat-content">
                                <div className="stat-title">Общее время</div>
                                <div className="stat-number">{userStats.totalHours} ч</div>
                            </div>
                        </div>
                        <div className="user-stat">
                            <span className="stat-icon">📅</span>
                            <div className="stat-content">
                                <div className="stat-title">Среднее время</div>
                                <div className="stat-number">{userStats.avgCompletionTime} ч</div>
                            </div>
                        </div>
                        <div className="user-stat">
                            <span className="stat-icon">⚡</span>
                            <div className="stat-content">
                                <div className="stat-title">Продуктивность</div>
                                <div className="stat-number">{userStats.productivity}%</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="dashboard-card">
                    <h3>⚡ Быстрые действия</h3>
                    <div className="quick-actions">
                        <button 
                            onClick={() => handleQuickAction('markAllCompleted')}
                            className="action-btn success"
                        >
                            ✓ Отметить все как выполненные
                        </button>
                        <button 
                            onClick={() => handleQuickAction('resetAll')}
                            className="action-btn warning"
                        >
                            ⟲ Сбросить все статусы
                        </button>
                        <button 
                            onClick={() => handleQuickAction('exportData')}
                            className="action-btn info"
                        >
                            💾 Экспорт всех данных
                        </button>
                        <Link to="/settings" className="action-btn secondary">
                            ⚙️ Настройки приложения
                        </Link>
                    </div>
                </div>

                <div className="dashboard-card">
                    <h3>🗂️ Распределение по категориям</h3>
                    <div className="category-distribution">
                        {getCategoryDistribution().map((item) => (
                            <div key={item.category} className="category-item">
                                <div className="category-header">
                                    <span className="category-name">{item.category}</span>
                                    <span className="category-count">{item.count}</span>
                                </div>
                                <div className="category-bar">
                                    <div 
                                        className="category-bar-fill"
                                        style={{ width: `${item.percentage}%` }}
                                    ></div>
                                </div>
                                <div className="category-percentage">
                                    {item.percentage}%
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="dashboard-card">
                    <h3>📅 Недавняя активность</h3>
                    <div className="recent-activity">
                        {recentActivity.length > 0 ? (
                            <div className="activity-list">
                                {recentActivity.map((tech) => (
                                    <div key={tech.id} className="activity-item">
                                        <Link to={`/technology/${tech.id}`} className="activity-link">
                                            <div className="activity-title">{tech.title}</div>
                                            <div className="activity-meta">
                                                <span className={`activity-status status-${tech.status}`}>
                                                    {tech.status === 'completed' ? '✓' : 
                                                     tech.status === 'in-progress' ? '⏳' : '📋'}
                                                </span>
                                                <span className="activity-date">
                                                    {new Date(tech.updatedAt || tech.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="empty-message">Активности пока нет</p>
                        )}
                        <Link to="/technologies" className="view-all-link">
                            Показать все технологии →
                        </Link>
                    </div>
                </div>

                <div className="dashboard-card">
                    <h3>📋 Предстоящие задачи</h3>
                    <div className="upcoming-tasks">
                        {technologies
                            .filter(tech => tech.status !== 'completed')
                            .slice(0, 3)
                            .map(tech => (
                                <div key={tech.id} className="task-item">
                                    <div className="task-info">
                                        <div className="task-title">{tech.title}</div>
                                        <div className="task-category">{tech.category}</div>
                                    </div>
                                    <Link 
                                        to={`/technology/${tech.id}`}
                                        className="task-action"
                                    >
                                        Перейти →
                                    </Link>
                                </div>
                            ))
                        }
                        {technologies.filter(tech => tech.status !== 'completed').length === 0 && (
                            <p className="empty-message">Все задачи завершены! 🎉</p>
                        )}
                        <Link to="/add-technology" className="add-task-link">
                            ➕ Добавить новую задачу
                        </Link>
                    </div>
                </div>
            </div>

            <div className="dashboard-summary">
                <h3>📊 Итоговый отчёт</h3>
                <div className="summary-content">
                    <div className="summary-item">
                        <span className="summary-label">Общий прогресс:</span>
                        <span className="summary-value">{getCompletionPercentage()}%</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Технологий изучено:</span>
                        <span className="summary-value">{stats.completed} из {stats.total}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Осталось изучить:</span>
                        <span className="summary-value">{stats.notStarted + stats.inProgress}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Продуктивность:</span>
                        <span className={`summary-value ${userStats.productivity > 50 ? 'good' : 'warning'}`}>
                            {userStats.productivity}%
                        </span>
                    </div>
                </div>
                <div className="summary-actions">
                    <button 
                        onClick={() => {
                            const report = {
                                date: new Date().toISOString(),
                                stats,
                                userStats,
                                completionPercentage: getCompletionPercentage()
                            };
                            const dataStr = JSON.stringify(report, null, 2);
                            const blob = new Blob([dataStr], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `report_${new Date().toISOString().split('T')[0]}.json`;
                            a.click();
                        }}
                        className="btn btn-primary"
                    >
                        📄 Создать отчёт
                    </button>
                    <Link to="/statistics" className="btn btn-secondary">
                        📈 Подробная статистика
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;