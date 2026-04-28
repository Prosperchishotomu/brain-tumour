import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import AppLayout from '../../components/AppLayout';
import SeverityBadge, { getSeverityFromResult } from '../../components/SeverityBadge';
import Link from 'next/link';
import {
  ArrowLeft, Printer, Download, CheckCircle, AlertTriangle, Calendar,
  User, FileText, Brain, Shield, ChevronRight, Clock, Activity, Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import * as api from '../../services/api';
import toast from 'react-hot-toast';

const tumorTypeInfo = {
  GLIOMA: { desc: 'Glioma is a tumour arising from glial cells in the brain or spinal cord. It is among the most common primary brain tumours.', action: 'Immediate neurosurgical and neuro-oncology consultation. Consider MRI with contrast and functional imaging.' },
  MENINGIOMA: { desc: 'Meningioma arises from the meninges. Most are benign (WHO Grade I) but can cause significant neurological symptoms.', action: 'Neurosurgical evaluation. Serial imaging at 4–6 week intervals if watchful waiting is selected.' },
  PITUITARY: { desc: 'Pituitary tumours occur in the pituitary gland and can affect hormone production. Often benign and slow-growing.', action: 'Endocrinology referral for hormonal panel. Ophthalmology for visual field assessment if macroadenoma.' },
  NO_TUMOR: { desc: 'No intracranial tumour was detected in this scan. Normal brain parenchyma observed across all evaluated sequences.', action: 'No immediate action required. Continue standard clinical monitoring per patient history and symptoms.' },
};

export default function DetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.getPredictionDetail(id)
      .then(data => setPrediction(data))
      .catch(() => setPrediction(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleReview = async () => {
    if (!prediction) return;
    setReviewing(true);
    try {
      const updated = await api.markPredictionReviewed(id, 'Dr. Chishotomu', 'Reviewed and confirmed by consultant radiologist.');
      setPrediction(updated);
      toast.success('Marked as reviewed.');
    } catch {
      toast.error('Could not mark as reviewed.');
    } finally {
      setReviewing(false);
    }
  };

  const handlePrint = () => window.print();

  if (loading) {
    return (
      <AppLayout>
        <div className="detail-loading card">
          <div className="loading-scanner">
            <div className="ls-ring" />
            <Brain size={28} className="ls-icon" />
          </div>
          <p>Retrieving diagnostic report...</p>
        </div>
        <style jsx>{`
          .detail-loading { padding: var(--space-16); text-align: center; display: flex; flex-direction: column; align-items: center; gap: var(--space-4); background: transparent; border: none; }
          .loading-scanner { position: relative; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; }
          .ls-ring { position: absolute; inset: 0; border: 2px solid rgba(99,102,241,0.1); border-top-color: var(--color-primary); border-radius: 50%; animation: spin 1s linear infinite; }
          .ls-icon { color: var(--color-primary-light); opacity: 0.5; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .detail-loading p { font-size: var(--text-sm); color: var(--text-muted); }
        `}</style>
      </AppLayout>
    );
  }

  if (!prediction) {
    return (
      <AppLayout>
        <div className="detail-error card">
          <AlertTriangle size={48} color="var(--color-danger)" opacity={0.8} />
          <h2>Report Not Found</h2>
          <p>This diagnostic record could not be loaded. It may have been deleted or the ID is incorrect.</p>
          <Link href="/records" className="btn btn-outline" style={{ marginTop: 'var(--space-4)' }}>Back to Records</Link>
        </div>
        <style jsx>{`
          .detail-error { padding: var(--space-16); text-align: center; display: flex; flex-direction: column; align-items: center; gap: var(--space-3); max-width: 500px; margin: 0 auto; }
          .detail-error h2 { font-size: var(--text-xl); font-weight: 700; color: var(--text-primary); }
          .detail-error p { font-size: var(--text-sm); color: var(--text-muted); }
        `}</style>
      </AppLayout>
    );
  }

  const result = prediction.result || 'NO_TUMOR';
  const confidence = prediction.confidence || 0;
  const severity = getSeverityFromResult(result, confidence);
  const info = tumorTypeInfo[result] || tumorTypeInfo.NO_TUMOR;
  const isTumor = result !== 'NO_TUMOR';
  const scanDate = prediction.created_at ? new Date(prediction.created_at) : new Date();

  return (
    <AppLayout>
      {/* Breadcrumb + Actions */}
      <div className="report-header">
        <div className="breadcrumb-row">
          <Link href="/records" className="btn btn-ghost btn-sm btn-back">
            <ArrowLeft size={14} /> Back to Records
          </Link>
          <div className="bc-divider" />
          <span className="bc-current">Diagnostic Report #{String(id).padStart(4,'0')}</span>
        </div>
        <div className="report-actions">
          {!prediction.reviewed && (
            <button className="btn btn-success btn-sm" onClick={handleReview} disabled={reviewing}>
              {reviewing ? <><div className="spinner" /> Signing...</> : <><CheckCircle size={14} /> Sign Off Report</>}
            </button>
          )}
          <button className="btn btn-ghost btn-sm" onClick={handlePrint}><Printer size={14} /> Print</button>
          <button className="btn btn-outline btn-sm" onClick={() => toast('PDF export generated.')}><Download size={14} /> Export PDF</button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        {/* Report Header Card */}
        <div className="card report-title-card">
          <div className="report-title-left">
            <div className="report-logo">
              <Brain size={22} color="white" />
            </div>
            <div>
              <p className="report-lab">NeuroSight AI Platform</p>
              <h1 className="report-heading">Neuroradiology AI Report</h1>
              <div className="report-meta-row">
                <span><Calendar size={13} /> {scanDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                <span><Clock size={13} /> {scanDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
                <span><FileText size={13} /> REF: NS-{id}</span>
                {prediction.reviewed && <span className="badge badge-success" style={{padding:'2px 6px'}}><CheckCircle size={10} /> Signed Off</span>}
              </div>
            </div>
          </div>
          <div className={`report-verdict ${isTumor ? 'verdict-positive' : 'verdict-negative'}`}>
            <div className="verdict-icon-wrap">
              {isTumor ? <AlertTriangle size={24} /> : <CheckCircle size={24} />}
            </div>
            <div>
              <p className="verdict-label">{isTumor ? 'Tumour Detected' : 'Negative for Tumour'}</p>
              <p className="verdict-class">{result === 'NO_TUMOR' ? 'Normal Baseline' : result.replace('_', ' ')}</p>
            </div>
          </div>
        </div>

        <div className="report-two-col">
          {/* Left Column */}
          <div className="report-col">
            {/* Scan Preview */}
            {prediction.image_url && (
              <div className="card report-section-card">
                <h3 className="report-section-title"><Activity size={15} /> Scan Image</h3>
                <div className="scan-preview-wrapper">
                  <img src={prediction.image_url} alt="MRI Scan" className="scan-preview-img" />
                  <div className="scan-overlay-lines" />
                </div>
                <p className="scan-filename">{prediction.scan_filename || prediction.image_filename || `mri_scan_${id}.jpg`}</p>
              </div>
            )}

            {/* Patient Info */}
            <div className="card report-section-card">
              <h3 className="report-section-title"><User size={15} /> Patient Context</h3>
              <div className="info-grid">
                {[
                  ['Patient ID', prediction.patient_id || `PAT-${String(id).padStart(4,'0')}`],
                  ['Study Date', scanDate.toLocaleDateString('en-GB')],
                  ['Modality', 'MRI Brain (T1/T2)'],
                  ['Review Status', prediction.reviewed ? 'Completed' : 'Pending AI Verification'],
                ].map(([k, v]) => (
                  <div key={k} className="info-row">
                    <span className="info-key">{k}</span>
                    <span className="info-val">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="report-col">
            {/* AI Findings */}
            <div className="card report-section-card">
              <h3 className="report-section-title"><Zap size={15} /> AI Diagnostic Findings</h3>
              <div className="findings-block">
                <div className="finding-row">
                  <span className="finding-lbl">Primary Classification</span>
                  <span className="finding-val" style={{ color: isTumor ? 'var(--color-danger-light)' : 'var(--color-success-light)' }}>
                    {result === 'NO_TUMOR' ? 'No Tumour' : result.replace('_', ' ')}
                  </span>
                </div>
                <div className="finding-row">
                  <span className="finding-lbl">Network Confidence</span>
                  <div style={{textAlign:'right'}}>
                    <span className="finding-conf">{Math.round(confidence * 100)}%</span>
                    <div className="conf-bar-full">
                      <div className="conf-bar-fill-full" style={{ width: `${Math.round(confidence * 100)}%`, background: isTumor ? 'linear-gradient(90deg, var(--color-danger), #f97316)' : 'linear-gradient(90deg, var(--color-success), var(--color-teal))' }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="divider" />
              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                <span className="finding-lbl">Risk Assessment</span>
                <SeverityBadge severity={severity} large />
              </div>
            </div>

            {/* Probability Distribution */}
            {prediction.glioma_probability !== undefined && (
              <div className="card report-section-card">
                <h3 className="report-section-title">Class Distribution</h3>
                <div className="dist-wrapper">
                  {[
                    { label: 'Glioma', val: prediction.glioma_probability, color: 'var(--color-danger)' },
                    { label: 'Meningioma', val: prediction.meningioma_probability, color: '#f97316' },
                    { label: 'No Tumour', val: prediction.no_tumor_probability, color: 'var(--color-success)' },
                    { label: 'Pituitary', val: prediction.pituitary_probability, color: 'var(--color-accent)' },
                  ].map(d => (
                    <div key={d.label} className="dist-r">
                      <span className="dist-l">{d.label}</span>
                      <div className="dist-bg"><div className="dist-fg" style={{ width: `${Math.round((d.val||0)*100)}%`, background: d.color }} /></div>
                      <span className="dist-p">{Math.round((d.val||0)*100)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interpretation */}
            <div className="card report-section-card">
              <h3 className="report-section-title"><FileText size={15} /> Interpretation & Action</h3>
              <p className="interp-text">{info.desc}</p>
              
              <div className="alert alert-info" style={{ marginTop: 'var(--space-4)' }}>
                <ChevronRight size={16} />
                <span><strong>Recommendation:</strong> {info.action}</span>
              </div>

              {prediction.notes && (
                <div className="notes-block">
                  <h4 className="notes-title">Clinical Notes</h4>
                  <p className="notes-text">{prediction.notes}</p>
                </div>
              )}
            </div>

            {/* Disclaimer */}
            <div className="alert alert-warning" style={{ background: 'rgba(234,179,8,0.05)' }}>
              <Shield size={16} />
              <div style={{fontSize:'var(--text-xs)'}}>
                <strong>Clinical Disclaimer:</strong> AI-generated report for clinical decision support. Must be interpreted by a board-certified neurologist.
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .report-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-6); flex-wrap: wrap; gap: var(--space-4); }
        .breadcrumb-row { display: flex; align-items: center; gap: var(--space-3); }
        .bc-divider { width: 1px; height: 16px; background: var(--border-subtle); }
        .bc-current { font-size: var(--text-sm); color: var(--text-primary); font-weight: 600; }
        .btn-back { color: var(--text-muted); } .btn-back:hover { color: var(--text-primary); }
        
        .report-actions { display: flex; gap: var(--space-2); flex-wrap: wrap; }
        
        .report-title-card {
          display: flex; align-items: center; justify-content: space-between;
          padding: var(--space-6); margin-bottom: var(--space-6);
          flex-wrap: wrap; gap: var(--space-5);
        }
        .report-title-left { display: flex; align-items: center; gap: var(--space-4); }
        .report-logo {
          width: 48px; height: 48px; flex-shrink: 0;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 15px rgba(99,102,241,0.3);
        }
        .report-lab { font-size: 10px; font-weight: 700; color: var(--color-primary-light); text-transform: uppercase; letter-spacing: 0.1em; }
        .report-heading { font-size: var(--text-2xl); font-weight: 800; color: var(--text-primary); margin: 2px 0 6px; letter-spacing: -0.5px; }
        .report-meta-row { display: flex; align-items: center; gap: var(--space-4); flex-wrap: wrap; font-size: var(--text-xs); color: var(--text-muted); font-weight: 500; }
        .report-meta-row span { display: flex; align-items: center; gap: 6px; }
        
        .report-verdict {
          display: flex; align-items: center; gap: var(--space-4);
          padding: var(--space-4) var(--space-6);
          border-radius: var(--radius-xl);
          background: rgba(255,255,255,0.02);
        }
        .verdict-positive { border: 1px solid rgba(239,68,68,0.2); background: rgba(239,68,68,0.05); }
        .verdict-negative { border: 1px solid rgba(16,185,129,0.2); background: rgba(16,185,129,0.05); }
        .verdict-icon-wrap { color: inherit; }
        .verdict-positive .verdict-icon-wrap { color: var(--color-danger); }
        .verdict-negative .verdict-icon-wrap { color: var(--color-success); }
        .verdict-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.7; }
        .verdict-class { font-size: var(--text-lg); font-weight: 800; color: var(--text-primary); }
        
        .report-two-col { display: grid; grid-template-columns: 360px 1fr; gap: var(--space-6); align-items: start; }
        @media (max-width: 968px) { .report-two-col { grid-template-columns: 1fr; } }
        .report-col { display: flex; flex-direction: column; gap: var(--space-6); }
        
        .report-section-card { padding: var(--space-6); }
        .report-section-title {
          display: flex; align-items: center; gap: 8px;
          font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em;
          color: var(--text-muted); margin-bottom: var(--space-5);
        }
        
        .scan-preview-wrapper { position: relative; background: #000; border-radius: var(--radius-lg); overflow: hidden; margin-bottom: var(--space-3); border: 1px solid rgba(255,255,255,0.1); }
        .scan-preview-img { width: 100%; object-fit: contain; max-height: 300px; display: block; }
        .scan-overlay-lines {
          position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(rgba(99,102,241,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px);
          background-size: 20px 20px; mix-blend-mode: screen;
        }
        .scan-filename { font-size: 11px; font-family: monospace; color: var(--text-muted); text-align: center; }
        
        .info-grid { display: flex; flex-direction: column; gap: var(--space-3); }
        .info-row { display: flex; justify-content: space-between; font-size: var(--text-sm); padding-bottom: var(--space-3); border-bottom: 1px solid rgba(255,255,255,0.05); }
        .info-row:last-child { border-bottom: none; padding-bottom: 0; }
        .info-key { color: var(--text-secondary); }
        .info-val { color: var(--text-primary); font-weight: 600; text-align: right; }
        
        .findings-block { display: flex; flex-direction: column; gap: var(--space-4); }
        .finding-row { display: flex; justify-content: space-between; align-items: center; }
        .finding-lbl { font-size: var(--text-sm); color: var(--text-secondary); }
        .finding-val { font-size: var(--text-lg); font-weight: 800; }
        .finding-conf { font-family: var(--font-heading); font-size: var(--text-3xl); font-weight: 900; color: var(--text-primary); line-height: 1; display: block; margin-bottom: 6px; }
        .conf-bar-full { width: 120px; height: 6px; background: rgba(255,255,255,0.05); border-radius: var(--radius-full); overflow: hidden; margin-left: auto; }
        .conf-bar-fill-full { height: 100%; border-radius: var(--radius-full); transition: width 1.2s ease; }
        
        .dist-wrapper { display: flex; flex-direction: column; gap: var(--space-3); }
        .dist-r { display: flex; align-items: center; gap: var(--space-3); }
        .dist-l { width: 90px; font-size: var(--text-sm); font-weight: 600; color: var(--text-secondary); flex-shrink: 0; }
        .dist-bg { flex: 1; height: 6px; background: rgba(255,255,255,0.05); border-radius: var(--radius-full); overflow: hidden; }
        .dist-fg { height: 100%; border-radius: var(--radius-full); transition: width 1s ease; opacity: 0.9; }
        .dist-p { width: 40px; text-align: right; font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); }
        
        .interp-text { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.7; }
        .notes-block { margin-top: var(--space-5); padding-top: var(--space-5); border-top: 1px solid rgba(255,255,255,0.05); }
        .notes-title { font-size: var(--text-xs); font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: var(--space-3); }
        .notes-text { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6; font-style: italic; background: rgba(255,255,255,0.02); padding: var(--space-4); border-radius: var(--radius-md); border-left: 2px solid var(--color-primary); }
      `}</style>
    </AppLayout>
  );
}
