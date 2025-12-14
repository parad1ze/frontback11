import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Settings() {
    const navigate = useNavigate();
    const [settings, setSettings] = useState({
        theme: 'light',
        notifications: true,
        autoSave: true,
        language: 'ru',
        defaultCategory: 'frontend',
        defaultDifficulty: 'beginner'
    });
    const [isChanged, setIsChanged] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('appSettings');
        if (saved) {
            setSettings(JSON.parse(saved));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;
        
        setSettings(prev => ({
            ...prev,
            [name]: newValue
        }));
        setIsChanged(true);
    };

    const handleSave = () => {
        localStorage.setItem('appSettings', JSON.stringify(settings));
        setIsChanged(false);
        alert('Настройки сохранены!');
        
        if (settings.theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    };

    const handleReset = () => {
        if (window.confirm('Сбросить все настройки к значениям по умолчанию?')) {
            const defaultSettings = {
                theme: 'light',
                notifications: true,
                autoSave: true,
                language: 'ru',
                defaultCategory: 'frontend',
                defaultDifficulty: 'beginner'
            };
            setSettings(defaultSettings);
            localStorage.setItem('appSettings', JSON.stringify(defaultSettings));
            setIsChanged(false);
        }
    };

    const handleClearData = () => {
        if (window.confirm('⚠️ ВНИМАНИЕ: Это удалит ВСЕ данные приложения! Продолжить?')) {
            localStorage.clear();
            alert('Все данные очищены. Приложение будет перезагружено.');
            window.location.reload();
        }
    };

    const handleExportAll = () => {
        const allData = {
            settings: settings,
            technologies: JSON.parse(localStorage.getItem('technologies') || '[]'),
            exportedAt: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(allData, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tech_tracker_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const imported = JSON.parse(event.target.result);
                
                if (imported.settings) {
                    setSettings(imported.settings);
                    localStorage.setItem('appSettings', JSON.stringify(imported.settings));
                }
                
                if (imported.technologies) {
                    localStorage.setItem('technologies', JSON.stringify(imported.technologies));
                }
                
                alert('Данные успешно импортированы!');
                window.location.reload();
            } catch (error) {
                alert('Ошибка импорта: неверный формат файла');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    return (
        <div className="page settings-page">
            <div className="page-header">
                <h1>⚙️ Настройки приложения</h1>
                <p>Настройте приложение под свои предпочтения</p>
            </div>

            <div className="settings-sections">
                <div className="settings-section">
                    <h3>🎨 Внешний вид</h3>
                    
                    <div className="setting-group">
                        <label htmlFor="theme">Тема оформления</label>
                        <select
                            id="theme"
                            name="theme"
                            value={settings.theme}
                            onChange={handleChange}
                            className="setting-input"
                        >
                            <option value="light">🌞 Светлая</option>
                            <option value="dark">🌙 Тёмная</option>
                            <option value="auto">🤖 Авто</option>
                        </select>
                        <p className="setting-description">
                            Выберите тему оформления приложения
                        </p>
                    </div>

                    <div className="setting-group">
                        <label htmlFor="language">Язык интерфейса</label>
                        <select
                            id="language"
                            name="language"
                            value={settings.language}
                            onChange={handleChange}
                            className="setting-input"
                        >
                            <option value="ru">🇷🇺 Русский</option>
                            <option value="en">🇺🇸 English</option>
                        </select>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>⚡ Поведение приложения</h3>
                    
                    <div className="setting-group checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                name="notifications"
                                checked={settings.notifications}
                                onChange={handleChange}
                                className="checkbox-input"
                            />
                            <span className="checkbox-text">
                                📢 Показывать уведомления
                            </span>
                        </label>
                        <p className="setting-description">
                            Уведомления о завершении технологий и напоминания
                        </p>
                    </div>

                    <div className="setting-group checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                name="autoSave"
                                checked={settings.autoSave}
                                onChange={handleChange}
                                className="checkbox-input"
                            />
                            <span className="checkbox-text">
                                💾 Автосохранение
                            </span>
                        </label>
                        <p className="setting-description">
                            Автоматически сохранять изменения в localStorage
                        </p>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>📝 Настройки по умолчанию</h3>
                    
                    <div className="setting-group">
                        <label htmlFor="defaultCategory">Категория по умолчанию</label>
                        <select
                            id="defaultCategory"
                            name="defaultCategory"
                            value={settings.defaultCategory}
                            onChange={handleChange}
                            className="setting-input"
                        >
                            <option value="frontend">Frontend</option>
                            <option value="backend">Backend</option>
                            <option value="database">База данных</option>
                            <option value="devops">DevOps</option>
                            <option value="other">Другое</option>
                        </select>
                    </div>

                    <div className="setting-group">
                        <label htmlFor="defaultDifficulty">Сложность по умолчанию</label>
                        <select
                            id="defaultDifficulty"
                            name="defaultDifficulty"
                            value={settings.defaultDifficulty}
                            onChange={handleChange}
                            className="setting-input"
                        >
                            <option value="beginner">Начальный</option>
                            <option value="intermediate">Средний</option>
                            <option value="advanced">Продвинутый</option>
                        </select>
                    </div>
                </div>

                <div className="settings-section">
                    <h3>💾 Управление данными</h3>
                    
                    <div className="data-actions">
                        <button 
                            onClick={handleExportAll}
                            className="btn btn-primary"
                        >
                            💾 Создать резервную копию
                        </button>
                        
                        <label className="btn btn-secondary file-input-label">
                            📥 Импорт данных
                            <input
                                type="file"
                                accept=".json"
                                onChange={handleImport}
                                style={{ display: 'none' }}
                            />
                        </label>
                        
                        <button 
                            onClick={handleClearData}
                            className="btn btn-danger"
                        >
                            🗑️ Очистить все данные
                        </button>
                        
                        <button 
                            onClick={handleReset}
                            className="btn btn-outline"
                        >
                            🔄 Сбросить настройки
                        </button>
                    </div>
                    
                    <div className="data-info">
                        <h4>Информация о данных</h4>
                        <ul>
                            <li>
                                <strong>Технологий:</strong> {JSON.parse(localStorage.getItem('technologies') || '[]').length}
                            </li>
                            <li>
                                <strong>Размер данных:</strong> {Math.round((localStorage.getItem('technologies')?.length || 0) / 1024)} KB
                            </li>
                            <li>
                                <strong>Последнее сохранение:</strong> {new Date().toLocaleString()}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="settings-footer">
                <div className="save-actions">
                    {isChanged && (
                        <div className="changes-notice">
                            ⚠️ Есть несохранённые изменения
                        </div>
                    )}
                    
                    <button 
                        onClick={handleSave}
                        disabled={!isChanged}
                        className={`btn btn-primary ${!isChanged ? 'disabled' : ''}`}
                    >
                        💾 Сохранить изменения
                    </button>
                    
                    <button 
                        onClick={() => navigate('/')}
                        className="btn btn-secondary"
                    >
                        ← Назад
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Settings;