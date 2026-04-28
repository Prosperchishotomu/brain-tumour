import React from 'react';
import Link from 'next/link';
import { Brain, Mail, Phone, MapPin, Shield, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="footer-main container">
        <div className="footer-brand-col">
          <div className="footer-brand">
            <div className="footer-brand-icon">
              <Brain size={18} color="white" />
            </div>
            <span className="footer-brand-name">NeuroSight AI</span>
          </div>
          <p className="footer-brand-desc">
            Advanced AI-powered brain tumour detection platform designed for hospitals,
            diagnostic centres, and research institutions worldwide.
          </p>
          <div className="footer-cert">
            <Shield size={12} />
            <span>HIPAA Compliant & Certified</span>
          </div>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Platform</h4>
          <ul className="footer-links">
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li><Link href="/scan">New Scan</Link></li>
            <li><Link href="/records">Patient Records</Link></li>
            <li><Link href="/about">About System</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Resources</h4>
          <ul className="footer-links">
            <li><Link href="/contact">Support Centre</Link></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">API Reference</a></li>
            <li><a href="#">System Status</a></li>
          </ul>
        </div>

        <div className="footer-contact-col">
          <h4 className="footer-col-title">Contact</h4>
          <ul className="footer-contact-items">
            <li><Mail size={13} /><span>support@neurosight.ai</span></li>
            <li><Phone size={13} /><span>+1 (800) 123-4567</span></li>
            <li><MapPin size={13} /><span>Medical Innovation Hub, Boston MA</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom container">
        <p className="footer-copy">© 2026 NeuroSight AI. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-surface);
          border-top: 1px solid var(--border-subtle);
          padding-top: var(--space-16);
          position: relative;
          overflow: hidden;
        }
        .footer-glow {
          position: absolute; top: 0; left: 50%; transform: translateX(-50%);
          width: 600px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent);
        }
        .footer-main {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: var(--space-12);
          padding-bottom: var(--space-12);
        }
        @media (max-width:1024px){ .footer-main { grid-template-columns: 1fr 1fr; gap: var(--space-8); } }
        @media (max-width:640px){ .footer-main { grid-template-columns: 1fr; } }
        .footer-brand { display: flex; align-items: center; gap: 10px; margin-bottom: var(--space-4); }
        .footer-brand-icon {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 14px rgba(99,102,241,0.35);
        }
        .footer-brand-name {
          font-family: var(--font-heading);
          font-size: var(--text-lg); font-weight: 800; color: white;
        }
        .footer-brand-desc {
          font-size: var(--text-sm); color: var(--text-muted);
          line-height: 1.7; margin-bottom: var(--space-4);
        }
        .footer-cert {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: var(--text-xs); font-weight: 700;
          color: var(--color-success-light);
          background: var(--color-success-50);
          border: 1px solid rgba(16,185,129,0.2);
          padding: 4px 12px; border-radius: var(--radius-full);
        }
        .footer-col-title {
          font-size: var(--text-xs); font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: var(--space-4);
          text-transform: uppercase; letter-spacing: 0.1em;
        }
        .footer-links { list-style: none; display: flex; flex-direction: column; gap: var(--space-2); }
        .footer-links a {
          font-size: var(--text-sm); color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .footer-links a:hover { color: var(--text-primary); }
        .footer-contact-items { list-style: none; display: flex; flex-direction: column; gap: var(--space-3); }
        .footer-contact-items li {
          display: flex; align-items: flex-start; gap: var(--space-2);
          font-size: var(--text-sm); color: var(--text-muted);
        }
        .footer-contact-items li :global(svg) { flex-shrink: 0; margin-top: 2px; color: var(--color-primary-light); }
        .footer-bottom {
          display: flex; align-items: center; justify-content: space-between;
          padding: var(--space-5) 0;
          border-top: 1px solid var(--border-subtle);
        }
        @media (max-width:640px){ .footer-bottom { flex-direction: column; gap: var(--space-3); } }
        .footer-copy { font-size: var(--text-sm); color: var(--text-muted); }
        .footer-legal { display: flex; align-items: center; gap: var(--space-5); }
        .footer-legal a { font-size: var(--text-sm); color: var(--text-muted); transition: color var(--transition-fast); }
        .footer-legal a:hover { color: white; }
      `}</style>
    </footer>
  );
}
