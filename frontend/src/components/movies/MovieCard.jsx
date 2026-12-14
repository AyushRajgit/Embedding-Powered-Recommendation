import { useState } from 'react';
import { BookmarkPlus, Check, CirclePlay, Info, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../../hooks/useWatchlist';
import { usePreferences } from '../../context/PreferencesContext';
import TrailerDialog from '../common/TrailerDialog';

function PosterFallback({ title }) {
  return <div className="movie-art-fallback"><span className="fallback-planet" /><small>NEBULA ARCHIVE</small><strong>{title}</strong></div>;
}

export default function MovieCard({ movie, index = 0, source = 'catalog', layout = 'wide' }) {
  const [failed, setFailed] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const navigate = useNavigate();
  const { has, toggle } = useWatchlist();
  const { showSimilarity } = usePreferences();
  const saved = has(movie.id);
  const art = movie.backdrop || movie.poster || movie.imageUrl;
  const similarity = Number(movie.cosineSimilarity);
  const liveScore = source === 'backend' && Number.isFinite(similarity);
  const savedClick = (event) => { event.stopPropagation(); toggle(movie); };
  const openDetails = () => navigate(`/movie/${movie.id}`, { state: { movie } });

  return <>
    <motion.article className={`nebula-movie-card nebula-movie-card--${layout}`} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ delay: Math.min(index * .045, .22), duration: .36 }} whileHover={{ y: -4 }}>
      <div className="nebula-movie-art">
        <button className="movie-card-open" onClick={openDetails} aria-label={`View ${movie.title} details`}>
          {art && !failed ? <img src={art} alt={`${movie.title} artwork`} loading="lazy" onError={() => setFailed(true)} /> : <PosterFallback title={movie.title} />}
          <span className="movie-art-shade" />
        </button>
        {liveScore && showSimilarity && <div className="semantic-score-pill"><span className="score-dot" />Semantic Similarity: <strong>{similarity.toFixed(2)}</strong></div>}
        {source === 'demo' && <div className="sample-score-pill">SAMPLE PICK</div>}
        <div className="movie-art-actions">
          <button aria-label={`Watch ${movie.title} trailer`} title="Watch trailer" onClick={() => setTrailerOpen(true)}><CirclePlay size={18} /></button>
          <button className={saved ? 'movie-action-saved' : ''} aria-label={saved ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`} title={saved ? 'Saved' : 'Add to watchlist'} onClick={savedClick}>{saved ? <Check size={15} /> : <BookmarkPlus size={16} />}</button>
        </div>
        <div className="movie-art-caption"><div><strong>{movie.title}</strong><span>{movie.year || '—'}{movie.genres?.length ? ` · ${movie.genres[0]}` : ''}</span></div><span className="movie-rating"><Star size={12} fill="currentColor" />{movie.rating ? Number(movie.rating).toFixed(1) : '—'}</span></div>
        <div className="movie-hover-overview"><p>{movie.overview || 'Explore this movie and its semantic neighbors.'}</p><button onClick={openDetails}>View details <Info size={12} /></button></div>
      </div>
      {movie.genres?.length > 1 && <div className="movie-card-genres">{movie.genres.slice(0, 3).map((genre) => <span key={genre}>{genre}</span>)}</div>}
    </motion.article>
    <AnimatePresence>{trailerOpen && <TrailerDialog movie={movie} onClose={() => setTrailerOpen(false)} />}</AnimatePresence>
  </>;
}
