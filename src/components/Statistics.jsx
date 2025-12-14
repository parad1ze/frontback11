function Statistics({ technologies }) {
    const stats = {
        total: technologies.length,
        completed: technologies.filter(t => t.status === 'completed').length,
        inProgress: technologies.filter(t => t.status === 'in-progress').length,
        notStarted: technologies.filter(t => t.status === 'not-started').length
    };

    const completionPercentage = stats.total > 0 
        ? Math.round((stats.completed / stats.total) * 100) 
        : 0;

    return (
        <div className="statistics" style={{
            backgroundColor: '#f8f9fa',
            padding: '20px',
            borderRadius: '8px',
            margin: '20px 0'
        }}>
            <h3>Статистика</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <div className="stat-item">
                    <h4 style={{ margin: '0', color: '#4CAF50' }}>{stats.completed}</h4>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>Завершено</p>
                </div>
                
                <div className="stat-item">
                    <h4 style={{ margin: '0', color: '#FF9800' }}>{stats.inProgress}</h4>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>В процессе</p>
                </div>
                
                <div className="stat-item">
                    <h4 style={{ margin: '0', color: '#F44336' }}>{stats.notStarted}</h4>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>Не начато</p>
                </div>
            </div>
            
            <div className="progress-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Общий прогресс</span>
                    <span><strong>{completionPercentage}%</strong></span>
                </div>
                
                <div style={{
                    width: '100%',
                    height: '20px',
                    backgroundColor: '#e0e0e0',
                    borderRadius: '10px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: `${completionPercentage}%`,
                        height: '100%',
                        backgroundColor: '#4CAF50',
                        transition: 'width 0.5s ease'
                    }}></div>
                </div>
            </div>
        </div>
    );
}

export default Statistics;