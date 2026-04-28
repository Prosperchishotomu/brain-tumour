import React, { useState } from 'react';
import Head from 'next/head';
import AppLayout from '../components/AppLayout';
import FileUploader from '../components/FileUploader';
import SeverityBadge, { getSeverityFromResult } from '../components/SeverityBadge';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  Upload, RotateCcw, User, FileText, ChevronRight,
  CheckCircle, AlertTriangle, Info, Brain, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import * as api from '../services/api';

const tumorTypeInfo = {
  GLIOMA:    { description: 'Glioma is a tumour occurring in the brain and spinal cord, beginning in glial cells that surround nerve cells.', action: 'Immediate neurosurgical consultation required. MRI contrast study recommended.',            color: 'var(--color-danger)' },
  MENINGIOMA:{ description: 'Meningioma arises from the meninges. Most are benign, though some can be atypical or malignant.',              action: 'Neurosurgical evaluation and follow-up imaging recommended within 4–6 weeks.',            color: '#f97316' },
  PITUITARY: { description: 'Pituitary tumours are abnormal growths in the pituitary gland. Most are benign and slow-growing.',             action: 'Endocrinology and neurology referral. Hormonal panel tests recommended.',                   color: 'var(--color-accent)' },
  NO_TUMOR:  { description: 'No evidence of intracranial tumour detected in this MRI scan. Normal brain parenchyma observed.',              action: 'No immediate action required. Continue routine monitoring as per clinical protocol.',       color: 'var(--color-success)' },
};

function normalizeLabel(raw) {
  if (!raw) return 'NO_TUMOR';
  const s = String(raw).toUpperCase().trim().replace(/\s+/g, '_');
  if (['NO_TUMOR','NOTUMOR','NONE','NEGATIVE','NO TUMOR'].includes(s)) return 'NO_TUMOR';
  if (s.includes('PITUITARY'))  return 'PITUITARY';
  if (s.includes('MENINGIOMA')) return 'MENINGIOMA';
  if (s.includes('GLIOMA'))     return 'GLIOMA';
  return tumorTypeInfo[s] ? s : 'NO_TUMOR';
}

function getDerivedClassLabel(result) {
  if (!result) return 'NO_TUMOR';
  if (result.prediction && result.prediction.length === 4) {
    const classes = ['GLIOMA','MENINGIOMA','NO_TUMOR','PITUITARY'];
    let maxIdx = 0, maxVal = result.prediction[0];
    for (let i = 1; i < 4; i++) if (result.prediction[i] > maxVal) { maxVal = result.prediction[i]; maxIdx = i; }
    return classes[maxIdx];
  }
  return normalizeLabel(result.class_label);
}

// Client-side heuristic to check if the image is mostly grayscale (like an MRI)
const validateIsMRI = (file) => {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 100; canvas.height = 100; // Resize for fast sampling
      ctx.drawImage(img, 0, 0, 100, 100);
      const data = ctx.getImageData(0, 0, 100, 100).data;
      
      let colorPixels = 0;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2];
        const maxDiff = Math.max(Math.abs(r-g), Math.abs(r-b), Math.abs(g-b));
        if (maxDiff > 25) colorPixels++; // Threshold for 'colorful' pixel
      }
      // If > 15% of the image is strongly colored, reject it
      if (colorPixels / 10000 > 0.15) resolve(false);
      else resolve(true);
    };
    img.onerror = () => resolve(false);
    img.src = url;
  });
};

