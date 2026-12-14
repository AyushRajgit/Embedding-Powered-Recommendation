import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookmarkPlus, Check, Clock3, Play, Share2, Sparkles, Star } from 'lucide-react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import TrailerDialog from '../components/common/TrailerDialog';
import MovieRail from '../components/movies/MovieRail';
import RelationshipGraph from '../components/graph/RelationshipGraph';
import { getSimilarMovies } from '../services/recommendationService';
import { getMovieDetails } from '../services/movieService';
import { useWatchlist } from '../hooks/useWatchlist';
import { useMovieCatalog } from '../context/MovieCatalogContext';

export default function MovieDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { movies: catalog, loading: catalogLoading } = useMovieCatalog();
  const movie = getMovieDetails(id, location.state?.movie) || catalog.find((item) => String(item.id) === String(id));
  const [similar, setSimilar] = useState({ movies: [], source: 'demo', loading: true });
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [shareMessage, setShareMessage] = useState('');
  const [posterFailed, setPosterFailed] = useState(false);
  const { has, toggle } = useWatchlist();

  useEffect(() => {
    if (!movie) return undefined;
    let active = true;
    getSimilarMovies(movie).then((result) => { if (active) setSimilar({ ...result, loading: false }); });
    return () => { active = false; };
  }, [movie]);

  if (!movie && catalogLoading) return <div className="detail-not-found"><Sparkles size={22} /><h1>Loading movie details…</h1><p>Finding the title in your database.</p></div>;
  if (!movie) return <div className="detail-not-found"><Sparkles size={22} /><h1>This movie isn’t in the archive.</h1><p>Try the search results again or explore the catalog.</p><Link className="nebula-button nebula-button--primary" to="/explore">Explore movies</Link></div>;

  const saved = has(movie.id);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: movie.title, url });
      else { await navigator.clipboard.writeText(url); setShareMessage('Link copied'); window.setTimeout(() => setShareMessage(''), 1800); }
    } catch { setShareMessage('Unable to share here'); window.setTimeout(() => setShareMessage(''), 1800); }
  };
  const similarity = Number(movie.cosineSimilarity);

  return <div className="movie-detail-page">
    <section className="movie-detail-hero" style={{ '--detail-image': `url(${movie.backdrop || movie.poster || movie.imageUrl})` }}>
      <div className="movie-detail-shade" />
      <div className="detail-page-actions"><button onClick={() => navigate(-1)}><ArrowLeft size={14} /> Back</button><button onClick={share}><Share2 size={14} />{shareMessage || 'Share'}</button></div>
      <div className="movie-detail-main">
        <div className="detail-poster-wrap">{(movie.poster || movie.imageUrl) && !posterFailed ? <img src={movie.poster || movie.imageUrl} alt={`${movie.title} poster`} onError={() => setPosterFailed(true)} /> : <div className="movie-art-fallback"><span className="fallback-planet" /><small>NEBULA ARCHIVE</small><strong>{movie.title}</strong></div>}</div>
        <div className="movie-detail-copy"><span className="eyebrow"><Sparkles size={12} /> MOVIE INTELLIGENCE PROFILE</span><h1>{movie.title}</h1>
          <div className="detail-metadata">{movie.year && <span>{movie.year}</span>}{movie.runtime && <span><Clock3 size={13} />{movie.runtime}</span>}{movie.rating && <span className="detail-rating"><Star size={12} fill="currentColor" />{Number(movie.rating).toFixed(1)}</span>}</div>
          <div className="detail-genre-list">{(movie.genres || []).map((genre) => <span key={genre}>{genre}</span>)}</div>
          <p className="detail-overview">{movie.overview || 'This movie was returned by the semantic recommendation service. The available backend metadata includes its title, overview, poster URL, and cosine similarity.'}</p>
          {Number.isFinite(similarity) && <div className="detail-live-score"><Sparkles size={14} /><span>Semantic Similarity</span><strong>{similarity.toFixed(2)}</strong><small>to the query that returned this film</small></div>}
          <div className="detail-actions"><button className="nebula-button nebula-button--primary" onClick={() => setTrailerOpen(true)}><Play size={14} fill="currentColor" /> Watch trailer</button><button className={`nebula-button nebula-button--secondary ${saved ? 'saved-action' : ''}`} onClick={() => toggle(movie)}>{saved ? <Check size={15} /> : <BookmarkPlus size={15} />}{saved ? 'In your watchlist' : 'Add to watchlist'}</button></div>
        </div>
      </div>
    </section>

    <div className="detail-lower-page">
      {similar.movies.length > 0 && <><RelationshipGraph query={movie.title} movies={similar.movies} source={similar.source} /><MovieRail movies={similar.movies} source={similar.source} eyebrow={similar.source === 'backend' ? 'CURRENT MOVIE VECTOR NEIGHBORS' : 'DEMO RELATIONSHIPS'} title="Continue into similar stories" /></>}
      {similar.loading && <div className="similarity-loading"><span />Finding semantic neighbors for {movie.title}…</div>}
      <Link className="detail-archive-link" to="/explore">Back to the movie archive <ArrowLeft size={13} /></Link>
    </div>
    <AnimatePresence>{trailerOpen && <TrailerDialog movie={movie} onClose={() => setTrailerOpen(false)} />}</AnimatePresence>
  </div>;
}
