import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import AppLayout from '../components/AppLayout';
import SeverityBadge, { getSeverityFromResult } from '../components/SeverityBadge';
import Link from 'next/link';
import { Search, Eye, Calendar, ChevronLeft, ChevronRight, SortAsc, SortDesc, CheckCircle, RefreshCw, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import * as api from '../services/api';

const FILTERS = ['All','GLIOMA','MENINGIOMA','PITUITARY','NO_TUMOR'];

export default function RecordsPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortDesc, setSortDesc] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getPredictionHistory(page, 10, filter === 'All' ? null : filter)
      .then(data => {
        setRecords(data.results || data || []);
        if (data.count) setTotalPages(Math.ceil(data.count / 10));
      })
      .catch(() => setRecords([]))
      .finally(() => setLoading(false));
  }, [page, filter]);

  const filtered = records.filter(r => {
    const q = search.toLowerCase();
    return r.patient_id?.toLowerCase().includes(q) || r.scan_filename?.toLowerCase().includes(q) || r.result?.toLowerCase().includes(q);
  });

  const sorted = [...filtered].sort((a,b) => {
    const da = new Date(a.created_at), db = new Date(b.created_at);
    return sortDesc ? db - da : da - db;
  });

  return (
    <AppLayout>
      <Head><title>Patient Records | NeuroSight AI</title></Head>

      <div className="rec-header">
        <div>
          <h1 className="rec-title">Patient Records</h1>
          <p className="rec-sub">Browse and search past brain scan analyses</p>
        </div>
        <Link href="/scan" className="btn btn-primary">
          <Upload size={15} /> New Analysis
        </Link>
      </div>

      {/* Toolbar */}
      <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="card rec-toolbar">
        <div className="search-wrap">
          <Search size={15} className="search-ico" />
          <input className="search-inp" placeholder="Search patient ID, file, or result..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-pills">
          {FILTERS.map(f => (
            <button key={f} className={`filter-pill${filter===f?' filter-pill-active':''}`}
              onClick={() => { setFilter(f); setPage(1); }}>
              {f==='NO_TUMOR' ? 'Negative' : f==='All' ? 'All' : f.charAt(0)+f.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setSortDesc(d => !d)}>
          {sortDesc ? <SortDesc size={14}/> : <SortAsc size={14}/>}
          {sortDesc ? 'Newest' : 'Oldest'}
        </button>
        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => window.location.reload()} title="Refresh">
          <RefreshCw size={14}/>
        </button>
      </motion.div>

      {/* Table */}
      <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="card rec-table-card">
        {loading ? (
          <div className="rec-loading">
            {[...Array(5)].map((_,i) => (
              <div key={i} className="skel-row">
                <div className="skeleton" style={{width:'14%',height:16}} />
                <div className="skeleton" style={{width:'20%',height:16}} />
                <div className="skeleton" style={{width:'12%',height:16}} />
                <div className="skeleton" style={{width:'12%',height:16}} />
                <div className="skeleton" style={{width:'10%',height:22,borderRadius:12}} />
                <div className="skeleton" style={{width:'13%',height:16}} />
                <div className="skeleton" style={{width:'7%',height:28,borderRadius:8}} />
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="rec-empty">
            <div className="re-icon"><CheckCircle size={36} color="rgba(99,102,241,0.3)" /></div>
            <h3>No Records Found</h3>
            <p>No patient records match your current search or filter.</p>
            <Link href="/scan" className="btn btn-primary" style={{marginTop:'var(--space-4)'}}>Upload First Scan</Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Patient ID</th><th>Scan File</th><th>Diagnosis</th>
                  <th>Confidence</th><th>Risk Level</th><th>Date</th><th>Reviewed</th><th></th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((r,i) => {
                  const severity = getSeverityFromResult(r.result, r.confidence);
                  return (
                    <motion.tr key={r.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.03}}>
                      <td><span className="pt-chip">{r.patient_id || `#${String(r.id).padStart(4,'0')}`}</span></td>
                      <td><span className="file-chip">{r.scan_filename || r.image_filename || '—'}</span></td>
                      <td>
                        <span style={{fontWeight:700, fontSize:'var(--text-sm)', color: r.result==='NO_TUMOR' ? 'var(--color-success-light)' : 'var(--color-danger-light)'}}>
                          {r.result==='NO_TUMOR' ? 'No Tumour' : (r.result||'—')}
                        </span>
                      </td>
                      <td>
                        <div className="conf-wrap">
                          <div className="conf-bg">
                            <div className="conf-fg" style={{width:`${Math.round((r.confidence||0)*100)}%`}} />
                          </div>
                          <span>{Math.round((r.confidence||0)*100)}%</span>
                        </div>
                      </td>
                      <td><SeverityBadge severity={severity} /></td>
                      <td>
                        <div className="date-wrap">
                          <Calendar size={11}/>
                          <span>{r.created_at ? new Date(r.created_at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}) : '—'}</span>
                        </div>
                      </td>
                      <td>
                        {r.reviewed
                          ? <CheckCircle size={15} color="var(--color-success-light)"/>
                          : <span className="badge badge-gray">Pending</span>}
                      </td>
                      <td>
                        <Link href={`/detail/${r.id}`} className="btn btn-outline btn-sm">
                          <Eye size={12}/> View
                        </Link>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!loading && totalPages > 1 && (
          <div className="pagination">
            <button className="btn btn-ghost btn-sm" disabled={page===1} onClick={() => setPage(p=>p-1)}>
              <ChevronLeft size={14}/> Prev
            </button>
            <span className="page-info">Page {page} of {totalPages}</span>
            <button className="btn btn-ghost btn-sm" disabled={page===totalPages} onClick={() => setPage(p=>p+1)}>
              Next <ChevronRight size={14}/>
            </button>
          </div>
        )}
      </motion.div>

      <style jsx>{`
        .rec-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:var(--space-6); flex-wrap:wrap; gap:var(--space-4); }
        .rec-title { font-size:var(--text-3xl); font-weight:800; color:var(--text-primary); letter-spacing:-0.5px; }
        .rec-sub { font-size:var(--text-sm); color:var(--text-muted); margin-top:4px; }
        .rec-toolbar { padding:var(--space-4); display:flex; align-items:center; gap:var(--space-3); flex-wrap:wrap; margin-bottom:var(--space-5); }
        .search-wrap { position:relative; flex:1; min-width:200px; }
        .search-ico { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--text-muted); pointer-events:none; }
        .search-inp {
          width:100%; padding:9px 12px 9px 36px;
          background:var(--bg-surface-2); border:1.5px solid var(--border-subtle);
          border-radius:var(--radius-md); font-size:var(--text-sm); color:var(--text-primary);
          outline:none; transition:all var(--transition-fast);
        }
        .search-inp::placeholder { color:var(--text-muted); }
        .search-inp:focus { border-color:var(--color-primary); box-shadow:0 0 0 3px rgba(99,102,241,0.15); }
        .filter-pills { display:flex; gap:3px; flex-wrap:wrap; }
        .filter-pill {
          padding:5px 13px; font-size:var(--text-xs); font-weight:600;
          border-radius:var(--radius-full); background:var(--bg-glass); border:1px solid var(--border-subtle);
          color:var(--text-muted); cursor:pointer; transition:all var(--transition-fast);
        }
        .filter-pill:hover { background:var(--bg-glass-hover); color:var(--text-primary); }
        .filter-pill-active { background:var(--color-primary-50) !important; border-color:var(--border-primary) !important; color:var(--color-primary-light) !important; }
        .rec-table-card { overflow:hidden; }
        .rec-loading { padding:var(--space-5); display:flex; flex-direction:column; gap:var(--space-4); }
        .skel-row { display:flex; align-items:center; gap:var(--space-4); }
        .rec-empty { padding:var(--space-16); text-align:center; display:flex; flex-direction:column; align-items:center; gap:var(--space-3); }
        .re-icon { width:72px; height:72px; border-radius:50%; background:rgba(99,102,241,0.06); border:1px solid rgba(99,102,241,0.1); display:flex; align-items:center; justify-content:center; }
        .rec-empty h3 { font-size:var(--text-xl); font-weight:700; color:var(--text-secondary); }
        .rec-empty p { font-size:var(--text-sm); color:var(--text-muted); }
        .pt-chip { font-weight:700; font-size:var(--text-sm); color:var(--text-primary); }
        .file-chip { font-size:var(--text-xs); font-family:monospace; background:var(--bg-glass); border:1px solid var(--border-subtle); padding:2px 7px; border-radius:4px; color:var(--text-muted); }
        .conf-wrap { display:flex; align-items:center; gap:var(--space-2); font-size:var(--text-sm); font-weight:700; color:var(--text-primary); }
        .conf-bg { width:50px; height:4px; background:var(--bg-glass); border-radius:9999px; overflow:hidden; border:1px solid var(--border-subtle); }
        .conf-fg { height:100%; background:linear-gradient(90deg,var(--color-primary),var(--color-accent)); border-radius:9999px; }
        .date-wrap { display:flex; align-items:center; gap:5px; font-size:var(--text-xs); color:var(--text-muted); white-space:nowrap; }
        .pagination { display:flex; align-items:center; justify-content:center; gap:var(--space-4); padding:var(--space-4); border-top:1px solid var(--border-subtle); }
        .page-info { font-size:var(--text-sm); color:var(--text-muted); font-weight:600; }
      `}</style>
    </AppLayout>
  );
}
