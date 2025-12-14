import { useState } from 'react';
import Modal from './Modal';

function TechnologyCard({ technology, onStatusChange, onNotesChange }) {
    const [showNotesModal, setShowNotesModal] = useState(false);
    const [notesInput, setNotesInput] = useState(technology.notes || '');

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

    const handleStatusClick = () => {
        const statuses = ['not-started', 'in-progress', 'completed'];
        const currentIndex = statuses.indexOf(technology.status);
        const nextIndex = (currentIndex + 1) % statuses.length;
        onStatusChange(technology.id, statuses[nextIndex]);
    };

    const handleCompleteClick = (e) => {
        e.stopPropagation();
        onStatusChange(technology.id, 'completed');
    };

    const handleNotesSave = () => {
        onNotesChange(technology.id, notesInput);
        setShowNotesModal(false);
    };

    return (
        <>
            <div 
                className="technology-card"
                onClick={handleStatusClick}
            >
                <div className="tech-card-header">
                    <div className="tech-title-section">
                        <h3>{technology.title}</h3>
                        <span 
                            className="tech-status-badge"
                            style={{ backgroundColor: getStatusColor(technology.status) }}
                        >
                            {getStatusText(technology.status)}
                        </span>
                    </div>
                    <div className="tech-progress">
                        <div 
                            className="tech-progress-bar"
                            style={{ 
                                width: technology.status === 'completed' ? '100%' : 
                                       technology.status === 'in-progress' ? '50%' : '0%',
                                backgroundColor: getStatusColor(technology.status)
                            }}
                        />
                    </div>
                </div>
                
                <p className="tech-description">{technology.description}</p>
                
                {technology.notes && (
                    <div className="tech-notes-preview">
                        <strong>📝 Заметки:</strong> 
                        <span>{technology.notes.length > 100 
                            ? `${technology.notes.substring(0, 100)}...` 
                            : technology.notes}
                        </span>
                    </div>
                )}
                
                <div className="tech-card-actions">
                    <button 
                        onClick={handleCompleteClick}
                        className="tech-action-btn tech-action-complete"
                    >
                        ✓ Завершить
                    </button>
                    
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowNotesModal(true);
                        }}
                        className="tech-action-btn tech-action-notes"
                    >
                        📝 {technology.notes ? 'Изменить заметки' : 'Добавить заметки'}
                    </button>
                    
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onStatusChange(technology.id, 'not-started');
                        }}
                        className="tech-action-btn tech-action-reset"
                    >
                        ⟲ Сбросить
                    </button>
                </div>
            </div>

            <Modal
                isOpen={showNotesModal}
                onClose={() => setShowNotesModal(false)}
                title={`Заметки: ${technology.title}`}
            >
                <div className="notes-modal-content">
                    <textarea
                        value={notesInput}
                        onChange={(e) => setNotesInput(e.target.value)}
                        placeholder="Добавьте заметки по изучению этой технологии..."
                        rows="6"
                        className="notes-textarea"
                    />
                    <div className="notes-counter">
                        Символов: {notesInput.length}
                    </div>
                    <div className="notes-modal-actions">
                        <button 
                            onClick={handleNotesSave}
                            className="modal-btn modal-btn-primary"
                        >
                            Сохранить
                        </button>
                        <button 
                            onClick={() => setShowNotesModal(false)}
                            className="modal-btn modal-btn-secondary"
                        >
                            Отмена
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
}

export default TechnologyCard;