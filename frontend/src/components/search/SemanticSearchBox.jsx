import { useRef, useState } from 'react';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useSearchHistory } from '../../context/SearchHistoryContext';

const prompts = [
  'Mind-bending sci-fi',
  'Feel-good and hopeful',
  'Dark psychological thriller',
  'Epic space adventure',
];

export default function SemanticSearchBox({ initialValue = '', compact = false, onSearch }) {
  const [value, setValue] = useState(initialValue);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { add } = useSearchHistory();

  const submit = (event) => {
    event?.preventDefault();
    const query = value.trim();
    if (!query) return inputRef.current?.focus();
    add(query);
    if (onSearch) onSearch(query);
    else navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return <div className={`semantic-search-wrap ${compact ? 'semantic-search-wrap--compact' : ''}`}>
    <form onSubmit={submit} className={`semantic-search-box ${focused ? 'semantic-search-box--focused' : ''}`}>
      <span className="semantic-search-spark"><Sparkles size={18} /></span>
      <div className="semantic-search-copy"><small>{compact ? 'SEMANTIC QUERY' : 'TRY SOMETHING LIKE…'}</small><input ref={inputRef} value={value} onChange={(event) => setValue(event.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} placeholder="Describe a feeling, a storyline, or a movie experience…" aria-label="Describe what you want to watch" /></div>
      <button className="semantic-search-submit" type="submit" aria-label="Search by meaning"><Search size={20} /><span>{compact ? 'Search' : ''}</span><ArrowRight className="search-arrow" size={16} /></button>
    </form>
    {!compact && <div className="query-prompt-row"><span>QUICK PROMPTS</span>{prompts.map((prompt, index) => <button key={prompt} className="query-prompt" onClick={() => { setValue(prompt); inputRef.current?.focus(); }}><i className={`prompt-glyph prompt-glyph--${index}`} />{prompt}</button>)}</div>}
  </div>;
}