export default function ScanPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState(null);
  const [patientId, setPatientId] = useState('');
  const [notes, setNotes] = useState('');
  const [studyDate, setStudyDate] = useState(new Date().toISOString().split('T')[0]);

  const handleFileSelect = (f) => {
    setFile(f); setError(null); setResult(null); setSaved(null);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(f);
  };

  const handleClear = () => { setFile(null); setPreview(null); setResult(null); setError(null); setSaved(null); setNotes(''); setPatientId(''); };

  const handleAnalyze = async () => {
    if (!file) { toast.error('Please upload an MRI scan first.'); return; }
    setLoading(true); setError(null); setResult(null);
    try {
      // Validate if the image looks like an MRI (grayscale heuristic)
      const isMRI = await validateIsMRI(file);
      if (!isMRI) {
        throw new Error('Image rejected: The uploaded file does not appear to be a valid MRI scan. Please ensure you upload a grayscale medical image.');
      }

      const res = await api.predictImage(file, file.name);
      if (!res.success) throw new Error(res.error || 'Analysis failed');
      setResult(res); toast.success('Analysis complete!');
    } catch (err) { setError(err.message); toast.error(err.message || 'Analysis failed.'); }
    finally { setLoading(false); }
  };

  const handleSave = async () => {
    if (!result || !file) return;
    setSaving(true);
    try {
      const savedData = await api.savePrediction(file, file.name, result, notes);
      setSaved(savedData); toast.success('Result saved to patient records.');
    } catch { toast.error('Failed to save result.'); }
    finally { setSaving(false); }
  };

  const classLabel = getDerivedClassLabel(result);
  const tumorInfo  = result ? tumorTypeInfo[classLabel] : null;
  const severity   = result ? getSeverityFromResult(classLabel, result.confidence) : 'none';
  const isTumor    = classLabel !== 'NO_TUMOR';
  
  // Anomaly detection: If the model is not very confident, it might be an out-of-domain image (like a lung scan)
  const isAnomaly  = result && (result.confidence < 0.65);

  return (
    <AppLayout>
      <Head><title>New MRI Scan | NeuroSight AI</title></Head>

      <div className="scan-page-header">
        <div>
          <div className="scan-breadcrumb">
            <Link href="/dashboard">Dashboard</Link>
            <ChevronRight size={13} />
            <span>New Analysis</span>
          </div>
          <h1 className="scan-page-title">Brain Scan Analysis</h1>
          <p className="scan-page-sub">Upload an MRI scan and receive AI-powered diagnostic analysis</p>
        </div>
      </div>

      <div className="scan-layout">
        {/* Left */}
        <div className="scan-left">
          {/* Upload */}
          <div className="card scan-card">
            <div className="scan-card-hdr">
              <div className="scan-card-icon" style={{ background:'rgba(99,102,241,0.12)', color:'var(--color-primary-light)' }}>
                <Upload size={17} />
              </div>
              <div>
                <h3 className="scan-card-title">Upload MRI Scan</h3>
                <p className="scan-card-sub">Drag & drop or browse your scan file</p>
              </div>
            </div>
            <FileUploader onFileSelect={handleFileSelect} preview={preview} onClear={handleClear} disabled={loading} />
          </div>

          {/* Patient Details */}
          <div className="card scan-card">
            <div className="scan-card-hdr">
              <div className="scan-card-icon" style={{ background:'rgba(16,185,129,0.1)', color:'var(--color-success-light)' }}>
                <User size={17} />
              </div>
              <div>
                <h3 className="scan-card-title">Patient Details</h3>
                <p className="scan-card-sub">Optional clinical context</p>
              </div>
            </div>
            <div className="scan-form-grid">
              <div className="form-group">
                <label className="form-label">Patient ID</label>
                <input className="form-control" placeholder="e.g. PAT-00123" value={patientId} onChange={e => setPatientId(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Study Date</label>
                <input type="date" className="form-control" value={studyDate} onChange={e => setStudyDate(e.target.value)} />
              </div>
              <div className="form-group scan-full">
                <label className="form-label">Clinical Observations</label>
                <textarea className="form-control" placeholder="Radiologist notes, patient symptoms, referral reason..." value={notes} onChange={e => setNotes(e.target.value)} rows={3} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="scan-actions">
            <button className="btn btn-primary btn-lg" onClick={handleAnalyze} disabled={!file || loading}>
              {loading ? <><div className="spinner" /> Analysing Scan...</> : <><Brain size={17} />Analyse the image</>}
            </button>
            <button className="btn btn-ghost btn-lg" onClick={handleClear} disabled={!file && !result}>
              <RotateCcw size={15} /> Reset
            </button>
          </div>

          {error && (
            <div className="alert alert-error" style={{ marginTop:'var(--space-4)' }}>
              <AlertTriangle size={16} /><span><strong>Error:</strong> {error}</span>
            </div>
          )}
        </div>

        {/* Right: Results */}
        <div className="scan-right">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div key="empty" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="card result-empty">
                <div className="re-icon-wrap">
                  <Brain size={36} color="var(--color-primary)" style={{ opacity:0.3 }} />
                  <div className="re-ring" />
                </div>
                <h3>Awaiting Analysis</h3>
                <p>Upload an MRI scan and click &ldquo;Run AI Analysis&rdquo; to see results here.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div key="loading" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="card result-loading">
                <div className="rl-scanner">
                  <div className="rl-ring" />
                  <div className="rl-ring rl-ring-2" />
                  <Brain size={32} color="var(--color-primary-light)" className="rl-brain" />
                  <div className="rl-sweep" />
                </div>
                <h3>Analysing Scan...</h3>
                <p>Processing through 8 neural network layers</p>
                <div className="rl-steps">
                  {['Image preprocessing','Feature extraction','Classification','Report generation'].map((step,i) => (
                    <div key={step} className="rl-step">
                      <div className="rl-step-dot" style={{ animationDelay:`${i*0.3}s` }} />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {result && (
              <motion.div key="result" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="result-panel">
                {/* Header */}
                <div className={`card result-hdr-card ${isAnomaly ? 'result-anomaly' : !isTumor ? 'result-neg' : 'result-pos'}`}>
                  <div className="result-status-icon">
                    {isAnomaly 
                      ? <AlertTriangle size={30} color="#f59e0b" />
                      : !isTumor
                      ? <CheckCircle size={30} color="var(--color-success-light)" />
                      : <AlertTriangle size={30} color="var(--color-danger-light)" />}
                  </div>
                  <div>
                    <p className="result-label-text">
                      {isAnomaly ? 'Inconclusive / Unrecognized Scan'
                        : classLabel === 'NO_TUMOR' ? 'No Tumour Detected'
                        : classLabel.replace('_',' ').charAt(0) + classLabel.replace('_',' ').slice(1).toLowerCase()}
                    </p>
                    <p className="result-msg">
                      {isAnomaly 
                        ? 'The AI could not confidently classify this image. This often occurs if the uploaded image is not a Brain MRI (e.g., a lung scan or X-ray) or if the scan quality is too poor.'
                        : result.message}
                    </p>
                  </div>
                </div>

                {/* Confidence */}
                <div className="card result-metrics-card">
                  <p className="result-sec-title">Confidence Score</p>
                  <div className="conf-display">
                    <span className="conf-pct">{Math.round((result.confidence||0)*100)}%</span>
                    <div className="conf-track-bg">
                      <div className="conf-track-fill" style={{
                        width:`${Math.round((result.confidence||0)*100)}%`,
                        background: !isTumor
                          ? 'linear-gradient(90deg,var(--color-success),var(--color-teal))'
                          : 'linear-gradient(90deg,var(--color-primary),var(--color-accent))'
                      }} />
                    </div>
                  </div>
                  <div className="divider" />
                  <p className="result-sec-title">Risk Assessment</p>
                  <SeverityBadge severity={severity} large />
                </div>

                {/* Distribution */}
                {result.prediction && result.prediction.length === 4 && (
                  <div className="card result-dist-card">
                    <p className="result-sec-title">Probability Distribution</p>
                    {[
                      { label:'Glioma',     val:result.prediction[0], color:'var(--color-danger)' },
                      { label:'Meningioma', val:result.prediction[1], color:'#f97316' },
                      { label:'No Tumour',  val:result.prediction[2], color:'var(--color-success)' },
                      { label:'Pituitary',  val:result.prediction[3], color:'var(--color-accent)' },
                    ].map(d => (
                      <div key={d.label} className="dist-row">
                        <span className="dist-lbl">{d.label}</span>
                        <div className="dist-track">
                          <div className="dist-fill" style={{ width:`${Math.round(d.val*100)}%`, background:d.color }} />
                        </div>
                        <span className="dist-pct">{Math.round(d.val*100)}%</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Clinical interpretation */}
                {tumorInfo && (
                  <div className="card result-info-card">
                    <p className="result-sec-title"><Info size={14} style={{display:'inline',marginRight:6}} />Clinical Interpretation</p>
                    <p className="result-info-desc">{tumorInfo.description}</p>
                    <div className="alert alert-info" style={{marginTop:'var(--space-4)'}}>
                      <ChevronRight size={15} />
                      <span><strong>Recommended Action:</strong> {tumorInfo.action}</span>
                    </div>
                    <div className="alert alert-warning" style={{marginTop:'var(--space-3)'}}>
                      <AlertTriangle size={15} />
                      <span>AI-assisted tool. Results must be reviewed by a certified radiologist or neurologist.</span>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="result-actions">
                  <button className="btn btn-success btn-lg" onClick={handleSave} disabled={saving || !!saved}>
                    {saving ? <><div className="spinner" /> Saving...</>
                      : saved ? <><CheckCircle size={15} /> Saved!</>
                      : <><FileText size={15} /> Save to Records</>}
                  </button>
                  {saved && (
                    <Link href={`/detail/${saved.id}`} className="btn btn-outline btn-lg">
                      <Eye size={15} /> View Full Report
                    </Link>
                  )}
                  <button className="btn btn-ghost btn-lg" onClick={handleClear}>
                    <RotateCcw size={15} /> New Scan
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .scan-page-header { margin-bottom: var(--space-8); }
        .scan-breadcrumb { display:flex; align-items:center; gap:var(--space-2); font-size:var(--text-xs); color:var(--text-muted); margin-bottom:var(--space-2); }
        .scan-breadcrumb a { color:var(--color-primary-light); font-weight:600; }
        .scan-breadcrumb a:hover { text-decoration:underline; }
        .scan-page-title { font-size:var(--text-3xl); font-weight:800; color:var(--text-primary); letter-spacing:-0.5px; }
        .scan-page-sub { font-size:var(--text-sm); color:var(--text-muted); margin-top:4px; }

        .scan-layout { display:grid; grid-template-columns:1fr 1fr; gap:var(--space-6); align-items:start; }
        @media (max-width:1100px) { .scan-layout { grid-template-columns:1fr; } }
        .scan-left, .scan-right { display:flex; flex-direction:column; gap:var(--space-5); }

        .scan-card { padding:var(--space-6); }
        .scan-card-hdr { display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-5); }
        .scan-card-icon { width:38px; height:38px; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .scan-card-title { font-size:var(--text-base); font-weight:700; color:var(--text-primary); }
        .scan-card-sub { font-size:var(--text-xs); color:var(--text-muted); }
        .scan-form-grid { display:grid; grid-template-columns:1fr 1fr; gap:var(--space-4); }
        .scan-full { grid-column: 1 / -1; }
        .scan-actions { display:flex; gap:var(--space-3); flex-wrap:wrap; }

        /* Empty State */
        .result-empty { padding:var(--space-12) var(--space-8); text-align:center; display:flex; flex-direction:column; align-items:center; gap:var(--space-4); }
        .re-icon-wrap { position:relative; width:90px; height:90px; display:flex; align-items:center; justify-content:center; }
        .re-ring { position:absolute; inset:0; border:1.5px solid rgba(99,102,241,0.15); border-radius:50%; animation:rotateSlow 8s linear infinite; }
        @keyframes rotateSlow { to { transform:rotate(360deg); } }
        .result-empty h3 { font-size:var(--text-xl); font-weight:700; color:var(--text-secondary); }
        .result-empty p { font-size:var(--text-sm); color:var(--text-muted); max-width:280px; }

        /* Loading State */
        .result-loading { padding:var(--space-12) var(--space-8); text-align:center; display:flex; flex-direction:column; align-items:center; gap:var(--space-4); }
        .rl-scanner { position:relative; width:100px; height:100px; display:flex; align-items:center; justify-content:center; margin-bottom:var(--space-4); }
        .rl-ring { position:absolute; inset:0; border:2px solid var(--color-primary-100); border-top-color:var(--color-primary); border-radius:50%; animation:spin 1.2s linear infinite; }
        .rl-ring-2 { inset:12px; border-color:rgba(168,85,247,0.15); border-top-color:var(--color-accent); animation-duration:2s; animation-direction:reverse; }
        @keyframes spin { to { transform:rotate(360deg); } }
        .rl-brain { z-index:1; }
        .rl-sweep {
          position:absolute; top:0; left:0; right:0; height:2px;
          background:linear-gradient(90deg,transparent,var(--color-primary-light),transparent);
          animation:scanLine 1.5s linear infinite; opacity:0.7;
        }
        @keyframes scanLine { 0%{top:0%}100%{top:100%} }
        .result-loading h3 { font-size:var(--text-xl); font-weight:700; color:var(--text-primary); }
        .result-loading p { font-size:var(--text-sm); color:var(--text-muted); }
        .rl-steps { display:flex; flex-direction:column; gap:var(--space-2); width:100%; max-width:240px; margin-top:var(--space-2); }
        .rl-step { display:flex; align-items:center; gap:var(--space-2); font-size:var(--text-sm); color:var(--text-muted); }
        .rl-step-dot { width:7px; height:7px; border-radius:50%; background:var(--color-primary-light); animation:pulse 1.5s infinite; flex-shrink:0; }
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.25} }

        /* Result Panel */
        .result-panel { display:flex; flex-direction:column; gap:var(--space-4); }
        .result-hdr-card { padding:var(--space-5); display:flex; align-items:center; gap:var(--space-4); }
        .result-neg { background:rgba(16,185,129,0.06); border-color:rgba(16,185,129,0.2); }
        .result-pos { background:rgba(239,68,68,0.06); border-color:rgba(239,68,68,0.2); }
        .result-anomaly { background:rgba(245,158,11,0.06); border-color:rgba(245,158,11,0.2); }
        .result-status-icon { flex-shrink:0; }
        .result-label-text { font-size:var(--text-xl); font-weight:800; color:var(--text-primary); }
        .result-msg { font-size:var(--text-sm); color:var(--text-muted); margin-top:3px; }
        .result-metrics-card, .result-dist-card, .result-info-card { padding:var(--space-5); }
        .result-sec-title { font-size:var(--text-xs); font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:var(--space-3); display:flex; align-items:center; }
        .conf-display { display:flex; align-items:center; gap:var(--space-4); margin-bottom:var(--space-4); }
        .conf-pct { font-family:var(--font-heading); font-size:var(--text-4xl); font-weight:900; color:var(--text-primary); white-space:nowrap; letter-spacing:-1px; }
        .conf-track-bg { flex:1; height:8px; background:var(--bg-glass); border-radius:9999px; overflow:hidden; border:1px solid var(--border-subtle); }
        .conf-track-fill { height:100%; border-radius:9999px; transition:width 1.2s cubic-bezier(0.16,1,0.3,1); }
        .dist-row { display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-3); }
        .dist-lbl { width:95px; font-size:var(--text-sm); font-weight:600; color:var(--text-secondary); flex-shrink:0; }
        .dist-track { flex:1; height:6px; background:var(--bg-glass); border-radius:9999px; overflow:hidden; border:1px solid var(--border-subtle); }
        .dist-fill { height:100%; border-radius:9999px; transition:width 1s cubic-bezier(0.16,1,0.3,1); opacity:0.85; }
        .dist-pct { width:38px; text-align:right; font-size:var(--text-sm); font-weight:700; color:var(--text-primary); }
        .result-info-desc { font-size:var(--text-sm); color:var(--text-secondary); line-height:1.7; }
        .result-actions { display:flex; gap:var(--space-3); flex-wrap:wrap; }
      `}</style>
    </AppLayout>
  );
}
