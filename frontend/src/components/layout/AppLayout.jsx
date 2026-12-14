import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return <div className={`app-shell ${collapsed ? 'app-shell--collapsed' : ''}`}>
    <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
    <div className="main-shell"><Topbar onMenuClick={() => setMobileOpen(true)} /><main className="main-content">{children}</main></div>
  </div>;
}
