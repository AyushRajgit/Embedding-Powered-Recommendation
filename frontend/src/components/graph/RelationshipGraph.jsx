import { useState } from 'react';
import { ArrowUpRight, Orbit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const nodePositions = [
  [16, 30], [30, 69], [48, 20], [67, 65], [83, 26], [91, 68], [48, 84], [72, 35], [24, 45], [56, 53],
];

export default function RelationshipGraph({ query, movies = [], source = 'demo' }) {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();
  const center = { x: 50, y: 48 };
  const points = movies.slice(0, 10).map((movie, index) => ({ movie, x: nodePositions[index][0], y: nodePositions[index][1] }));

  return <section className="relationship-panel">
    <div className="relationship-heading"><div><span className="eyebrow"><Orbit size={12} /> MOVIE RELATIONSHIP EXPLORER</span><h3>Nearest semantic neighbors</h3></div><span className={`relationship-source ${source === 'backend' ? 'relationship-source--live' : ''}`}><i />{source === 'backend' ? 'Query scores from backend' : 'Illustrative demo links'}</span></div>
    <div className="relationship-canvas">
      <svg className="relationship-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {points.map(({ movie, x, y }) => {
          const raw = Number(movie.cosineSimilarity);
          const opacity = source === 'backend' && Number.isFinite(raw) ? Math.min(.86, Math.max(.18, raw)) : .26;
          const width = source === 'backend' && Number.isFinite(raw) ? 0.12 + Math.min(.3, Math.max(0, raw) * .27) : .1;
          return <line key={movie.id} x1={center.x} y1={center.y} x2={x} y2={y} stroke={source === 'backend' ? '#9d77ff' : '#526188'} strokeOpacity={opacity} strokeWidth={width} strokeDasharray={source === 'backend' ? '' : '1.1 1.4'} />;
        })}
        {source !== 'backend' && points.slice(0, 5).map((point, index) => {
          const next = points[(index + 1) % points.length];
          return <line key={`demo-${point.movie.id}`} x1={point.x} y1={point.y} x2={next.x} y2={next.y} stroke="#7f63bf" strokeOpacity=".2" strokeWidth=".08" strokeDasharray=".7 1.1" />;
        })}
      </svg>
      <div className="relationship-query-node" style={{ left: `${center.x}%`, top: `${center.y}%` }}><span><Orbit size={18} /></span><small>QUERY VECTOR</small></div>
      {points.map(({ movie, x, y }) => <button key={movie.id} className={`relationship-node ${selected === movie.id ? 'relationship-node--selected' : ''}`} style={{ left: `${x}%`, top: `${y}%` }} onMouseEnter={() => setSelected(movie.id)} onMouseLeave={() => setSelected(null)} onClick={() => navigate(`/movie/${movie.id}`, { state: { movie } })} title={`Open ${movie.title}`}>
        <i /><span>{movie.title}</span>{source === 'backend' && Number.isFinite(Number(movie.cosineSimilarity)) && <small>{Number(movie.cosineSimilarity).toFixed(2)}</small>}
      </button>)}
      <div className="relationship-legend"><span><i /> Query</span><span><i /> Movie neighbor</span><span><ArrowUpRight size={12} /> Select a node for details</span></div>
    </div>
    <p className="relationship-footnote">{source === 'backend' ? 'Lines show each returned movie’s cosine similarity to your query embedding; the API does not return pairwise movie-to-movie edges.' : 'Demo network only. Live query-to-movie scores appear when the Spring Boot vector endpoint responds.'}</p>
  </section>;
}
