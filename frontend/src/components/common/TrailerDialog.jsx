import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TrailerDialog({ movie, onClose }) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!movie) return null;
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} official trailer`)}`;
  return createPortal(<motion.div className="nebula-dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <motion.section className="nebula-trailer-dialog" role="dialog" aria-modal="true" aria-labelledby="trailer-movie-title" initial={{ y: 18, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: .98 }}>
      <button className="dialog-x" aria-label="Close trailer" onClick={onClose}><X size={17} /></button>
      <div className="trailer-art" style={{ backgroundImage: `linear-gradient(0deg,#070811,transparent 70%),url(${movie.backdrop || movie.poster || movie.imageUrl})` }}><span className="trailer-play-icon"><Play size={22} fill="currentColor" /></span><span className="eyebrow">OFFICIAL TRAILER</span><h2 id="trailer-movie-title">{movie.title}</h2></div>
      <div className="trailer-dialog-footer"><p>Open the official trailer search for {movie.title}.</p><a className="nebula-button nebula-button--primary" href={url} target="_blank" rel="noreferrer" onClick={onClose}>Find trailer <ArrowUpRight size={14} /></a></div>
    </motion.section>
  </motion.div>, document.body);
}
