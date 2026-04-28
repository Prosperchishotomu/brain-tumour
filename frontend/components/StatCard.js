import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const colorMap = {
  primary:   { grad: 'linear-gradient(135deg,#6366f1,#4338ca)', glow: 'rgba(99,102,241,0.35)',  ring: 'rgba(99,102,241,0.15)'  },
  success:   { grad: 'linear-gradient(135deg,#10b981,#059669)', glow: 'rgba(16,185,129,0.35)',  ring: 'rgba(16,185,129,0.15)'  },
  danger:    { grad: 'linear-gradient(135deg,#ef4444,#dc2626)', glow: 'rgba(239,68,68,0.35)',   ring: 'rgba(239,68,68,0.15)'   },
  warning:   { grad: 'linear-gradient(135deg,#f59e0b,#d97706)', glow: 'rgba(245,158,11,0.35)',  ring: 'rgba(245,158,11,0.15)'  },
  secondary: { grad: 'linear-gradient(135deg,#06b6d4,#0891b2)', glow: 'rgba(6,182,212,0.35)',   ring: 'rgba(6,182,212,0.15)'   },
  teal:      { grad: 'linear-gradient(135deg,#14b8a6,#0d9488)', glow: 'rgba(20,184,166,0.35)',  ring: 'rgba(20,184,166,0.15)'  },
  accent:    { grad: 'linear-gradient(135deg,#a855f7,#9333ea)', glow: 'rgba(168,85,247,0.35)',  ring: 'rgba(168,85,247,0.15)'  },
};

export default function StatCard({ title, value, icon: Icon, color = 'primary', trend, subtitle }) {
  const c = colorMap[color] || colorMap.primary;
  const isPositive = trend === undefined || trend >= 0;

  return (
    <div className="sc-card card">
      <div className="sc-top">
        <div className="sc-icon-ring" style={{ background: c.ring }}>
          <div className="sc-icon" style={{ background: c.grad, boxShadow: `0 6px 20px ${c.glow}` }}>
            {Icon && <Icon size={18} color="white" />}
          </div>
        </div>
        {trend !== undefined && (
          <div className={`sc-trend ${isPositive ? 'sc-trend-up' : 'sc-trend-down'}`}>
            {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      <div className="sc-body">
        <p className="sc-value">{value}</p>
        <p className="sc-title">{title}</p>
        {subtitle && <p className="sc-sub">{subtitle}</p>}
      </div>

      <style jsx>{`
        .sc-card {
          padding: var(--space-5);
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .sc-card::before {
          content: '';
          position: absolute;
          top: 0; right: 0;
          width: 80px; height: 80px;
          background: radial-gradient(circle, ${c.ring} 0%, transparent 70%);
          pointer-events: none;
        }
        .sc-top {
          display: flex; align-items: flex-start;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }
        .sc-icon-ring {
          width: 50px; height: 50px;
          border-radius: var(--radius-lg);
          display: flex; align-items: center; justify-content: center;
        }
        .sc-icon {
          width: 40px; height: 40px;
          border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
        }
        .sc-trend {
          display: flex; align-items: center; gap: 3px;
          font-size: var(--text-xs); font-weight: 700;
          padding: 3px 8px;
          border-radius: var(--radius-full);
        }
        .sc-trend-up { background: var(--color-success-50); color: var(--color-success-light); }
        .sc-trend-down { background: var(--color-danger-50); color: var(--color-danger-light); }
        .sc-body {}
        .sc-value {
          font-family: var(--font-heading);
          font-size: var(--text-3xl);
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1;
          margin-bottom: var(--space-1);
          letter-spacing: -1px;
        }
        .sc-title {
          font-size: var(--text-sm); font-weight: 600;
          color: var(--text-secondary);
          line-height: 1.3;
        }
        .sc-sub {
          font-size: var(--text-xs); color: var(--text-muted);
          margin-top: var(--space-1);
        }
      `}</style>
    </div>
  );
}
