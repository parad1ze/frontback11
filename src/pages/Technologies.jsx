import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import TechnologyCard from '../components/TechnologyCard';

function Technologies() {
    const [technologies, setTechnologies] = useState([]);
    const [filteredTech, setFilteredTech] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        const saved = localStorage.getItem('technologies');
        if (saved) {
            const data = JSON.parse(saved);
            setTechnologies(data);
            setFilteredTech(data);
        }

        const query = searchParams.get('search') || '';
        const status = searchParams.get('status') || 'all';
        
        setSearchQuery(query);
        setFilterStatus(status);
    }, []);

    useEffect(() => {
        let filtered = technologies;

        if (searchQuery) {
            filtered = filtered.filter(tech =>
                tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                tech.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (filterStatus !== 'all') {
            filtered = filtered.filter(tech => tech.status === filterStatus);
        }

        setFilteredTech(filtered);
    }, [searchQuery, filterStatus, technologies]);

    const updateStatus = (techId, newStatus) => {
        const updated = technologies.map(tech =>
            tech.id === techId ? { ...tech, status: newStatus } : tech
        );
        setTechnologies(updated);
        localStorage.setItem('technologies', JSON.stringify(updated));
    };

    const updateNotes = (techId, newNotes) => {
        const updated = technologies.map(tech =>
            tech.id === techId ? { ...tech, notes: newNotes } : tech
        );
        setTechnologies(updated);
        localStorage.setItem('technologies', JSON.stringify(updated));
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);
        setSearchParams({ search: value, status: filterStatus });
    };

    const handleFilterChange = (status) => {
        setFilterStatus(status);
        setSearchParams({ search: searchQuery, status });
    };

    const stats = {
        all: technologies.length,
        completed: technologies.filter(t => t.status === 'completed').length,
        inProgress: technologies.filter(t => t.status === 'in-progress').length,
        notStarted: technologies.filter(t => t.status === 'not-started').length
    };

    return (
        <div className="page technologies-page">
            <div className="page-header">
                <h1>📚 Все технологии</h1>
                <div className="header-actions">
                    <Link to="/add-technology" className="btn btn-primary">
                        ➕ Добавить технологию
                    </Link>
                </div>
            </div>

            <div className="search-filters">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="🔍 Поиск технологий..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                        className="search-input"
                    />
                    {searchQuery && (
                        <button 
                            onClick={() => {
                                setSearchQuery('');
                                setSearchParams({ status: filterStatus });
                            }}
                            className="search-clear"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <div className="filter-tabs">
                    <button
                        onClick={() => handleFilterChange('all')}
                        className={`filter-tab ${filterStatus === 'all' ? 'active' : ''}`}
                    >
                        Все ({stats.all})
                    </button>
                    <button
                        onClick={() => handleFilterChange('not-started')}
                        className={`filter-tab ${filterStatus === 'not-started' ? 'active' : ''}`}
                    >
                        Не начато ({stats.notStarted})
                    </button>
                    <button
                        onClick={() => handleFilterChange('in-progress')}
                        className={`filter-tab ${filterStatus === 'in-progress' ? 'active' : ''}`}
                    >
                        В процессе ({stats.inProgress})
                    </button>
                    <button
                        onClick={() => handleFilterChange('completed')}
                        className={`filter-tab ${filterStatus === 'completed' ? 'active' : ''}`}
                    >
                        Завершено ({stats.completed})
                    </button>
                </div>
            </div>

            <div className="results-info">
                <p>
                    Найдено: <strong>{filteredTech.length}</strong> из {technologies.length} технологий
                    {searchQuery && ` по запросу "${searchQuery}"`}
                </p>
            </div>

            {filteredTech.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <h3>Технологии не найдены</h3>
                    <p>Попробуйте изменить поисковый запрос или фильтр</p>
                    <div className="empty-actions">
                        <button 
                            onClick={() => {
                                setSearchQuery('');
                                setFilterStatus('all');
                                setSearchParams({});
                            }}
                            className="btn btn-secondary"
                        >
                            Сбросить фильтры
                        </button>
                        <Link to="/add-technology" className="btn btn-primary">
                            ➕ Добавить технологию
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="technologies-grid">
                    {filteredTech.map(tech => (
                        <TechnologyCard
                            key={tech.id}
                            technology={tech}
                            onStatusChange={updateStatus}
                            onNotesChange={updateNotes}
                        />
                    ))}
                </div>
            )}

            <div className="page-footer">
                <div className="export-section">
                    <button 
                        onClick={() => {
                            const data = JSON.stringify(technologies, null, 2);
                            const blob = new Blob([data], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = 'technologies_export.json';
                            a.click();
                        }}
                        className="btn btn-outline"
                    >
                        💾 Экспорт всех данных
                    </button>
                    <p className="export-note">
                        Всего технологий: {technologies.length} | 
                        Завершено: {stats.completed} | 
                        В процессе: {stats.inProgress}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Technologies;