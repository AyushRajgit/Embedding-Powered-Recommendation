import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Clock3, History as HistoryIcon, Search, Trash2 } from 'lucide-react';
import { useSearchHistory } from '../context/SearchHistoryContext';

function formatDate(iso) {
  const date = new Date(iso);
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(date);
}

export default function History() {
  const { items, remove, clear } = useSearchHistory();
  const navigate = useNavigate();
  const rerun = (query) => navigate(`/search?q=${encodeURIComponent(query)}`);
  return <div className="history-page">
    <div className="page-heading"><div><span className="eyebrow"><HistoryIcon size={12} /> YOUR DISCOVERY TRAIL</span><h1>Search <em>history.</em></h1><p>Every query is saved on this device so you can pick up where you left off.</p></div>{items.length > 0 && <button className="clear-history-button" onClick={clear}><Trash2 size={14} /> Clear history</button>}</div>
    {items.length ? <div className="history-list">{items.map((item, index) => <article className="history-item" key={`${item.query}-${item.createdAt}`}><span className="history-index">{String(index + 1).padStart(2, '0')}</span><span className="history-search-icon"><Search size={15} /></span><button className="history-query" onClick={() => rerun(item.query)}><strong>{item.query}</strong><span><Clock3 size={11} />{formatDate(item.createdAt)}</span></button><button className="history-rerun" aria-label={`Search again for ${item.query}`} onClick={() => rerun(item.query)}><ArrowUpRight size={15} /></button><button className="history-remove" aria-label={`Remove ${item.query} from search history`} onClick={() => remove(item.query)}><Trash2 size={14} /></button></article>)}</div> : <div className="search-empty-state"><span className="search-empty-icon"><HistoryIcon size={24} /></span><h2>Your discoveries will appear here.</h2><p>Use semantic search to find films by feeling, storyline, or theme. Your recent queries stay on this device.</p><button className="nebula-button nebula-button--primary" onClick={() => navigate('/search')}><Search size={14} /> Start a search</button></div>}
  </div>;
}
