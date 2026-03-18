import React, { useState, useRef, useCallback } from 'react';
import { searchLocation } from '../../utils/geo.js';

export default function LocationSearch({ onSelect, placeholder = 'Search location...' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debounceTimer = useRef(null);
  const abortController = useRef(null);

  const search = useCallback(async (q) => {
    if (q.length < 3) { setResults([]); return; }
    if (abortController.current) abortController.current.abort();
    abortController.current = new AbortController();
    setLoading(true);
    try {
      const res = await searchLocation(q, abortController.current.signal);
      setResults(res);
    } catch (e) {
      if (e.name !== 'AbortError') setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  function handleChange(e) {
    const val = e.target.value;
    setQuery(val);
    setActiveIndex(-1);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => search(val), 300);
  }

  function handleSelect(result) {
    setQuery(result.placeName);
    setResults([]);
    onSelect(result);
  }

  function handleKeyDown(e) {
    if (!results.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex(i => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex(i => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && activeIndex >= 0) { e.preventDefault(); handleSelect(results[activeIndex]); }
    if (e.key === 'Escape') setResults([]);
  }

  return (
    <div className="relative">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
      />
      {loading && <div className="absolute right-3 top-2.5 text-gray-400 text-sm">...</div>}
      {results.length > 0 && (
        <ul className="absolute z-50 w-full mt-1 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {results.map((result, idx) => (
            <li
              key={idx}
              onClick={() => handleSelect(result)}
              className={`px-3 py-2 text-sm cursor-pointer ${idx === activeIndex ? 'bg-accent/10 text-accent' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-bg'}`}
            >
              {result.displayName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
