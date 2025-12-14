import { useState, useEffect, useRef } from 'react';

function SearchBar({ onSearch }) {
    const [searchQuery, setSearchQuery] = useState('');
    const searchTimeoutRef = useRef(null);

    useEffect(() => {
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current);
        }

        searchTimeoutRef.current = setTimeout(() => {
            onSearch(searchQuery);
        }, 300);

        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }
        };
    }, [searchQuery, onSearch]);

    return (
        <div className="search-bar">
            <div className="search-input-container">
                <input
                    type="text"
                    placeholder="🔍 Поиск технологий по названию, описанию или заметкам..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
                {searchQuery && (
                    <button 
                        onClick={() => {
                            setSearchQuery('');
                            onSearch('');
                        }}
                        className="search-clear-btn"
                    >
                        ✕
                    </button>
                )}
            </div>
            <div className="search-hint">
                Поиск с задержкой 300ms
            </div>
        </div>
    );
}

export default SearchBar;