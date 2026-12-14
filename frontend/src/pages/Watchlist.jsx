import { Bookmark, Compass, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/movies/MovieCard';
import { useWatchlist } from '../hooks/useWatchlist';

export default function Watchlist() {
  const { items } = useWatchlist();
  return <div className="watchlist-page">
    <div className="page-heading"><div><span className="eyebrow"><Bookmark size={12} /> YOUR PERSONAL CONSTELLATION</span><h1>My <em>watchlist.</em></h1><p>Stories saved for just the right night.</p></div><div className="archive-count"><Bookmark size={16} /><strong>{items.length}</strong><span>SAVED FILMS</span></div></div>
    {items.length ? <div className="watchlist-grid">{items.map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index % 10} source={movie.cosineSimilarity != null ? 'backend' : 'catalog'} />)}</div> : <div className="search-empty-state watchlist-empty"><span className="search-empty-icon"><Bookmark size={25} /></span><h2>Your next favorite starts here.</h2><p>Save any film and it will stay in your personal constellation on this device.</p><Link to="/explore" className="nebula-button nebula-button--primary"><Compass size={14} /> Explore the archive</Link><Link className="inline-arrow" to="/search"><Sparkles size={13} /> Ask NEBULA for a recommendation</Link></div>}
  </div>;
}
