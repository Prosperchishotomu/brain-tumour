import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, ImageIcon, X, CheckCircle, Scan } from 'lucide-react';

export default function FileUploader({ onFileSelect, preview, onClear, disabled }) {
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles && acceptedFiles[0]) onFileSelect(acceptedFiles[0]);
    setDragActive(false);
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.bmp'] },
    maxSize: 10 * 1024 * 1024,
    disabled,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
  });

  if (preview) {
    return (
      <div className="fp-wrap">
        <div className="fp-img-container">
          <img src={preview} alt="MRI scan preview" className="fp-img" />
          <div className="fp-scan-line" />
          <div className="fp-overlay">
            <CheckCircle size={28} color="white" />
            <span>Scan Loaded</span>
          </div>
        </div>
        <div className="fp-info-row">
          <div className="fp-ready-badge">
            <Scan size={13} />
            MRI Scan Ready
          </div>
          {!disabled && (
            <button className="btn btn-ghost btn-sm" onClick={onClear}>
              <X size={13} /> Remove
            </button>
          )}
        </div>
        <style jsx>{`
          .fp-wrap { display: flex; flex-direction: column; gap: var(--space-3); }
          .fp-img-container {
            position: relative; border-radius: var(--radius-xl); overflow: hidden;
            background: #000; aspect-ratio: 1; border: 1px solid var(--border-subtle);
          }
          .fp-img { width: 100%; height: 100%; object-fit: contain; opacity: 0.92; }
          .fp-scan-line {
            position: absolute; top: 0; left: 0; right: 0; height: 2px;
            background: linear-gradient(90deg, transparent, var(--color-primary-light), transparent);
            animation: scanLine 2s ease-in-out infinite;
            opacity: 0.7;
          }
          @keyframes scanLine { 0%{top:0%} 100%{top:100%} }
          .fp-overlay {
            position: absolute; bottom: 0; left: 0; right: 0;
            padding: var(--space-3);
            background: linear-gradient(to top, rgba(0,0,0,0.75), transparent);
            display: flex; align-items: center; gap: var(--space-2);
            color: white; font-size: var(--text-sm); font-weight: 600;
          }
          .fp-info-row { display: flex; align-items: center; justify-content: space-between; }
          .fp-ready-badge {
            display: flex; align-items: center; gap: 6px;
            font-size: var(--text-xs); font-weight: 700;
            color: var(--color-success-light);
            background: var(--color-success-50);
            border: 1px solid rgba(16,185,129,0.2);
            padding: 5px 12px; border-radius: var(--radius-full);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div {...getRootProps()} className={`fu${isDragActive || dragActive ? ' fu-drag' : ''}${disabled ? ' fu-disabled' : ''}`}>
      <input {...getInputProps()} />
      <div className="fu-content">
        <div className={`fu-icon-ring${isDragActive || dragActive ? ' fu-icon-active' : ''}`}>
          <Upload size={26} />
        </div>
        <h3 className="fu-title">{isDragActive ? 'Drop scan here' : 'Upload Brain Scan'}</h3>
        <p className="fu-desc">
          Drag & drop your MRI scan, or <span className="fu-browse">browse files</span>
        </p>
        <div className="fu-formats">
          {['JPG', 'PNG', 'JPEG', 'WEBP'].map(f => <span key={f}>{f}</span>)}
          <span className="fu-maxsize">Max 10MB</span>
        </div>
      </div>

      <style jsx>{`
        .fu {
          border: 2px dashed var(--border-default);
          border-radius: var(--radius-xl);
          padding: var(--space-10) var(--space-8);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; text-align: center;
          transition: all var(--transition-base);
          background: var(--bg-glass);
          min-height: 260px;
          position: relative; overflow: hidden;
        }
        .fu::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(circle at center, rgba(99,102,241,0.05) 0%, transparent 70%);
          opacity: 0; transition: opacity var(--transition-base);
        }
        .fu:hover { border-color: var(--color-primary); background: var(--bg-glass-hover); }
        .fu:hover::before { opacity: 1; }
        .fu-drag {
          border-color: var(--color-primary-light);
          background: rgba(99,102,241,0.08);
          box-shadow: 0 0 0 4px rgba(99,102,241,0.1), var(--shadow-glow-primary);
          transform: scale(1.01);
        }
        .fu-drag::before { opacity: 1; }
        .fu-disabled { opacity: 0.4; cursor: not-allowed; pointer-events: none; }
        .fu-content { display: flex; flex-direction: column; align-items: center; gap: var(--space-3); position: relative; z-index: 1; }
        .fu-icon-ring {
          width: 76px; height: 76px; border-radius: 50%;
          background: var(--bg-glass);
          border: 1.5px solid var(--border-default);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: var(--space-2);
          color: var(--text-muted);
          transition: all var(--transition-base);
        }
        .fu:hover .fu-icon-ring, .fu-icon-active {
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent)) !important;
          border-color: transparent !important;
          color: white !important;
          box-shadow: 0 8px 24px rgba(99,102,241,0.4) !important;
        }
        .fu-title { font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); }
        .fu-desc { font-size: var(--text-sm); color: var(--text-muted); }
        .fu-browse { color: var(--color-primary-light); font-weight: 600; }
        .fu-formats { display: flex; gap: var(--space-2); flex-wrap: wrap; justify-content: center; }
        .fu-formats span {
          font-size: var(--text-xs); font-weight: 600;
          color: var(--text-muted);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          padding: 2px 8px; border-radius: var(--radius-full);
        }
        .fu-maxsize { color: var(--text-faint) !important; }
      `}</style>
    </div>
  );
}
