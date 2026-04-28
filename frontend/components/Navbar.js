import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Brain, Menu, X, ChevronDown, Bell, User,
  LayoutDashboard, Upload, History, Settings, Phone, Info, LogOut
} from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/scan', label: 'New Scan' },
  { href: '/records', label: 'Records' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar({ sidebarOpen, setSidebarOpen }) {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState({ name: 'Dr. Chishotomu', initials: 'DC' });
  const dropdownRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser({ name: parsed.name, initials: parsed.initials });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); setUserMenuOpen(false); }, [router.pathname]);

  const isActive = (href) => router.pathname === href;
  const isLanding = ['/', '/about', '/contact'].includes(router.pathname);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}${isLanding ? ' landing' : ''}`}>
      <div className="nb-inner">
        {/* Brand */}
        <div className="nb-brand">
          {!isLanding && (
            <button className="nb-sidebar-toggle" onClick={() => setSidebarOpen && setSidebarOpen(o => !o)} aria-label="Menu">
              <Menu size={18} />
            </button>
          )}
          <Link href="/" className="nb-logo-link">
            <div className="nb-logo-icon">
              <Brain size={20} color="white" />
            </div>
            <div className="nb-logo-text">
              <span className="nb-brand-name">NeuroSight</span>
              <span className="nb-brand-badge">AI</span>
            </div>
          </Link>
        </div>

        {/* Center Nav */}
        {isLanding && (
          <ul className="nb-links">
            {navLinks.map(l => (
              <li key={l.href}>
                <Link href={l.href} className={`nb-link${isActive(l.href) ? ' nb-link-active' : ''}`}>
                  {l.label}
                  {isActive(l.href) && <span className="nb-link-dot" />}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Right actions */}
        <div className="nb-actions">
          <button className="nb-bell-btn" aria-label="Notifications">
            <Bell size={17} />
            <span className="nb-notif-dot" />
          </button>

          <div className="nb-user-wrap" ref={dropdownRef}>
            <button className="nb-user-trigger" onClick={() => setUserMenuOpen(o => !o)}>
              <div className="nb-avatar">{user.initials}</div>
              <span className="nb-user-name">{user.name}</span>
              <ChevronDown size={13} className={`nb-chevron${userMenuOpen ? ' open' : ''}`} />
            </button>

            {userMenuOpen && (
              <div className="nb-dropdown">
                <div className="nb-dropdown-header">
                  <div className="nb-dd-avatar">{user.initials}</div>
                  <div>
                    <p className="nb-dd-name">{user.name}</p>
                    <p className="nb-dd-role">Neuroradiologist</p>
                  </div>
                </div>
                <div className="nb-dropdown-divider" />
                <Link href="/profile" className="nb-dd-item" onClick={() => setUserMenuOpen(false)}>
                  <User size={14} /> Profile & Settings
                </Link>
                <Link href="/dashboard" className="nb-dd-item" onClick={() => setUserMenuOpen(false)}>
                  <LayoutDashboard size={14} /> Dashboard
                </Link>
                <div className="nb-dropdown-divider" />
                <Link href="/login" className="nb-dd-item nb-dd-item-danger" onClick={() => setUserMenuOpen(false)}>
                  <LogOut size={14} /> Sign Out
                </Link>
              </div>
            )}
          </div>

          <button className="nb-mobile-btn" onClick={() => setMobileOpen(o => !o)} aria-label="Toggle menu">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="nb-mobile">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href}
              className={`nb-mobile-link${isActive(l.href) ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="nb-mobile-footer">
            <Link href="/login" className="btn btn-outline btn-sm" onClick={() => setMobileOpen(false)}>Sign In</Link>
          </div>
        </div>
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: var(--navbar-height);
          background: rgba(8,12,20,0.7);
          border-bottom: 1px solid var(--border-subtle);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          transition: background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .scrolled {
          background: rgba(8,12,20,0.92);
          box-shadow: 0 1px 40px rgba(0,0,0,0.5);
          border-bottom-color: var(--border-default);
        }
        .landing { background: rgba(5,8,18,0.6); }
        .landing.scrolled { background: rgba(5,8,18,0.95); }

        .nb-inner {
          height: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 var(--space-6);
          display: flex;
          align-items: center;
          gap: var(--space-5);
        }

        /* Brand */
        .nb-brand { display: flex; align-items: center; gap: var(--space-3); flex-shrink: 0; }
        .nb-sidebar-toggle {
          width: 34px; height: 34px;
          display: flex; align-items: center; justify-content: center;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          cursor: pointer;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .nb-sidebar-toggle:hover { background: var(--bg-glass-hover); color: var(--text-primary); border-color: var(--border-default); }
        .nb-logo-link { display: flex; align-items: center; gap: 10px; }
        .nb-logo-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 16px rgba(99,102,241,0.4);
          flex-shrink: 0;
        }
        .nb-logo-text { display: flex; align-items: baseline; gap: 4px; }
        .nb-brand-name {
          font-family: var(--font-heading);
          font-size: var(--text-xl);
          font-weight: 800;
          color: white;
          letter-spacing: -0.5px;
        }
        .nb-brand-badge {
          font-size: 10px;
          font-weight: 800;
          color: var(--color-primary-light);
          background: rgba(99,102,241,0.15);
          border: 1px solid rgba(99,102,241,0.25);
          padding: 1px 7px;
          border-radius: var(--radius-full);
          letter-spacing: 0.08em;
        }

        /* Center nav */
        .nb-links { display: flex; align-items: center; gap: 2px; list-style: none; flex: 1; justify-content: center; }
        .nb-link {
          position: relative;
          padding: 6px 14px;
          font-size: var(--text-sm);
          font-weight: 500;
          color: rgba(255,255,255,0.6);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
          display: flex; align-items: center; gap: 6px;
        }
        .nb-link:hover { color: white; background: rgba(255,255,255,0.07); }
        .nb-link-active { color: white; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.2); }
        .nb-link-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--color-primary-light); }

        /* Right */
        .nb-actions { display: flex; align-items: center; gap: var(--space-2); margin-left: auto; }
        .nb-bell-btn {
          position: relative;
          width: 36px; height: 36px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .nb-bell-btn:hover { background: var(--bg-glass-hover); color: var(--text-primary); border-color: var(--border-default); }
        .nb-notif-dot {
          position: absolute; top: 7px; right: 7px;
          width: 7px; height: 7px;
          background: var(--color-danger);
          border-radius: 50%;
          border: 1.5px solid var(--bg-app);
          animation: pulse 2s infinite;
        }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

        /* User menu */
        .nb-user-wrap { position: relative; }
        .nb-user-trigger {
          display: flex; align-items: center; gap: 8px;
          padding: 5px 10px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          cursor: pointer;
          color: var(--text-secondary);
          font-size: var(--text-sm);
          font-weight: 500;
          transition: all var(--transition-fast);
        }
        .nb-user-trigger:hover { background: var(--bg-glass-hover); color: var(--text-primary); border-color: var(--border-default); }
        .nb-avatar {
          width: 26px; height: 26px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: 800; color: white; flex-shrink: 0;
        }
        .nb-user-name { font-size: var(--text-sm); color: white; }
        @media (max-width: 768px) { .nb-user-name { display: none; } }
        .nb-chevron { color: var(--text-muted); transition: transform var(--transition-fast); }
        .nb-chevron.open { transform: rotate(180deg); }

        /* Dropdown */
        .nb-dropdown {
          position: absolute; top: calc(100% + 10px); right: 0;
          min-width: 220px;
          background: var(--bg-surface-2);
          border: 1px solid var(--border-default);
          border-radius: var(--radius-xl);
          box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03);
          padding: var(--space-2);
          z-index: 1100;
          animation: ddFade 0.18s cubic-bezier(0.16,1,0.3,1);
        }
        @keyframes ddFade { from{opacity:0;transform:translateY(-8px) scale(0.96)} to{opacity:1;transform:none} }
        .nb-dropdown-header {
          display: flex; align-items: center; gap: var(--space-3);
          padding: var(--space-3) var(--space-3);
          margin-bottom: var(--space-1);
        }
        .nb-dd-avatar {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 800; color: white; flex-shrink: 0;
        }
        .nb-dd-name { font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); }
        .nb-dd-role { font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px; }
        .nb-dropdown-divider { height: 1px; background: var(--border-subtle); margin: var(--space-1) 0; }
        .nb-dd-item {
          display: flex; align-items: center; gap: var(--space-2);
          padding: 8px var(--space-3);
          font-size: var(--text-sm); font-weight: 500;
          color: var(--text-secondary);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
          cursor: pointer;
        }
        .nb-dd-item:hover { background: var(--bg-glass); color: var(--text-primary); }
        .nb-dd-item-danger:hover { background: var(--color-danger-50); color: var(--color-danger-light); }

        /* Mobile */
        .nb-mobile-btn {
          display: none;
          background: var(--bg-glass); border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          width: 36px; height: 36px;
          align-items: center; justify-content: center;
          cursor: pointer; color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .nb-mobile-btn:hover { background: var(--bg-glass-hover); color: var(--text-primary); }
        @media (max-width: 768px) { .nb-links { display: none; } .nb-mobile-btn { display: flex; } }
        .nb-mobile {
          position: absolute; top: var(--navbar-height); left: 0; right: 0;
          background: rgba(8,12,20,0.97);
          border-bottom: 1px solid var(--border-subtle);
          backdrop-filter: blur(20px);
          padding: var(--space-4);
          display: flex; flex-direction: column; gap: 2px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
        }
        .nb-mobile-link {
          padding: 12px var(--space-4);
          font-size: var(--text-base); font-weight: 500;
          color: var(--text-secondary);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }
        .nb-mobile-link:hover, .nb-mobile-link.active { background: var(--bg-glass-hover); color: var(--text-primary); }
        .nb-mobile-footer { padding-top: var(--space-3); border-top: 1px solid var(--border-subtle); margin-top: var(--space-2); }
      `}</style>
    </nav>
  );
}
