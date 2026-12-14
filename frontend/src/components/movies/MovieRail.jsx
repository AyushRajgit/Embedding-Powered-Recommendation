import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import MovieCard from './MovieCard';

export default function MovieRail({ title, eyebrow, movies = [], source = 'catalog', actions = true }) {
  const railRef = useRef(null);
  if (!movies.length) return null;
  const scroll = (direction) => railRef.current?.scrollBy({ left: direction * Math.min(700, railRef.current.clientWidth * .8), behavior: 'smooth' });
  return <section className="movie-rail-section">
    <div className="movie-rail-heading"><div>{eyebrow && <span className="eyebrow"><Sparkles size={11} />{eyebrow}</span>}<h2>{title}</h2></div>
      {actions && <div className="rail-controls"><button aria-label={`Scroll ${title} left`} onClick={() => scroll(-1)}><ArrowLeft size={16} /></button><button aria-label={`Scroll ${title} right`} onClick={() => scroll(1)}><ArrowRight size={16} /></button></div>}
    </div>
    <div className="nebula-movie-rail" ref={railRef}>{movies.map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index} source={source} />)}</div>
  </section>;
}
