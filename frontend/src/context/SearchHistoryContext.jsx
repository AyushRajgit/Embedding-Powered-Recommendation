import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const SearchHistoryContext = createContext(null);
const KEY = 'nebula-search-history-v1';

export function SearchHistoryProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)); }, [items]);

  const value = useMemo(() => ({
    items,
    add: (query) => setItems((current) => [
      { query: query.trim(), createdAt: new Date().toISOString() },
      ...current.filter((item) => item.query.toLowerCase() !== query.trim().toLowerCase()),
    ].slice(0, 40)),
    remove: (query) => setItems((current) => current.filter((item) => item.query !== query)),
    clear: () => setItems([]),
  }), [items]);

  return <SearchHistoryContext.Provider value={value}>{children}</SearchHistoryContext.Provider>;
}

export function useSearchHistory() {
  const context = useContext(SearchHistoryContext);
  if (!context) throw new Error('useSearchHistory must be used within SearchHistoryProvider');
  return context;
}
