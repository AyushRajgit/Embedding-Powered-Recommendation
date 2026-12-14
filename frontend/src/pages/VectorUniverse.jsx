import { lazy, Suspense, useMemo, useState } from 'react';
import { ArrowUpRight, CircleHelp, Layers3, Orbit, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/movies/MovieCard';
import { vectorUniverseDemo, projectionClusters } from '../data/vectorUniverseDemo';

const VectorProjection = lazy(() => import('../components/vector/VectorProjection'));

function getLastSearch() {
  try { return JSON.parse(sessionStorage.getItem('nebula:last-search') || 'null'); }
  catch { return null; }
}

export default function VectorUniverse() {
  const [cluster, setCluster] = useState('All clusters');
  const navigate = useNavigate();
  const lastSearch = useMemo(getLastSearch, []);
  const points = useMemo(() => cluster === 'All clusters' ? vectorUniverseDemo : vectorUniverseDemo.filter((movie) => movie.cluster === cluster), [cluster]);
  const neighbors = lastSearch?.movies || [];
  const highlightedIds = useMemo(() => neighbors.map((movie) => movie.id), [neighbors]);

  return <div className="universe-page">
    <div className="page-heading universe-page-heading"><div><span className="eyebrow"><Orbit size={12} /> SIGNATURE FEATURE · INTERACTIVE 3D</span><h1>The Vector<br /><em>Universe.</em></h1><p>Explore how stories gather into meaning-rich clusters. Drag to rotate, scroll to zoom, select a point to open a film.</p></div><div className="projection-stat-card"><span className="projection-stat-icon"><Layers3 size={19} /></span><strong>3D projection</strong><small>DEMONSTRATION DATA</small><i>Movie coordinates are illustrative.</i></div></div>

    <div className="projection-disclaimer"><CircleHelp size={15} /><div><strong>Illustrative 3D projection — not the original embedding dimensions.</strong><span>Your backend returns top-K movie matches and cosine scores, but no vector coordinates or PCA/UMAP projection. This scene uses clearly labeled demo coordinates.</span></div><span className="projection-demo-mark">DEMO</span></div>

    {lastSearch && <div className="query-neighbor-banner"><span className="query-neighbor-icon"><Sparkles size={17} /></span><div><small>LAST SEMANTIC QUERY · {lastSearch.source === 'backend' ? 'LIVE RESULT IDENTITIES' : 'DEMO RESULTS'}</small><strong>“{lastSearch.query}”</strong><span>{neighbors.length} returned movies highlighted when they exist in this illustrative map.</span></div><button onClick={() => navigate(`/search?q=${encodeURIComponent(lastSearch.query)}`)}>Open search <ArrowUpRight size={13} /></button></div>}

    <div className="projection-toolbar"><div><span className="projection-live-dot" />INTERACTIVE PROJECTION <span className="projection-toolbar-muted">· {points.length} demo movie points</span></div><label><span>CLUSTER</span><select value={cluster} onChange={(event) => setCluster(event.target.value)}><option>All clusters</option>{projectionClusters.map((item) => <option key={item}>{item}</option>)}</select></label></div>

    <Suspense fallback={<div className="projection-loading"><Orbit size={23} />Preparing the 3D projection…</div>}><VectorProjection points={points} highlightedIds={highlightedIds} onSelect={(movie) => navigate(`/movie/${movie.id}`, { state: { movie } })} /></Suspense>
    <div className="vector-cluster-legend">{projectionClusters.map((item, index) => <button key={item} onClick={() => setCluster(cluster === item ? 'All clusters' : item)} className={cluster === item ? 'cluster-legend-active' : ''}><i className={`cluster-color cluster-color--${index % 5}`} />{item}</button>)}</div>

    <section className="vector-mobile-alternative"><div className="section-title-line"><div><span className="section-leading-icon"><Orbit size={16} /></span><div><span className="eyebrow">MOBILE EXPLORER</span><h2>Movies in the projection</h2></div></div></div><div className="vector-mobile-grid">{points.map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index} source={highlightedIds.some((id) => String(id) === String(movie.id)) ? lastSearch?.source : 'catalog'} layout="wide" />)}</div></section>

    {neighbors.length > 0 && <section className="universe-neighbors"><div className="section-title-line"><div><span className="section-leading-icon"><Sparkles size={16} /></span><div><span className="eyebrow">QUERY NEIGHBORS</span><h2>Movies returned for your latest search</h2></div></div></div><div className="universe-neighbor-list">{neighbors.slice(0, 8).map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index} source={lastSearch.source} layout="wide" />)}</div></section>}
  </div>;
}
