import { useMemo, useState } from 'react';
import { ArrowDownWideNarrow, Compass, Search, Sparkles } from 'lucide-react';
import MovieCard from '../components/movies/MovieCard';
import { genres } from '../data/movies';
import { useMovieCatalog } from '../context/MovieCatalogContext';

export default function Explore() {
  const [genre, setGenre] = useState('All titles');
  const [sort, setSort] = useState('Popular');
  const [query, setQuery] = useState('');
  const { movies: catalog, source, loading, error } = useMovieCatalog();
  const results = useMemo(() => catalog
    .filter((movie) => genre === 'All titles' || movie.genres.includes(genre))
    .filter((movie) => !query || `${movie.title} ${movie.overview} ${movie.genres.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const popularity = Number(b.popularity || 0) - Number(a.popularity || 0);
      if (sort === 'Newest') return (Number(b.year || 0) - Number(a.year || 0)) || popularity;
      if (sort === 'Highest rated') return (Number(b.rating || 0) - Number(a.rating || 0)) || popularity;
      return popularity;
    }), [catalog, genre, query, sort]);

  return <div className="explore-page">
    <div className="page-heading explore-page-heading"><div><span className="eyebrow"><Compass size={12} /> MOVIE ARCHIVE · {source === 'backend' ? 'YOUR DATABASE' : 'DEMO CATALOG'}</span><h1>Explore the<br /><em>story universe.</em></h1><p>Browse the movies available to NEBULA. For personalized vector results, describe your mood in Semantic Search.</p></div><div className="archive-count"><Sparkles size={16} /><strong>{loading ? '…' : catalog.length}</strong><span>{source === 'backend' ? 'DATABASE TITLES' : 'SAMPLE TITLES'}</span></div></div>
    {source === 'demo' && <div className="catalog-source-note"><i /> {error || 'Showing the isolated frontend demo catalog.'}</div>}
    <div className="explore-toolbar"><div className="explore-filter-pills">{['All titles', ...genres].map((item) => <button key={item} className={genre === item ? 'explore-pill explore-pill--active' : 'explore-pill'} onClick={() => setGenre(item)}>{item}</button>)}</div>
      <div className="explore-controls"><label className="explore-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the archive" aria-label="Search movie archive" /></label><label className="explore-sort"><ArrowDownWideNarrow size={14} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort movie archive"><option>Popular</option><option>Highest rated</option><option>Newest</option></select></label></div></div>
    <div className="archive-results-count"><span>{results.length} titles</span><button onClick={() => { setGenre('All titles'); setQuery(''); }}>Reset filters</button></div>
    {loading ? <div className="home-recommendation-loading"><span />Loading movies from your database…</div> : results.length ? <div className="movie-catalog-grid">{results.map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index % 10} source={source === 'demo' ? 'demo' : 'catalog'} />)}</div> : <div className="search-no-results"><Sparkles size={18} /><strong>No titles in this part of the archive.</strong><span>Try a different genre or search term.</span></div>}
  </div>;
}
