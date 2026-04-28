import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import AppLayout from '../components/AppLayout';
import Link from 'next/link';
import {
  Activity, Upload, CheckCircle, AlertTriangle, Brain, TrendingUp,
  Eye, Clock, ChevronRight, Zap, BarChart2
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell
} from 'recharts';
import * as api from '../services/api';

/* ──────────── Mock data ──────────── */
const weeklyData = [
  { day: 'Mon', scans: 12, positive: 4 },
  { day: 'Tue', scans: 18, positive: 6 },
  { day: 'Wed', scans:  9, positive: 3 },
  { day: 'Thu', scans: 22, positive: 9 },
  { day: 'Fri', scans: 15, positive: 5 },
  { day: 'Sat', scans:  7, positive: 2 },
  { day: 'Sun', scans:  5, positive: 1 },
];

const tumorTypeData = [
  { name: 'Glioma',     value: 38, color: '#ef4444' },
  { name: 'Meningioma', value: 27, color: '#f59e0b' },
  { name: 'Pituitary',  value: 21, color: '#a855f7' },
  { name: 'No Tumour',  value: 14, color: '#10b981' },
];

const recentActivity = [
  { id: 1, patient: 'PAT-8821', scan: 'MRI_0821.jpg', result: 'Glioma',     confidence: 94.7, risk: 'high',     date: '20 Apr 2026' },
  { id: 2, patient: 'PAT-8820', scan: 'MRI_0820.jpg', result: 'No Tumour',  confidence: 98.1, risk: 'none',     date: '20 Apr 2026' },
  { id: 3, patient: 'PAT-8819', scan: 'MRI_0819.jpg', result: 'Meningioma', confidence: 87.3, risk: 'moderate', date: '20 Apr 2026' },
  { id: 4, patient: 'PAT-8818', scan: 'MRI_0818.jpg', result: 'Pituitary',  confidence: 91.5, risk: 'high',     date: '19 Apr 2026' },
  { id: 5, patient: 'PAT-8817', scan: 'MRI_0817.jpg', result: 'No Tumour',  confidence: 96.4, risk: 'none',     date: '19 Apr 2026' },
];

const riskBadge = {
  high:     'badge-danger',
  moderate: 'badge-warning',
  low:      'badge-info',
  none:     'badge-success',
};
const riskLabel = {
  high: 'High Risk', moderate: 'Moderate', low: 'Low Risk', none: 'Negative',
};

