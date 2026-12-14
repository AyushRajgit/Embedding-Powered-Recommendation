import { lazy, Suspense, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Orbit, Play, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import SemanticSearchBox from '../components/search/SemanticSearchBox';
import MovieRail from '../components/movies/MovieRail';
import { movies } from '../data/movies';
import { moods } from '../data/moods';
import { movieById } from '../data/movies';
import { useSearchHistory } from '../context/SearchHistoryContext';
import { useMovieCatalog } from '../context/MovieCatalogContext';

const HeroSphere = lazy(() => import('../components/vector/HeroSphere'));

function HowItWorks() {
  return <aside className="how-it-works-card">
    <div className="how-card-title"><strong>How it works</strong><span><Sparkles size={13} /></span></div>
    <div className="mini-network" aria-hidden="true"><svg viewBox="0 0 220 62"><g stroke="#635596" strokeWidth="1" opacity=".66"><path d="M10 38 42 22 66 47 96 18 128 32 154 11 185 34 211 19"/><path d="m42 22 54-4m30 14 30-21m-90 36 56-25 31 12"/><path d="m10 38 56 9m62-15 57 2"/></g><g fill="#bd83ff"><circle cx="10" cy="38" r="3"/><circle cx="42" cy="22" r="4"/><circle cx="96" cy="18" r="3"/><circle cx="154" cy="11" r="4"/></g><g fill="#45dfef"><circle cx="66" cy="47" r="3"/><circle cx="128" cy="32" r="3"/><circle cx="185" cy="34" r="4"/><circle cx="211" cy="19" r="3"/></g></svg></div>
    <ul><li><Check size={12} /> Convert your query to a vector</li><li><Check size={12} /> Find similar movies</li><li><Check size={12} /> Rank by cosine similarity</li></ul>
    <Link to="/search" className="how-card-link">Explore the workflow <ArrowRight size={13} /></Link>
  </aside>;
}

function MoodTiles() {
  const navigate = useNavigate();
  const { add } = useSearchHistory();
  const featured = useMemo(() => moods.slice(0, 8), []);
  const searchMood = (mood) => {
    add(mood.query);
    navigate(`/search?q=${encodeURIComponent(mood.query)}`);
  };
  return <section className="mood-section">
    <div className="mood-heading"><div><span className="eyebrow"><Sparkles size={11} /> FIND A FEELING</span><h2>Discover by mood</h2></div><button onClick={() => navigate('/moods')}>All moods <ArrowRight size={13} /></button></div>
    <div className="mood-row">{featured.map((mood) => {
      const movie = movieById(mood.id);
      return <button className="mood-tile" key={mood.title} style={{ '--mood-art': `url(${movie?.backdrop || movie?.poster})` }} onClick={() => searchMood(mood)}><span className="mood-tile-title">{mood.title}</span><span className="mood-tile-arrow"><ArrowRight size={12} /></span></button>;
    })}
      <button className="mood-discovery-card" onClick={() => navigate('/search')}><span className="mood-film-orbit"><span /><i /><i /><i /></span><div><strong>Explore infinite possibilities</strong><p>Let vectors guide your next movie night.</p><span className="mood-start">Start a semantic search <ArrowRight size={12} /></span></div></button>
    </div>
  </section>;
}

export default function Home() {
  const navigate = useNavigate();
  const { movies: catalog, source: catalogSource, loading: catalogLoading, error: catalogError } = useMovieCatalog();
  const demoPicks = useMemo(() => [movies[0], movies[3], movies[2], movies[8], movies[5], movies[11], movies[4]], []);
  const heroPosters = catalog.length ? catalog : demoPicks;
  const initialMovies = catalogSource === 'backend'
    ? [...catalog].sort((a, b) => Number(b.popularity || 0) - Number(a.popularity || 0)).slice(0, 16)
    : demoPicks;
  return <div className="home-page">
    <section className="home-hero">
      <div className="cosmic-backdrop" />
      <div className="hero-copy">
        <span className="hero-eyebrow"><span className="hero-eyebrow-dot" />POWERED BY VECTOR EMBEDDINGS</span>
        <h1>Discover Movies<br />Beyond <em>Keywords.</em></h1>
        <p>Describe a feeling, a storyline, or an experience. Let vector intelligence find your next movie.</p>
        <button className="nebula-button nebula-button--primary hero-cta" onClick={() => navigate('/moods')}><Play size={15} fill="currentColor" /> Start Exploring <ArrowRight size={16} /></button>
        <div className="hero-footnote"><span className="hero-footnote-symbol">✦</span> Semantic Movie Intelligence</div>
      </div>

      <div className="hero-globe-wrap"><Suspense fallback={<div className="hero-sphere-loading"><Orbit size={26} />VECTOR NETWORK</div>}><HeroSphere posters={heroPosters} /></Suspense></div>
      <HowItWorks />

      <div className="hero-search-dock"><SemanticSearchBox /></div>
      <div className="hero-orbit-tag"><span className="tag-orbit-icon"><Sparkles size={13} /></span>MEANING, NOT KEYWORDS <i /> VECTOR SPACE SEARCH</div>
    </section>

    <section className="recommendations-section">
      <div className="section-title-line"><div><span className="section-leading-icon"><Star size={17} fill="currentColor" /></span><div><span className="eyebrow">YOUR MOVIE ARCHIVE</span><h2>Movies from your database</h2></div></div><span className={`demo-data-badge ${catalogSource === 'backend' ? 'demo-data-badge--live' : ''}`}><i />{catalogSource === 'backend' ? `DATABASE CATALOG · ${catalog.length} TITLES` : 'DEMO CATALOG · BACKEND UNAVAILABLE'}</span></div>
      {catalogLoading ? <div className="home-recommendation-loading"><span />Loading movies from your database…</div> : <MovieRail movies={initialMovies} source={catalogSource === 'backend' ? 'catalog' : 'demo'} actions={false} />}
      {catalogSource === 'demo' && <div className="demo-disclaimer">{catalogError || 'Showing sample movies because the database catalog is unavailable.'} Semantic recommendations appear after you run a search.</div>}
      {catalogSource === 'backend' && <div className="home-catalog-link"><button className="inline-arrow" onClick={() => navigate('/explore')}>Browse all {catalog.length} database titles <ArrowRight size={13} /></button></div>}
    </section>
    <MoodTiles />
  </div>;
}
