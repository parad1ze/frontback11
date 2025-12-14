function TechnologyNotes({ notes, onNotesChange, techId }) {
    return (
        <div className="notes-section">
            <h4>Мои заметки:</h4>
            <textarea
                value={notes}
                onChange={(e) => onNotesChange(techId, e.target.value)}
                placeholder="Записывайте сюда важные моменты..."
                rows="3"
                style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                }}
            />
            <div className="notes-hint" style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                {notes.length > 0 ? `Заметка сохранена (${notes.length} символов)` : 'Добавьте заметку'}
            </div>
        </div>
    );
}

export default TechnologyNotes;