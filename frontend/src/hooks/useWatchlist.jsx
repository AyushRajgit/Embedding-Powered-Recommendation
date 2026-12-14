import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const WatchlistContext = createContext(null);
const STORAGE_KEY = 'nebula-watchlist-v1';

export function WatchlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => ({
    items,
    has: (id) => items.some((item) => String(item.id) === String(id)),
    toggle: (movie) => setItems((current) => current.some((item) => String(item.id) === String(movie.id))
      ? current.filter((item) => String(item.id) !== String(movie.id))
      : [movie, ...current]),
    remove: (id) => setItems((current) => current.filter((item) => String(item.id) !== String(id))),
  }), [items]);

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error('useWatchlist must be used within WatchlistProvider');
  return context;
}
