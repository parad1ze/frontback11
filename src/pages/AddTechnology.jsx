import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddTechnology() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'frontend',
        difficulty: 'beginner',
        notes: '',
        resources: ['']
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleResourceChange = (index, value) => {
        const newResources = [...formData.resources];
        newResources[index] = value;
        setFormData(prev => ({
            ...prev,
            resources: newResources
        }));
    };

    const addResourceField = () => {
        setFormData(prev => ({
            ...prev,
            resources: [...prev.resources, '']
        }));
    };

    const removeResourceField = (index) => {
        if (formData.resources.length > 1) {
            const newResources = formData.resources.filter((_, i) => i !== index);
            setFormData(prev => ({
                ...prev,
                resources: newResources
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.title.trim()) {
            newErrors.title = 'Название обязательно';
        } else if (formData.title.length > 100) {
            newErrors.title = 'Название не должно превышать 100 символов';
        }
        
        if (!formData.description.trim()) {
            newErrors.description = 'Описание обязательно';
        } else if (formData.description.length < 10) {
            newErrors.description = 'Описание должно содержать минимум 10 символов';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        const saved = localStorage.getItem('technologies') || '[]';
        const technologies = JSON.parse(saved);
        
        const newTechnology = {
            id: Date.now(),
            ...formData,
            status: 'not-started',
            createdAt: new Date().toISOString(),
            resources: formData.resources.filter(r => r.trim() !== '')
        };

        technologies.push(newTechnology);
        localStorage.setItem('technologies', JSON.stringify(technologies));
        
        alert('Технология успешно добавлена!');
        navigate('/technologies');
    };

    const handleCancel = () => {
        if (window.confirm('Отменить добавление технологии?')) {
            navigate('/technologies');
        }
    };

    return (
        <div className="page add-tech-page">
            <div className="page-header">
                <h1>➕ Добавить новую технологию</h1>
                <p>Заполните форму для добавления технологии в трекер</p>
            </div>

            <form onSubmit={handleSubmit} className="add-tech-form">
                <div className="form-section">
                    <h3>Основная информация</h3>
                    
                    <div className="form-group">
                        <label htmlFor="title" className="required">
                            Название технологии
                        </label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            className={`form-input ${errors.title ? 'error' : ''}`}
                            placeholder="Например: React, Node.js, TypeScript"
                        />
                        {errors.title && (
                            <span className="error-message">{errors.title}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="description" className="required">
                            Описание
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className={`form-input ${errors.description ? 'error' : ''}`}
                            placeholder="Опишите, что это за технология и зачем её изучать..."
                        />
                        {errors.description && (
                            <span className="error-message">{errors.description}</span>
                        )}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="category">Категория</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="form-input"
                            >
                                <option value="frontend">Frontend</option>
                                <option value="backend">Backend</option>
                                <option value="database">База данных</option>
                                <option value="devops">DevOps</option>
                                <option value="mobile">Mobile</option>
                                <option value="other">Другое</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="difficulty">Сложность</label>
                            <select
                                id="difficulty"
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                className="form-input"
                            >
                                <option value="beginner">Начальный</option>
                                <option value="intermediate">Средний</option>
                                <option value="advanced">Продвинутый</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Дополнительная информация</h3>
                    
                    <div className="form-group">
                        <label htmlFor="notes">Заметки</label>
                        <textarea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows="3"
                            className="form-input"
                            placeholder="Начальные заметки по изучению..."
                        />
                    </div>

                    <div className="form-group">
                        <label>Ресурсы для изучения</label>
                        <div className="resources-list">
                            {formData.resources.map((resource, index) => (
                                <div key={index} className="resource-item">
                                    <input
                                        type="url"
                                        value={resource}
                                        onChange={(e) => handleResourceChange(index, e.target.value)}
                                        className="form-input"
                                        placeholder="https://example.com/tutorial"
                                    />
                                    {formData.resources.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeResourceField(index)}
                                            className="remove-resource-btn"
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={addResourceField}
                            className="add-resource-btn"
                        >
                            ➕ Добавить ресурс
                        </button>
                        <p className="form-hint">Минимум один ресурс, максимум 5</p>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        💾 Сохранить технологию
                    </button>
                    <button 
                        type="button" 
                        onClick={handleCancel}
                        className="btn btn-secondary"
                    >
                        Отмена
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddTechnology;