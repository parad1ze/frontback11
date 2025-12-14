import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Statistics() {
    const [technologies, setTechnologies] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        completed: 0,
        inProgress: 0,
        notStarted: 0
    });
    const [categoryStats, setCategoryStats] = useState({});
    const [difficultyStats, setDifficultyStats] = useState({});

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

            const categories = data.reduce((acc, tech) => {
                acc[tech.category] = (acc[tech.category] || 0) + 1;
                return acc;
            }, {});
            setCategoryStats(categories);

            const difficulties = data.reduce((acc, tech) => {
                acc[tech.difficulty] = (acc[tech.difficulty] || 0) + 1;
                return acc;
            }, {});
            setDifficultyStats(difficulties);
        }
    }, []);

    const completionPercentage = stats.total > 0 
        ? Math.round((stats.completed / stats.total) * 100) 
        : 0;

    const inProgressPercentage = stats.total > 0 
        ? Math.round((stats.inProgress / stats.total) * 100) 
        : 0;

    const getProgressColor = (percentage) => {
        if (percentage >= 70) return '#4CAF50';
        if (percentage >= 40) return '#FF9800';
        return '#F44336';
    };

    return (
        <div className="page statistics-page">
            <div className="page-header">
                <h1>📊 Статистика</h1>
                <p>Анализ вашего прогресса в изучении технологий</p>
            </div>

            <div className="stats-overview">
                <div className="stat-card">
                    <div className="stat-icon">📚</div>
                    <div className="stat-content">
                        <h3>{stats.total}</h3>
                        <p>Всего технологий</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">✓</div>
                    <div className="stat-content">
                        <h3>{stats.completed}</h3>
                        <p>Завершено</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-content">
                        <h3>{stats.inProgress}</h3>
                        <p>В процессе</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">📋</div>
                    <div className="stat-content">
                        <h3>{stats.notStarted}</h3>
                        <p>Не начато</p>
                    </div>
                </div>
            </div>

            <div className="progress-section">
                <h2>Общий прогресс: {completionPercentage}%</h2>
                <div className="progress-bar-large">
                    <div 
                        className="progress-fill"
                        style={{
                            width: `${completionPercentage}%`,
                            backgroundColor: getProgressColor(completionPercentage)
                        }}
                    ></div>
                </div>
                <div className="progress-labels">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>📈 Распределение по статусам</h3>
                    <div className="chart-bars">
                        <div className="chart-bar">
                            <div className="bar-label">Завершено</div>
                            <div className="bar-container">
                                <div 
                                    className="bar-fill"
                                    style={{
                                        width: `${completionPercentage}%`,
                                        backgroundColor: '#4CAF50'
                                    }}
                                ></div>
                            </div>
                            <div className="bar-value">{stats.completed} ({completionPercentage}%)</div>
                        </div>
                        
                        <div className="chart-bar">
                            <div className="bar-label">В процессе</div>
                            <div className="bar-container">
                                <div 
                                    className="bar-fill"
                                    style={{
                                        width: `${inProgressPercentage}%`,
                                        backgroundColor: '#FF9800'
                                    }}
                                ></div>
                            </div>
                            <div className="bar-value">{stats.inProgress} ({inProgressPercentage}%)</div>
                        </div>
                        
                        <div className="chart-bar">
                            <div className="bar-label">Не начато</div>
                            <div className="bar-container">
                                <div 
                                    className="bar-fill"
                                    style={{
                                        width: `${100 - completionPercentage - inProgressPercentage}%`,
                                        backgroundColor: '#F44336'
                                    }}
                                ></div>
                            </div>
                            <div className="bar-value">
                                {stats.notStarted} ({100 - completionPercentage - inProgressPercentage}%)
                            </div>
                        </div>
                    </div>
                </div>

                <div className="chart-card">
                    <h3>🗂️ По категориям</h3>
                    <div className="category-list">
                        {Object.entries(categoryStats).map(([category, count]) => {
                            const percentage = Math.round((count / stats.total) * 100);
                            return (
                                <div key={category} className="category-item">
                                    <div className="category-header">
                                        <span className="category-name">{category}</span>
                                        <span className="category-count">{count} ({percentage}%)</span>
                                    </div>
                                    <div className="category-bar">
                                        <div 
                                            className="category-bar-fill"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="chart-card">
                    <h3>⚡ По сложности</h3>
                    <div className="difficulty-list">
                        {Object.entries(difficultyStats).map(([difficulty, count]) => {
                            const percentage = Math.round((count / stats.total) * 100);
                            const difficultyText = {
                                'beginner': 'Начальный',
                                'intermediate': 'Средний',
                                'advanced': 'Продвинутый'
                            }[difficulty] || difficulty;
                            
                            const difficultyColor = {
                                'beginner': '#4CAF50',
                                'intermediate': '#FF9800',
                                'advanced': '#F44336'
                            }[difficulty] || '#666';
                            
                            return (
                                <div key={difficulty} className="difficulty-item">
                                    <div className="difficulty-info">
                                        <span 
                                            className="difficulty-dot"
                                            style={{ backgroundColor: difficultyColor }}
                                        ></span>
                                        <span className="difficulty-name">{difficultyText}</span>
                                        <span className="difficulty-count">{count}</span>
                                    </div>
                                    <div className="difficulty-bar">
                                        <div 
                                            className="difficulty-bar-fill"
                                            style={{ 
                                                width: `${percentage}%`,
                                                backgroundColor: difficultyColor
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="chart-card">
                    <h3>📅 Активность</h3>
                    <div className="activity-stats">
                        <div className="activity-item">
                            <div className="activity-icon">📅</div>
                            <div className="activity-content">
                                <h4>Последнее обновление</h4>
                                <p>{technologies.length > 0 
                                    ? new Date(technologies[technologies.length - 1].createdAt).toLocaleDateString()
                                    : 'Нет данных'
                                }</p>
                            </div>
                        </div>
                        
                        <div className="activity-item">
                            <div className="activity-icon">📝</div>
                            <div className="activity-content">
                                <h4>Технологий с заметками</h4>
                                <p>{technologies.filter(t => t.notes && t.notes.trim()).length}</p>
                            </div>
                        </div>
                        
                        <div className="activity-item">
                            <div className="activity-icon">🔗</div>
                            <div className="activity-content">
                                <h4>Всего ресурсов</h4>
                                <p>{technologies.reduce((acc, tech) => 
                                    acc + (tech.resources ? tech.resources.length : 0), 0
                                )}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="recommendations">
                <h3>💡 Рекомендации</h3>
                <div className="recommendations-list">
                    {stats.notStarted > 0 && (
                        <div className="recommendation">
                            <span className="rec-icon">🎯</span>
                            <div className="rec-content">
                                <h4>Начните изучение</h4>
                                <p>У вас есть {stats.notStarted} технологий, которые ещё не начаты</p>
                                <Link to="/technologies?status=not-started" className="rec-link">
                                    Посмотреть не начатые →
                                </Link>
                            </div>
                        </div>
                    )}
                    
                    {stats.inProgress > 0 && (
                        <div className="recommendation">
                            <span className="rec-icon">⚡</span>
                            <div className="rec-content">
                                <h4>Продолжайте изучение</h4>
                                <p>У вас {stats.inProgress} технологий в процессе изучения</p>
                                <Link to="/technologies?status=in-progress" className="rec-link">
                                    Продолжить изучение →
                                </Link>
                            </div>
                        </div>
                    )}
                    
                    {stats.completed > 0 && (
                        <div className="recommendation">
                            <span className="rec-icon">🎉</span>
                            <div className="rec-content">
                                <h4>Поздравляем!</h4>
                                <p>Вы завершили изучение {stats.completed} технологий</p>
                                <Link to="/technologies?status=completed" className="rec-link">
                                    Посмотреть завершённые →
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="export-section">
                <h3>📤 Экспорт данных</h3>
                <div className="export-options">
                    <button 
                        onClick={() => {
                            const data = JSON.stringify(technologies, null, 2);
                            const blob = new Blob([data], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `technologies_stats_${new Date().toISOString().split('T')[0]}.json`;
                            a.click();
                        }}
                        className="btn btn-primary"
                    >
                        💾 Экспорт всех данных с статистикой
                    </button>
                    
                    <button 
                        onClick={() => {
                            const statsData = {
                                exportedAt: new Date().toISOString(),
                                statistics: stats,
                                categoryStats,
                                difficultyStats
                            };
                            const data = JSON.stringify(statsData, null, 2);
                            const blob = new Blob([data], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `statistics_${new Date().toISOString().split('T')[0]}.json`;
                            a.click();
                        }}
                        className="btn btn-secondary"
                    >
                        📊 Экспорт только статистики
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Statistics;