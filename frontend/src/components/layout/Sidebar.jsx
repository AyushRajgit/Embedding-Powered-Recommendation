import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Bookmark, ChevronLeft, ChevronRight, Compass, History, House, Orbit, Search, Settings2, Sparkles, WandSparkles } from 'lucide-react';

const links = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/search', label: 'Semantic Search', icon: Search },
  { to: '/universe', label: 'Vector Universe', icon: Orbit },
  { to: '/explore', label: 'Explore Movies', icon: Compass },
  { to: '/moods', label: 'Discover by Mood', icon: WandSparkles },
  { to: '/watchlist', label: 'My Watchlist', icon: Bookmark },
  { to: '/history', label: 'Search History', icon: History },
  { to: '/settings', label: 'Settings', icon: Settings2 },
];

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const [hideCard, setHideCard] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);

  return <>
    {mobileOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={closeMobile} />}
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${mobileOpen ? 'sidebar--mobile-open' : ''}`}>
      <div className="sidebar-brand-wrap">
        <NavLink to="/" className="sidebar-brand" onClick={closeMobile} aria-label="NEBULA home">
          <span className="nebula-planet"><span /></span>
          <span className="sidebar-brand-copy"><strong>NEBULA</strong><small>Semantic Movie Intelligence</small></span>
        </NavLink>
        <button className="sidebar-collapse" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>

      <div className="sidebar-section-label">DISCOVER</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon, end }, index) => {
          const active = location.pathname === to || (!end && to !== '/' && location.pathname.startsWith(`${to}/`));
          return <NavLink key={to} to={to} end={end} onClick={closeMobile} title={collapsed ? label : undefined} className={({ isActive }) => `sidebar-link ${isActive || active ? 'sidebar-link--active' : ''} ${index === 5 ? 'sidebar-link--group-start' : ''}`}>
            <Icon size={18} strokeWidth={1.7} /><span>{label}</span>{label === 'Semantic Search' && <i className="sidebar-signal" />}
          </NavLink>;
        })}
      </nav>

      {!hideCard && <div className="sidebar-intelligence-card">
        <button className="sidebar-card-close" aria-label="Hide vector intelligence card" onClick={() => setHideCard(true)}>×</button>
        <div className="sidebar-card-star"><Sparkles size={18} /></div>
        <small>POWERED BY</small><strong>Vector Embeddings</strong>
        <p>Find movies that truly match your vibe.</p>
        <div className="sidebar-card-wave"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
      </div>}

      <div className="sidebar-bottom"><span className="status-pulse" /> <span>SEMANTIC ENGINE READY</span></div>
    </aside>
  </>;
}
