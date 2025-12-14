import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function TechnologyDetail() {
    const { techId } = useParams();
    const navigate = useNavigate();
    const [technology, setTechnology] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        title: '',
        description: '',
        category: '',
        notes: ''
    });

    useEffect(() => {
        const saved = localStorage.getItem('technologies');
        if (saved) {
            const technologies = JSON.parse(saved);
            const tech = technologies.find(t => t.id === parseInt(techId));
            
            if (tech) {
                setTechnology(tech);
                setEditForm({
                    title: tech.title,
                    description: tech.description,
                    category: tech.category || 'other',
                    notes: tech.notes || ''
                });
            }
        }
    }, [techId]);

    const updateStatus = (newStatus) => {
        const saved = localStorage.getItem('technologies');
        if (saved && technology) {
            const technologies = JSON.parse(saved);
            const updated = technologies.map(tech =>
                tech.id === parseInt(techId) ? { ...tech, status: newStatus } : tech
            );
            
            localStorage.setItem('technologies', JSON.stringify(updated));
            setTechnology({ ...technology, status: newStatus });
        }
    };

    const handleSave = () => {
        const saved = localStorage.getItem('technologies');
        if (saved && technology) {
            const technologies = JSON.parse(saved);
            const updated = technologies.map(tech =>
                tech.id === parseInt(techId) ? { 
                    ...tech, 
                    ...editForm,
                    updatedAt: new Date().toISOString()
                } : tech
            );
            
            localStorage.setItem('technologies', JSON.stringify(updated));
            setTechnology({ ...technology, ...editForm });
            setIsEditing(false);
        }
    };

    const handleDelete = () => {
        if (window.confirm('Вы уверены, что хотите удалить эту технологию?')) {
            const saved = localStorage.getItem('technologies');
            if (saved) {
                const technologies = JSON.parse(saved);
                const filtered = technologies.filter(tech => tech.id !== parseInt(techId));
                localStorage.setItem('technologies', JSON.stringify(filtered));
                navigate('/technologies');
            }
        }
    };

    const getStatusText = (status) => {
        const statusMap = {
            'not-started': 'Не начато',
            'in-progress': 'В процессе',
            'completed': 'Завершено'
        };
        return statusMap[status] || status;
    };

    const getStatusColor = (status) => {
        const colorMap = {
            'not-started': '#ff6b6b',
            'in-progress': '#4ecdc4',
            'completed': '#45b7d1'
        };
        return colorMap[status] || '#ccc';
    };

    if (!technology) {
        return (
            <div className="page error-page">
                <h1>Технология не найдена</h1>
                <p>Технология с ID {techId} не существует или была удалена.</p>
                <Link to="/technologies" className="btn btn-primary">
                    ← Назад к списку
                </Link>
            </div>
        );
    }

    return (
        <div className="page detail-page">
            <div className="detail-header">
                <Link to="/technologies" className="back-link">
                    ← Назад к списку
                </Link>
                
                <div className="header-actions">
                    <button 
                        onClick={() => setIsEditing(!isEditing)}
                        className="btn btn-secondary"
                    >
                        {isEditing ? 'Отмена' : '✏️ Редактировать'}
                    </button>
                    <button 
                        onClick={handleDelete}
                        className="btn btn-danger"
                    >
                        🗑️ Удалить
                    </button>
                </div>
            </div>

            <div className="detail-content">
                {isEditing ? (
                    <div className="edit-form">
                        <div className="form-group">
                            <label>Название</label>
                            <input
                                type="text"
                                value={editForm.title}
                                onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                                className="form-input"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label>Описание</label>
                            <textarea
                                value={editForm.description}
                                onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                                rows="4"
                                className="form-input"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label>Категория</label>
                            <select
                                value={editForm.category}
                                onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                                className="form-input"
                            >
                                <option value="frontend">Frontend</option>
                                <option value="backend">Backend</option>
                                <option value="database">База данных</option>
                                <option value="devops">DevOps</option>
                                <option value="other">Другое</option>
                            </select>
                        </div>
                        
                        <div className="form-group">
                            <label>Заметки</label>
                            <textarea
                                value={editForm.notes}
                                onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                                rows="3"
                                className="form-input"
                                placeholder="Ваши заметки по изучению..."
                            />
                        </div>
                        
                        <div className="form-actions">
                            <button onClick={handleSave} className="btn btn-primary">
                                💾 Сохранить изменения
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="detail-card">
                            <div className="tech-main-info">
                                <div className="tech-title-section">
                                    <h1>{technology.title}</h1>
                                    <span 
                                        className="status-badge"
                                        style={{ backgroundColor: getStatusColor(technology.status) }}
                                    >
                                        {getStatusText(technology.status)}
                                    </span>
                                </div>
                                
                                <div className="tech-meta">
                                    {technology.category && (
                                        <span className="meta-item">
                                            <strong>Категория:</strong> {technology.category}
                                        </span>
                                    )}
                                    {technology.createdAt && (
                                        <span className="meta-item">
                                            <strong>Добавлено:</strong> {new Date(technology.createdAt).toLocaleDateString()}
                                        </span>
                                    )}
                                    {technology.updatedAt && (
                                        <span className="meta-item">
                                            <strong>Обновлено:</strong> {new Date(technology.updatedAt).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                            </div>
                            
                            <div className="tech-description-section">
                                <h3>📖 Описание</h3>
                                <p>{technology.description}</p>
                            </div>
                            
                            {technology.notes && (
                                <div className="tech-notes-section">
                                    <h3>📝 Мои заметки</h3>
                                    <div className="notes-content">
                                        {technology.notes}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="status-controls">
                            <h3>Изменить статус</h3>
                            <div className="status-buttons">
                                <button
                                    onClick={() => updateStatus('not-started')}
                                    className={`status-btn ${technology.status === 'not-started' ? 'active' : ''}`}
                                    style={{ backgroundColor: '#ff6b6b' }}
                                >
                                    📋 Не начато
                                </button>
                                <button
                                    onClick={() => updateStatus('in-progress')}
                                    className={`status-btn ${technology.status === 'in-progress' ? 'active' : ''}`}
                                    style={{ backgroundColor: '#4ecdc4' }}
                                >
                                    ⏳ В процессе
                                </button>
                                <button
                                    onClick={() => updateStatus('completed')}
                                    className={`status-btn ${technology.status === 'completed' ? 'active' : ''}`}
                                    style={{ backgroundColor: '#45b7d1' }}
                                >
                                    ✓ Завершено
                                </button>
                            </div>
                        </div>

                        <div className="related-actions">
                            <h3>Действия</h3>
                            <div className="action-buttons">
                                <button 
                                    onClick={() => {
                                        const nextStatus = technology.status === 'completed' ? 'not-started' : 
                                                         technology.status === 'in-progress' ? 'completed' : 'in-progress';
                                        updateStatus(nextStatus);
                                    }}
                                    className="action-btn"
                                >
                                    🔄 Сменить статус
                                </button>
                                
                                <Link to="/add-technology" className="action-btn">
                                    ➕ Добавить похожую
                                </Link>
                                
                                <button 
                                    onClick={() => {
                                        const data = JSON.stringify(technology, null, 2);
                                        const blob = new Blob([data], { type: 'application/json' });
                                        const url = URL.createObjectURL(blob);
                                        const a = document.createElement('a');
                                        a.href = url;
                                        a.download = `${technology.title}_export.json`;
                                        a.click();
                                    }}
                                    className="action-btn"
                                >
                                    💾 Экспорт этой технологии
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default TechnologyDetail;