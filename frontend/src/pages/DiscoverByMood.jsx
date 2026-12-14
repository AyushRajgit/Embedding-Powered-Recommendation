import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, WandSparkles } from 'lucide-react';
import { moods } from '../data/moods';
import { movieById } from '../data/movies';
import { useSearchHistory } from '../context/SearchHistoryContext';

export default function DiscoverByMood() {
  const navigate = useNavigate();
  const { add } = useSearchHistory();
  const startSearch = (mood) => { add(mood.query); navigate(`/search?q=${encodeURIComponent(mood.query)}`); };
  return <div className="moods-page">
    <div className="page-heading moods-page-heading"><div><span className="eyebrow"><WandSparkles size={12} /> NATURAL-LANGUAGE SHORTCUTS</span><h1>Find your<br /><em>movie mood.</em></h1><p>Each mood becomes a natural-language query and goes through the same vector embedding search as any description you write.</p></div></div>
    <div className="mood-query-note"><Sparkles size={14} /><span>Moods are semantic search shortcuts, not hardcoded genre filters.</span></div>
    <div className="mood-card-grid">{moods.map((mood, index) => {
      const movie = movieById(mood.id);
      return <button key={mood.title} className={`mood-feature-card mood-feature-card--${index % 6}`} style={{ '--mood-image': `url(${movie?.backdrop || movie?.poster})` }} onClick={() => startSearch(mood)}>
        <span className="mood-feature-number">SIGNAL 0{index + 1}</span><div className="mood-feature-copy"><small><Sparkles size={11} /> EXPLORE BY FEELING</small><h2>{mood.title}</h2><p>{mood.query}</p><span className="mood-feature-button">Find my next movie <ArrowRight size={13} /></span></div>
      </button>;
    })}</div>
  </div>;
}
