import React from 'react';
import { AlertTriangle, CheckCircle, Info, Activity } from 'lucide-react';

const severityConfig = {
  none: {
    label: 'No Tumour Detected',
    color: 'var(--color-success)',
    bg: 'var(--color-success-50)',
    border: 'rgba(16,185,129,0.3)',
    icon: CheckCircle,
    ring: 'rgba(16,185,129,0.2)',
    percent: 5,
  },
  low: {
    label: 'Low Risk',
    color: '#f59e0b',
    bg: '#fffbeb',
    border: '#fde68a',
    icon: Info,
    ring: 'rgba(245,158,11,0.2)',
    percent: 35,
  },
  moderate: {
    label: 'Moderate Risk',
    color: '#f97316',
    bg: '#fff7ed',
    border: '#fed7aa',
    icon: AlertTriangle,
    ring: 'rgba(249,115,22,0.2)',
    percent: 65,
  },
  high: {
    label: 'High Risk – Urgent Review',
    color: 'var(--color-danger)',
    bg: 'var(--color-danger-50)',
    border: 'rgba(239,68,68,0.3)',
    icon: AlertTriangle,
    ring: 'rgba(239,68,68,0.2)',
    percent: 90,
  },
};

export function getSeverityFromResult(classLabel, confidence) {
  if (!classLabel || classLabel === 'NO_TUMOR') return 'none';
  const conf = confidence || 0;
  if (conf < 0.5) return 'low';
  if (conf < 0.75) return 'moderate';
  return 'high';
}

export default function SeverityBadge({ severity = 'none', large = false }) {
  const cfg = severityConfig[severity] || severityConfig.none;
  const Icon = cfg.icon;
  const gaugeOffset = 220 - (220 * cfg.percent / 100);

  if (large) {
    return (
      <div className="severity-large" style={{ borderColor: cfg.border, background: cfg.bg }}>
        <div className="severity-gauge-wrapper">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="35" fill="none" stroke={cfg.ring} strokeWidth="10" />
            <circle
              cx="60" cy="60" r="35" fill="none"
              stroke={cfg.color} strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="220"
              strokeDashoffset={gaugeOffset}
              style={{ transition: 'stroke-dashoffset 1.5s ease', transform: 'rotate(-90deg)', transformOrigin: '60px 60px' }}
            />
            <text x="60" y="65" textAnchor="middle" fontSize="18" fontWeight="800" fill={cfg.color}>
              {cfg.percent}%
            </text>
          </svg>
        </div>
        <div className="severity-info">
          <div className="severity-icon-big" style={{ background: cfg.color }}>
            <Icon size={22} color="white" />
          </div>
          <div>
            <p className="severity-level-label">Risk Assessment</p>
            <p className="severity-level-value" style={{ color: cfg.color }}>{cfg.label}</p>
          </div>
        </div>
        <style jsx>{`
          .severity-large {
            padding: var(--space-5);
            border-radius: var(--radius-xl);
            border: 1.5px solid;
            display: flex;
            align-items: center;
            gap: var(--space-4);
          }
          .severity-gauge-wrapper { flex-shrink: 0; }
          .severity-info { display: flex; align-items: center; gap: var(--space-4); }
          .severity-icon-big {
            width: 50px; height: 50px;
            border-radius: var(--radius-lg);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .severity-level-label { font-size: var(--text-xs); font-weight: 600; color: var(--color-gray-500); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
          .severity-level-value { font-size: var(--text-lg); font-weight: 700; }
        `}</style>
      </div>
    );
  }

  return (
    <span className="severity-badge" style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}>
      <Icon size={12} />
      {cfg.label}
      <style jsx>{`
        .severity-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: var(--text-xs);
          font-weight: 700;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          border: 1px solid;
        }
      `}</style>
    </span>
  );
}
