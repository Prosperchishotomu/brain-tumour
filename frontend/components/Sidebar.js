import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  LayoutDashboard, Upload, History, FileText,
  Settings, Phone, Brain, ChevronRight, Activity,
  Info, LogOut, ChevronDown
} from 'lucide-react';

const sidebarLinks = [
  { section: 'Diagnostic', items: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/scan', label: 'New Scan Analysis', icon: Upload },
    { href: '/records', label: 'Patient Records', icon: History },
  ]},
  { section: 'System', items: [
    { href: '/profile', label: 'Clinical Profile', icon: Settings },
    { href: '/contact', label: 'Help & Support', icon: Phone },
    { href: '/about', label: 'About Engine', icon: Info },
  ]},
];

export default function Sidebar({ open, onClose }) {
  const router = useRouter();
  const [user, setUser] = React.useState({ name: 'Dr. Chishotomu', initials: 'DC', role: 'Lead Neuroradiologist' });
  
  React.useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(u => ({ ...u, name: parsed.name, initials: parsed.initials }));
    }
  }, []);

  const isActive = (href) => router.pathname === href || router.pathname.startsWith(href + '/');

  return (
    <>
      {open && <div className="sb-overlay" onClick={onClose} />}

      <aside className={`sidebar${open ? ' sidebar-open' : ''}`}>
        {/* Brand */}
        <div className="sb-brand">
          <Link href="/" className="sb-brand-link">
            <div className="sb-brand-icon">
              <Brain size={20} color="white" />
            </div>
            <div className="sb-brand-text">
              <span className="sb-brand-title">NeuroSight</span>
              <span className="sb-brand-badge">AI</span>
            </div>
          </Link>
        </div>

        {/* User context */}
        <div className="sb-user">
          <div className="sb-user-avatar">{user.initials}</div>
          <div className="sb-user-info">
            <p className="sb-user-name">{user.name}</p>
            <p className="sb-user-role">{user.role}</p>
          </div>
          <ChevronDown size={14} className="sb-user-chevron" />
        </div>

        {/* Navigation */}
        <nav className="sb-nav">
          {sidebarLinks.map(group => (
            <div key={group.section} className="sb-group">
              <p className="sb-section-title">{group.section}</p>
              <div className="sb-items">
                {group.items.map(item => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link key={item.href} href={item.href}
                      className={`sb-item${active ? ' active' : ''}`}
                      onClick={onClose}>
                      <Icon size={18} className="sb-item-icon" />
                      <span className="sb-item-label">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="sb-footer">
          <div className="sb-status">
            <span className="sb-status-dot" />
            <span>Secure Connection</span>
          </div>
          <Link href="/login" className="sb-logout">
            <LogOut size={15} />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      <style jsx>{`
        .sb-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.6); backdrop-filter: blur(4px);
          z-index: 980; display: none;
        }
        @media (max-width: 1024px) { .sb-overlay { display: block; } }

        .sidebar {
          position: fixed; top: 0; left: 0; bottom: 0;
          width: var(--sidebar-width);
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border-subtle);
          display: flex; flex-direction: column;
          z-index: 990;
          transition: transform var(--transition-base);
        }
        @media (max-width: 1024px) {
          .sidebar { transform: translateX(-100%); }
          .sidebar-open { transform: translateX(0); }
        }

        /* Brand */
        .sb-brand {
          height: var(--navbar-height);
          padding: 0 var(--space-6);
          display: flex; align-items: center;
          border-bottom: 1px solid var(--border-subtle);
        }
        .sb-brand-link { display: flex; align-items: center; gap: 10px; }
        .sb-brand-icon {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(99,102,241,0.3);
        }
        .sb-brand-text { display: flex; align-items: baseline; gap: 4px; }
        .sb-brand-title { font-family: var(--font-heading); font-size: 16px; font-weight: 800; color: white; letter-spacing: -0.3px; }
        .sb-brand-badge { font-size: 10px; font-weight: 800; color: var(--color-primary-light); background: rgba(99,102,241,0.15); padding: 1px 6px; border-radius: var(--radius-full); }

        /* User context */
        .sb-user {
          display: flex; align-items: center; gap: 12px;
          padding: var(--space-4) var(--space-5);
          margin: var(--space-4) var(--space-4) 0;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: var(--radius-lg);
          cursor: pointer; transition: background var(--transition-fast);
        }
        .sb-user:hover { background: rgba(255,255,255,0.04); }
        .sb-user-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 800; color: white;
          box-shadow: inset 0 2px 4px rgba(255,255,255,0.2); flex-shrink: 0;
        }
        .sb-user-info { flex: 1; min-width: 0; overflow: hidden; }
        .sb-user-name { font-size: var(--text-sm); font-weight: 600; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sb-user-role { font-size: 11px; color: var(--text-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sb-user-chevron { color: var(--text-muted); flex-shrink: 0; }

        /* Nav */
        .sb-nav { flex: 1; padding: var(--space-6) var(--space-4); overflow-y: auto; }
        .sb-nav::-webkit-scrollbar { width: 4px; }
        .sb-nav::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        .sb-group { margin-bottom: var(--space-6); }
        .sb-section-title {
          font-size: 11px; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.1em; color: var(--text-muted);
          margin-bottom: var(--space-3); padding-left: var(--space-2);
        }
        .sb-items { display: flex; flex-direction: column; gap: 2px; }
        :global(.sb-item) {
          display: flex; align-items: center; gap: 12px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
          text-decoration: none;
        }
        :global(.sb-item:hover) { color: white; background: rgba(255,255,255,0.03); }
        :global(.sb-item.active) { background: rgba(99,102,241,0.1); color: white; }
        :global(.sb-item-icon) { color: inherit; opacity: 0.7; transition: opacity var(--transition-fast); }
        :global(.sb-item.active .sb-item-icon) { color: var(--color-primary-light); opacity: 1; }
        :global(.sb-item-label) { font-size: var(--text-sm); font-weight: 500; }

        /* Footer */
        .sb-footer {
          padding: var(--space-5);
          border-top: 1px solid var(--border-subtle);
          background: rgba(0,0,0,0.2);
        }
        .sb-status {
          display: flex; align-items: center; gap: 8px;
          font-size: 11px; font-weight: 600; color: var(--text-muted);
          margin-bottom: var(--space-4);
          padding: 6px 10px; background: rgba(255,255,255,0.02);
          border-radius: var(--radius-md); border: 1px solid rgba(255,255,255,0.03);
        }
        .sb-status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--color-success); }
        .sb-logout {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-size: var(--text-sm); font-weight: 500;
          transition: all var(--transition-fast);
        }
        .sb-logout:hover { background: rgba(239,68,68,0.1); color: var(--color-danger-light); }
      `}</style>
    </>
  );
}
