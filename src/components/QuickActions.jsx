import { useState } from 'react';
import Modal from './Modal';

function QuickActions({ 
    technologies, 
    onMarkAllCompleted, 
    onResetAll, 
    onExportData 
}) {
    const [showExportModal, setShowExportModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [actionType, setActionType] = useState('');

    const handleExport = () => {
        const data = {
            exportedAt: new Date().toISOString(),
            totalTechnologies: technologies.length,
            technologies: technologies
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `technologies_export_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setShowExportModal(true);
    };

    const handleMassAction = (type) => {
        setActionType(type);
        setShowConfirmModal(true);
    };

    const confirmAction = () => {
        if (actionType === 'complete') {
            onMarkAllCompleted();
        } else if (actionType === 'reset') {
            onResetAll();
        }
        setShowConfirmModal(false);
        setActionType('');
    };

    const stats = {
        total: technologies.length,
        completed: technologies.filter(t => t.status === 'completed').length,
        inProgress: technologies.filter(t => t.status === 'in-progress').length,
        notStarted: technologies.filter(t => t.status === 'not-started').length
    };

    return (
        <div className="quick-actions">
            <div className="quick-actions-header">
                <h3>⚡ Быстрые действия</h3>
                <div className="action-stats">
                    <span>✓ {stats.completed}</span>
                    <span>⏳ {stats.inProgress}</span>
                    <span>📋 {stats.notStarted}</span>
                </div>
            </div>
            
            <div className="action-buttons-grid">
                <button 
                    onClick={() => handleMassAction('complete')}
                    className="action-btn action-btn-success"
                >
                    <span className="action-icon">✓</span>
                    <span className="action-text">Отметить все как выполненные</span>
                </button>
                
                <button 
                    onClick={() => handleMassAction('reset')}
                    className="action-btn action-btn-warning"
                >
                    <span className="action-icon">↺</span>
                    <span className="action-text">Сбросить все статусы</span>
                </button>
                
                <button 
                    onClick={handleExport}
                    className="action-btn action-btn-info"
                >
                    <span className="action-icon">💾</span>
                    <span className="action-text">Экспорт данных</span>
                </button>
            </div>

            <Modal
                isOpen={showExportModal}
                onClose={() => setShowExportModal(false)}
                title="✅ Экспорт завершен"
            >
                <div className="modal-export-content">
                    <p>Данные успешно экспортированы в JSON файл!</p>
                    <p><strong>Статистика экспорта:</strong></p>
                    <ul>
                        <li>Всего технологий: {technologies.length}</li>
                        <li>Завершено: {stats.completed}</li>
                        <li>В процессе: {stats.inProgress}</li>
                        <li>Не начато: {stats.notStarted}</li>
                    </ul>
                    <button 
                        onClick={() => setShowExportModal(false)}
                        className="modal-btn"
                    >
                        Закрыть
                    </button>
                </div>
            </Modal>

            <Modal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                title="⚠️ Подтверждение действия"
            >
                <div className="modal-confirm-content">
                    <p>
                        {actionType === 'complete' 
                            ? 'Вы уверены, что хотите отметить все технологии как выполненные?'
                            : 'Вы уверены, что хотите сбросить статусы всех технологий?'
                        }
                    </p>
                    <div className="modal-confirm-buttons">
                        <button 
                            onClick={confirmAction}
                            className="modal-btn modal-btn-confirm"
                        >
                            Да, подтверждаю
                        </button>
                        <button 
                            onClick={() => setShowConfirmModal(false)}
                            className="modal-btn modal-btn-cancel"
                        >
                            Отмена
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}

export default QuickActions;