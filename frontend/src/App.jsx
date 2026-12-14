import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import SemanticSearch from './pages/SemanticSearch';
import VectorUniverse from './pages/VectorUniverse';
import Explore from './pages/Explore';
import DiscoverByMood from './pages/DiscoverByMood';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';
import History from './pages/History';
import Settings from './pages/Settings';
import { WatchlistProvider } from './hooks/useWatchlist';
import { SearchHistoryProvider } from './context/SearchHistoryContext';
import { PreferencesProvider } from './context/PreferencesContext';
import { MovieCatalogProvider } from './context/MovieCatalogContext';

function RouteContent() {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [location.pathname]);
  return <AppLayout>
    <AnimatePresence mode="wait">
      <motion.div key={`${location.pathname}${location.search}`} className="route-view" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .18 }}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SemanticSearch />} />
          <Route path="/universe" element={<VectorUniverse />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/moods" element={<DiscoverByMood />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/genres" element={<Navigate to="/moods" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  </AppLayout>;
}

export default function App() {
  return <BrowserRouter><WatchlistProvider><SearchHistoryProvider><PreferencesProvider><MovieCatalogProvider><RouteContent /></MovieCatalogProvider></PreferencesProvider></SearchHistoryProvider></WatchlistProvider></BrowserRouter>;
}
