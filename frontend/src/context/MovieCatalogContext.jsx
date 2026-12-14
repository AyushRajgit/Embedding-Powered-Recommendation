import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchMovieCatalog } from '../services/movieService';

const MovieCatalogContext = createContext(null);

export function MovieCatalogProvider({ children }) {
  const [state, setState] = useState({ movies: [], source: 'demo', error: null, loading: true });
  useEffect(() => {
    let active = true;
    fetchMovieCatalog().then((result) => { if (active) setState({ ...result, loading: false }); });
    return () => { active = false; };
  }, []);
  const value = useMemo(() => state, [state]);
  return <MovieCatalogContext.Provider value={value}>{children}</MovieCatalogContext.Provider>;
}

export function useMovieCatalog() {
  const context = useContext(MovieCatalogContext);
  if (!context) throw new Error('useMovieCatalog must be used within MovieCatalogProvider');
  return context;
}