const tooltipStyle = {
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 12,
  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
  fontSize: 12,
  color: '#f1f5f9',
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp  = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

/* ──────────── Inline stat card ──────────── */
function Stat({ icon: Icon, label, value, sub, accent, trend }) {
  return (
    <div className="stat-box no-hover" style={{ '--accent': accent }}>
      <div className="sb-left">
        <div className="sb-icon" style={{ background: `${accent}18`, boxShadow: `0 4px 14px ${accent}30` }}>
          <Icon size={20} color={accent} />
        </div>
      </div>
      <div className="sb-right">
        <div className="sb-val-row">
          <p className="sb-val">{value}</p>
          {trend !== undefined && (
            <span className="sb-trend">
              <TrendingUp size={11} /> +{trend}%
            </span>
          )}
        </div>
        <p className="sb-lbl">{label}</p>
        {sub && <p className="sb-sub">{sub}</p>}
      </div>
      <style jsx>{`
        .stat-box {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: var(--space-4) var(--space-5);
          display: flex; align-items: center; gap: var(--space-4);
          box-shadow: var(--shadow-card);
          position: relative; overflow: hidden;
          transition: border-color var(--transition-base), box-shadow var(--transition-base);
        }
        .stat-box::after {
          content: '';
          position: absolute; top: 0; right: 0;
          width: 90px; height: 90px;
          background: radial-gradient(circle, var(--accent)18 0%, transparent 70%);
          pointer-events: none;
        }
        .stat-box:hover { border-color: var(--border-default); box-shadow: var(--shadow-card-hover); }
        .sb-left { flex-shrink: 0; }
        .sb-icon {
          width: 48px; height: 48px;
          border-radius: var(--radius-lg);
          display: flex; align-items: center; justify-content: center;
        }
        .sb-right { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; }
        .sb-val-row { display: flex; align-items: center; gap: 8px; margin-bottom: 2px; }
        .sb-val {
          font-family: var(--font-heading);
          font-size: var(--text-2xl); font-weight: 800;
          color: var(--text-primary); line-height: 1;
          letter-spacing: -0.5px;
        }
        .sb-trend {
          display: inline-flex; align-items: center; gap: 3px;
          font-size: 11px; font-weight: 700;
          color: var(--color-success-light);
          background: var(--color-success-50);
          padding: 2px 6px; border-radius: var(--radius-full);
        }
        .sb-lbl { font-size: var(--text-sm); font-weight: 600; color: var(--text-secondary); line-height: 1.2; }
        .sb-sub { font-size: 11px; color: var(--text-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      `}</style>
    </div>
  );
}

/* ──────────── Page ──────────── */
export default function Dashboard() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [user, setUser] = useState({ name: 'Dr. Chishotomu' });

  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
    
    api.getPredictionStatistics()
      .then(d  => setStats(d))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  const total    = stats?.total_predictions ?? 88;
  const positive = stats?.tumor_cases       ?? 37;
  const negative = stats?.no_tumor_cases    ?? 51;

  return (
    <AppLayout>
      <Head><title>Dashboard | NeuroSight AI</title></Head>

      {/* ── Header ── */}
      <div className="db-header">
        <div>
          <h1 className="db-title">Dashboard</h1>
          <p className="db-sub">Welcome back, <strong>{user.name}</strong> &mdash; here&apos;s your diagnostic overview.</p>
        </div>
        <div className="db-actions">
          <span className="db-date">
            <Clock size={13} />
            {new Date().toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long' })}
          </span>
          <Link href="/scan" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            <Upload size={15} /> New Scan
          </Link>
        </div>
      </div>

      {/* ── Stat Cards Row 1 ── */}
      <motion.div initial="hidden" animate="show" variants={stagger} className="stats-row">
        <motion.div variants={fadeUp}><Stat icon={Brain}         label="Total Scans"     value={loading ? '…' : total}    sub="All time"                        accent="#6366f1" trend={12} /></motion.div>
        <motion.div variants={fadeUp}><Stat icon={AlertTriangle} label="Tumour Positive" value={loading ? '…' : positive}  sub={`${total ? Math.round(positive/total*100) : 0}% positive rate`} accent="#ef4444" trend={8} /></motion.div>
        <motion.div variants={fadeUp}><Stat icon={CheckCircle}   label="Tumour Negative" value={loading ? '…' : negative}  sub={`${total ? Math.round(negative/total*100) : 0}% clear rate`}    accent="#10b981" trend={15} /></motion.div>
        <motion.div variants={fadeUp}><Stat icon={Activity}      label="This Week"       value="88"                         sub="+9 vs last week"                 accent="#06b6d4" trend={5} /></motion.div>
      </motion.div>

      {/* ── Stat Cards Row 2 ── */}
      <motion.div initial="hidden" animate="show" variants={stagger} className="stats-row stats-row-2">
        <motion.div variants={fadeUp}><Stat icon={TrendingUp} label="Avg Confidence" value="92.4%" sub="Across all predictions" accent="#14b8a6" /></motion.div>
        <motion.div variants={fadeUp}><Stat icon={Zap}        label="Urgent Cases"   value="7"     sub="Awaiting radiologist review" accent="#f59e0b" /></motion.div>
        <motion.div variants={fadeUp}><Stat icon={BarChart2}  label="Glioma Cases"   value="38%"   sub="Of all positive scans" accent="#a855f7" /></motion.div>
        <motion.div variants={fadeUp}><Stat icon={Eye}        label="Reviewed"       value="81"    sub="Of 88 scans signed off" accent="#22d3ee" /></motion.div>
      </motion.div>

      {/* ── Charts ── */}
      {isClient && (
        <div className="charts-row">
          {/* Area chart */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="card no-hover chart-card">
            <div className="chart-hdr">
              <div>
                <h3 className="chart-title">Weekly Scan Activity</h3>
                <p className="chart-sub">Total scans vs tumour-positive cases — last 7 days</p>
              </div>
              <span className="badge badge-info">Live</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={weeklyData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gScans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gPos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="scans"    stroke="#6366f1" strokeWidth={2.5} fill="url(#gScans)" name="Total Scans" />
                <Area type="monotone" dataKey="positive" stroke="#ef4444" strokeWidth={2.5} fill="url(#gPos)"   name="Positive Cases" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie chart */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className="card no-hover chart-card chart-donut">
            <div className="chart-hdr">
              <div>
                <h3 className="chart-title">Tumour Distribution</h3>
                <p className="chart-sub">By classification type</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={tumorTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="value">
                  {tumorTypeData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-legend">
              {tumorTypeData.map(d => (
                <div key={d.name} className="donut-row">
                  <span className="donut-dot" style={{ background: d.color }} />
                  <span className="donut-lbl">{d.name}</span>
                  <span className="donut-val">{d.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* ── Recent Activity Table ── */}
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.5}} className="card no-hover activity-card">
        <div className="chart-hdr">
          <div>
            <h3 className="chart-title">Recent Activity</h3>
            <p className="chart-sub">Latest diagnostic analyses</p>
          </div>
          <Link href="/records" className="btn btn-ghost btn-sm" style={{ gap: '0.35rem', display: 'flex', alignItems: 'center' }}>
            View All <ChevronRight size={13} />
          </Link>
        </div>
        <div className="table-wrapper" style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Scan File</th>
                <th>Diagnosis</th>
                <th>Confidence</th>
                <th>Risk</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map(row => (
                <tr key={row.id}>
                  <td><span className="pt-id">{row.patient}</span></td>
                  <td><span className="file-tag">{row.scan}</span></td>
                  <td>
                    <span style={{
                      fontWeight: 700,
                      fontSize: 'var(--text-sm)',
                      color: row.risk === 'none' ? 'var(--color-success-light)' : 'var(--color-danger-light)',
                    }}>
                      {row.result}
                    </span>
                  </td>
                  <td>
                    <div className="conf-cell">
                      <div className="conf-track">
                        <div style={{
                          width: `${row.confidence}%`,
                          background: row.risk === 'none' ? 'var(--color-success)' : 'var(--color-primary)',
                          height: '100%', borderRadius: '9999px',
                        }} />
                      </div>
                      <span>{row.confidence}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${riskBadge[row.risk]}`}>{riskLabel[row.risk]}</span></td>
                  <td><span className="date-lbl">{row.date}</span></td>
                  <td>
                    <Link href={`/detail/${row.id}`} className="btn btn-ghost btn-sm btn-icon">
                      <Eye size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <style jsx>{`
        /* ── Header ── */
        .db-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: var(--space-8); flex-wrap: wrap; gap: var(--space-4);
        }
        .db-title { font-size: var(--text-3xl); font-weight: 800; color: var(--text-primary); letter-spacing: -0.5px; }
        .db-sub   { font-size: var(--text-sm); color: var(--text-muted); margin-top: 4px; }
        .db-sub strong { color: var(--text-secondary); }
        .db-actions { display: flex; align-items: center; gap: var(--space-3); }
        .db-date {
          display: flex; align-items: center; gap: 7px;
          font-size: var(--text-xs); font-weight: 600; color: var(--text-muted);
          background: var(--bg-glass); border: 1px solid var(--border-subtle);
          padding: 7px 14px; border-radius: var(--radius-full);
        }

        /* ── Stats ── */
        :global(.stats-row) {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-5);
          margin-bottom: var(--space-5);
        }
        :global(.stats-row-2) { margin-bottom: var(--space-8); }
        @media (max-width: 1200px) { :global(.stats-row) { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px)  { :global(.stats-row) { grid-template-columns: 1fr; } }

        /* ── Charts ── */
        .charts-row {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: var(--space-6);
          margin-bottom: var(--space-6);
          align-items: start;
        }
        @media (max-width: 1100px) { .charts-row { grid-template-columns: 1fr; } }

        .chart-card { padding: var(--space-6); }
        .chart-donut { display: flex; flex-direction: column; }
        .chart-hdr {
          display: flex; align-items: flex-start; justify-content: space-between;
          margin-bottom: var(--space-5);
        }
        .chart-title { font-size: var(--text-base); font-weight: 700; color: var(--text-primary); }
        .chart-sub   { font-size: var(--text-xs); color: var(--text-muted); margin-top: 3px; }

        .donut-legend { display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-5); }
        .donut-row    { display: flex; align-items: center; gap: var(--space-3); }
        .donut-dot    { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .donut-lbl    { flex: 1; font-size: var(--text-sm); color: var(--text-secondary); }
        .donut-val    { font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); }

        /* ── Activity ── */
        .activity-card { padding: var(--space-6); margin-bottom: var(--space-6); }
        .pt-id    { font-weight: 700; font-size: var(--text-sm); color: var(--text-primary); }
        .file-tag {
          font-size: 11px; font-family: monospace; color: var(--text-muted);
          background: var(--bg-glass); border: 1px solid var(--border-subtle);
          padding: 2px 7px; border-radius: 4px;
        }
        .date-lbl   { font-size: var(--text-xs); color: var(--text-muted); white-space: nowrap; }
        .conf-cell  { display: flex; align-items: center; gap: var(--space-2); font-size: var(--text-sm); font-weight: 600; color: var(--text-primary); }
        .conf-track { width: 52px; height: 4px; background: var(--bg-glass); border-radius: 9999px; overflow: hidden; flex-shrink: 0; border: 1px solid var(--border-subtle); }
      `}</style>
    </AppLayout>
  );
}
