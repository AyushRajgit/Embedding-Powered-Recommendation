import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Activity, ArrowDown, ArrowUpRight, Check, CircleDot, Orbit, Sparkles, Workflow } from 'lucide-react';
import SemanticSearchBox from '../components/search/SemanticSearchBox';
import MovieRail from '../components/movies/MovieRail';
import RelationshipGraph from '../components/graph/RelationshipGraph';
import { searchByMeaning } from '../services/searchService';

const workflowSteps = [
  { title: 'Natural language input', subtitle: 'Your description is received as written.', icon: CircleDot },
  { title: 'Query embedding', subtitle: 'The backend converts the description into an embedding.', icon: Sparkles },
  { title: 'Nearest neighbors', subtitle: 'Movie vectors are compared with cosine similarity.', icon: Orbit },
  { title: 'Similarity ranking', subtitle: 'Movies are sorted by cosine similarity; top K are returned.', icon: Activity },
  { title: 'Recommendations', subtitle: 'The ranked movie results are ready to explore.', icon: Check },
];

function WorkflowPanel({ query, stage, source, loading }) {
  return <section className="workflow-panel">
    <div className="workflow-panel-heading"><div><span className="eyebrow"><Workflow size={12} /> VECTOR SEARCH WORKFLOW</span><h2>From feeling to film.</h2></div><span className={`workflow-live-status ${source === 'backend' ? 'workflow-live-status--done' : ''}`}><i />{source === 'backend' ? 'RESULTS RECEIVED' : loading ? 'GENERATING VECTORS · UP TO 5 MIN' : 'VECTOR PIPELINE'}</span></div>
    <div className="workflow-query"><small>STEP 1 · NATURAL LANGUAGE INPUT</small><p>“{query}”</p></div>
    <div className="workflow-vector-visual" aria-hidden="true"><div className="vector-wave"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><div className="vector-connectors"><i /><i /><i /><i /><i /><i /><i /><i /></div><span>ILLUSTRATIVE VISUAL · NO MODEL COORDINATES EXPOSED</span></div>
    <div className="workflow-stages">{workflowSteps.map((step, index) => {
      const Icon = step.icon;
      const active = stage === index;
      const done = stage > index;
      return <div className={`workflow-stage ${active ? 'workflow-stage--active' : ''} ${done ? 'workflow-stage--done' : ''}`} key={step.title}>
        <div className="workflow-stage-node">{done ? <Check size={13} /> : <Icon size={13} />}</div><div><small>STEP 0{index + 1}</small><strong>{step.title}</strong><span>{step.subtitle}</span></div>
      </div>;
    })}</div>
    <p className="workflow-disclaimer">The sequence mirrors the backend’s embedding → cosine comparison → ranking flow. The API returns final results only; stage animations are conceptual, not live model telemetry.</p>
  </section>;
}

function NoQueryState() {
  return <div className="search-empty-state"><span className="search-empty-icon"><Orbit size={25} /></span><h2>Tell NEBULA what you’re in the mood for.</h2><p>Describe themes, tone, storylines, or how you want the movie to feel. The semantic endpoint compares your query embedding to movie vectors.</p><a href="#semantic-query" className="inline-arrow">Write a query <ArrowDown size={13} /></a></div>;
}

export default function SemanticSearch() {
  const [params] = useSearchParams();
  const query = params.get('q') || '';
  const [result, setResult] = useState({ movies: [], source: 'demo', error: null, loading: false });
  const [stage, setStage] = useState(-1);

  useEffect(() => {
    let active = true;
    if (!query.trim()) {
      setResult({ movies: [], source: 'demo', error: null, loading: false });
      setStage(-1);
      return () => { active = false; };
    }
    setResult((current) => ({ ...current, loading: true }));
    setStage(0);
    let next = 0;
    const timer = window.setInterval(() => {
      next = Math.min(3, next + 1);
      if (active) setStage(next);
    }, 820);
    searchByMeaning(query).then((data) => {
      window.clearInterval(timer);
      if (!active) return;
      setResult({ ...data, loading: false });
      setStage(4);
      try {
        sessionStorage.setItem('nebula:last-search', JSON.stringify({ query, source: data.source, movies: data.movies }));
      } catch { /* Storage is optional for the projection page. */ }
    });
    return () => { active = false; window.clearInterval(timer); };
  }, [query]);

  return <div className="semantic-page">
    <div className="page-heading semantic-page-heading"><div><span className="eyebrow">THE CORE EXPERIENCE · VECTOR INTELLIGENCE</span><h1>Describe what you want<br /><em>to experience.</em></h1><p>Move beyond titles and genres. Search the meaning behind a movie.</p></div><div className="semantic-heading-orbit"><Orbit size={28} /><span>768-D</span><small>EMBEDDING SPACE</small></div></div>
    <div id="semantic-query"><SemanticSearchBox key={query} initialValue={query} /></div>
    {!query ? <NoQueryState /> : <>
      <WorkflowPanel query={query} stage={result.loading ? stage : 4} source={result.loading ? null : result.source} loading={result.loading} />
      {!result.loading && <section className="semantic-results-block">
        <div className="semantic-result-heading"><div><span className="eyebrow">{result.source === 'backend' ? 'LIVE VECTOR RESULTS' : 'LOCAL DEMONSTRATION'}</span><h2>{result.movies.length ? 'The nearest stories to your signal.' : 'No movies surfaced for this query.'}</h2></div><span className={`result-source-pill ${result.source === 'backend' ? 'result-source-pill--live' : ''}`}><i />{result.source === 'backend' ? 'Backend · cosine similarity' : 'Demo catalog'}</span></div>
        {result.source === 'demo' && <p className="backend-fallback-note">{result.error || 'The vector service is unavailable.'} These sample picks are not cosine scores. Live recommendations will show the backend similarity value.</p>}
        {result.movies.length ? <>
          <div className="semantic-score-note"><span><Sparkles size={13} />{result.source === 'backend' ? 'Semantic Similarity uses the backend cosineSimilarity value.' : 'Sample relevance is illustrative and is not a cosine similarity.'}</span><span>{result.movies.length} results <ArrowUpRight size={12} /></span></div>
          <MovieRail title="Your semantic recommendations" eyebrow={result.source === 'backend' ? 'RANKED BY COSINE SIMILARITY' : 'DEMONSTRATION RESULTS'} movies={result.movies} source={result.source} />
          <RelationshipGraph query={query} movies={result.movies} source={result.source} />
          <div className="projection-jump-card"><div className="projection-jump-glyph"><Orbit size={22} /></div><div><strong>See the movie universe</strong><span>Explore the illustrative 3D projection and highlight these neighbors.</span></div><Link to="/universe">Open Vector Universe <ArrowUpRight size={14} /></Link></div>
        </> : <div className="search-no-results"><Sparkles size={20} /><strong>No matching sample films.</strong><span>Try a broader mood, theme, or story description.</span></div>}
      </section>}
    </>}
  </div>;
}
