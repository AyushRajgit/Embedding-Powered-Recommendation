import { useState } from 'react';
import { Check, RotateCcw, Settings2, Sparkles, Zap } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { useSearchHistory } from '../context/SearchHistoryContext';

function Toggle({ checked, onChange, label }) {
  return <button className={`setting-toggle ${checked ? 'setting-toggle--on' : ''}`} role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}><span /></button>;
}

export default function Settings() {
  const preferences = usePreferences();
  const { clear: clearHistory } = useSearchHistory();
  const [cleared, setCleared] = useState(false);
  const eraseHistory = () => { clearHistory(); setCleared(true); window.setTimeout(() => setCleared(false), 2200); };
  return <div className="settings-page">
    <div className="page-heading"><div><span className="eyebrow"><Settings2 size={12} /> PERSONALIZE YOUR EXPERIENCE</span><h1>NEBULA <em>settings.</em></h1><p>Fine-tune the way you explore movie meaning.</p></div></div>
    <section className="settings-group"><div className="settings-group-heading"><span className="settings-group-icon"><Zap size={16} /></span><div><h2>Experience</h2><p>Motion and recommendation display preferences.</p></div></div>
      <div className="settings-row"><div><strong>Cinematic motion</strong><span>Enable orbital, particle, and page transition animations.</span></div><Toggle checked={preferences.motionEffects} onChange={(value) => preferences.update('motionEffects', value)} label="Cinematic motion" /></div>
      <div className="settings-row"><div><strong>Show similarity values</strong><span>Display cosine similarity on live results. Sample picks remain marked as demos.</span></div><Toggle checked={preferences.showSimilarity} onChange={(value) => preferences.update('showSimilarity', value)} label="Show similarity values" /></div>
    </section>
    <section className="settings-group"><div className="settings-group-heading"><span className="settings-group-icon"><Sparkles size={16} /></span><div><h2>Local data</h2><p>Your watchlist and search history stay in this browser.</p></div></div>
      <div className="settings-row"><div><strong>Clear search history</strong><span>Remove saved queries from this device.</span></div><button className="settings-action" onClick={eraseHistory}>{cleared ? <Check size={14} /> : <RotateCcw size={14} />}{cleared ? 'Cleared' : 'Clear history'}</button></div>
    </section>
    <p className="settings-footnote">NEBULA sends natural-language search requests to the configured Spring Boot API. The demo archive and Vector Universe projection are local illustrations.</p>
  </div>;
}
