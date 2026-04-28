import React from 'react';
import Head from 'next/head';
import AppLayout from '../components/AppLayout';
import { Brain, Target, Shield, Cpu, Users, BarChart2, Award, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const aiSteps = [
  { n: '01', title: 'Image Preprocessing', desc: 'MRI scans are resized to 128×128 pixels, normalised to [0,1] range, and converted to a 3-channel float tensor.' },
  { n: '02', title: 'Feature Extraction (CNN)', desc: 'Three convolutional blocks extract hierarchical features — edges, textures, and high-level patterns — from the scan.' },
  { n: '03', title: 'Classification Head', desc: 'A fully-connected dense layer with dropout maps features to four output probabilities using softmax activation.' },
  { n: '04', title: 'Confidence & Reporting', desc: 'The highest probability class is the diagnosis. Severity is calculated from class and confidence. A structured report is generated.' },
];

export default function AboutPage() {
  return (
    <AppLayout>
      <Head><title>About the AI Engine | NeuroSight AI</title></Head>

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="about-hero-content">
          <motion.div initial="hidden" animate="show" variants={stagger} className="about-hero-text">
            <motion.p variants={fadeUp} className="section-eyebrow">NeuroSight AI Engine</motion.p>
            <motion.h1 variants={fadeUp} className="about-hero-title">
              Bringing AI Precision<br />to Neurology
            </motion.h1>
            <motion.p variants={fadeUp} className="about-hero-desc">
              NeuroSight AI is an advanced diagnostic assistance platform that uses deep learning to
              detect and classify brain tumours from MRI scans. Our mission is to put powerful AI tools
              in the hands of every clinician, radiologist, and researcher worldwide.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mv-section">
        <div className="mv-grid">
          <div className="card mv-card">
            <div className="mv-icon"><Target size={22} /></div>
            <h3 className="mv-title">Our Mission</h3>
            <p className="mv-desc">To accelerate neurological diagnostics by providing clinicians with a robust, instant, and highly accurate AI second opinion, ultimately improving patient outcomes and reducing time-to-treatment.</p>
          </div>
          <div className="card mv-card">
            <div className="mv-icon"><Shield size={22} /></div>
            <h3 className="mv-title">Clinical Integrity</h3>
            <p className="mv-desc">We build tools that enhance—not replace—human expertise. Every prediction is accompanied by confidence metrics and probability distributions to ensure complete clinical transparency.</p>
          </div>
        </div>
      </section>

      {/* Technology Architecture */}
      <section className="tech-section">
        <div className="section-header">
          <p className="section-eyebrow">Under the Hood</p>
          <h2 className="section-title">DeepLearning4j Architecture</h2>
          <p className="section-subtitle">Our inference engine runs on a robust Java backend powered by Eclipse DeepLearning4j, ensuring enterprise-grade performance and stability.</p>
        </div>
        
        <div className="tech-layout">
          <div className="card tech-card">
            <div className="tech-icon"><Cpu size={24} /></div>
            <h3 className="tech-title">Convolutional Neural Network (CNN)</h3>
            <p className="tech-desc">
              The core model is a custom CNN architecture trained on a highly curated dataset of over 7,000 multi-planar MRI scans. 
              The network is optimized to distinguish subtle textural differences between Gliomas, Meningiomas, and Pituitary adenomas.
            </p>
            <ul className="tech-list">
              <li><CheckCircle size={14} className="tl-icon" /> <strong>Architecture:</strong> 3x Conv2D Blocks + Dense layers</li>
              <li><CheckCircle size={14} className="tl-icon" /> <strong>Activation:</strong> ReLU (hidden) / Softmax (output)</li>
              <li><CheckCircle size={14} className="tl-icon" /> <strong>Optimizer:</strong> Adam (Learning rate scheduling)</li>
              <li><CheckCircle size={14} className="tl-icon" /> <strong>Regularization:</strong> L2 Weight Decay & Dropout (0.5)</li>
            </ul>
          </div>

          <div className="ai-pipeline">
            <h3 className="pipeline-title">Inference Pipeline</h3>
            <div className="pipeline-steps">
              {aiSteps.map((s,i) => (
                <div key={s.n} className="pipeline-step">
                  <div className="ps-num">{s.n}</div>
                  <div>
                    <h4 className="ps-title">{s.title}</h4>
                    <p className="ps-desc">{s.desc}</p>
                  </div>
                  {i !== aiSteps.length-1 && <div className="ps-connector" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          {[
            { v: '98.5%', l: 'Validation Accuracy', i: Award },
            { v: '0.4s', l: 'Inference Latency', i: BarChart2 },
            { v: '7k+', l: 'Training Scans', i: Users },
            { v: '4', l: 'Classification Types', i: Brain },
          ].map(s => {
            const Icon = s.i;
            return (
              <div key={s.l} className="stat-card">
                <Icon size={24} className="stat-icon" />
                <span className="stat-val">{s.v}</span>
                <span className="stat-lbl">{s.l}</span>
              </div>
            );
          })}
        </div>
      </section>

      <style jsx>{`
        .about-hero { position: relative; margin-bottom: var(--space-8); padding: var(--space-10) var(--space-8); border-radius: var(--radius-2xl); overflow: hidden; border: 1px solid var(--border-subtle); }
        .about-hero-bg { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(13,10,30,0) 100%); z-index: 0; }
        .about-hero-content { position: relative; z-index: 1; max-width: 800px; }
        .section-eyebrow { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; color: var(--color-primary-light); margin-bottom: var(--space-3); }
        .about-hero-title { font-family: var(--font-heading); font-size: var(--text-4xl); font-weight: 900; color: var(--text-primary); margin-bottom: var(--space-4); letter-spacing: -1px; line-height: 1.1; }
        .about-hero-desc { font-size: var(--text-lg); color: var(--text-secondary); line-height: 1.6; }
        
        .mv-section { margin-bottom: var(--space-16); }
        .mv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6); }
        @media (max-width: 768px) { .mv-grid { grid-template-columns: 1fr; } }
        .mv-card { padding: var(--space-8); display: flex; flex-direction: column; align-items: flex-start; }
        .mv-icon { width: 44px; height: 44px; background: rgba(99,102,241,0.1); color: var(--color-primary-light); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; margin-bottom: var(--space-5); }
        .mv-title { font-size: var(--text-xl); font-weight: 800; color: var(--text-primary); margin-bottom: var(--space-3); }
        .mv-desc { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.7; }
        
        .tech-section { margin-bottom: var(--space-16); }
        .section-header { margin-bottom: var(--space-8); }
        .section-title { font-size: var(--text-2xl); font-weight: 800; color: var(--text-primary); margin-bottom: var(--space-3); }
        .section-subtitle { font-size: var(--text-sm); color: var(--text-secondary); max-width: 700px; line-height: 1.6; }
        
        .tech-layout { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6); align-items: start; }
        @media (max-width: 968px) { .tech-layout { grid-template-columns: 1fr; } }
        .tech-card { padding: var(--space-8); border: 1px solid rgba(99,102,241,0.2); background: linear-gradient(180deg, rgba(99,102,241,0.03), transparent); }
        .tech-icon { margin-bottom: var(--space-4); color: var(--color-primary-light); }
        .tech-title { font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-3); }
        .tech-desc { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.7; margin-bottom: var(--space-5); }
        .tech-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: var(--space-3); }
        .tech-list li { display: flex; align-items: flex-start; gap: var(--space-3); font-size: var(--text-sm); color: var(--text-primary); }
        .tl-icon { color: var(--color-primary); flex-shrink: 0; margin-top: 3px; }
        
        .ai-pipeline { padding: var(--space-6); background: var(--bg-glass); border: 1px solid var(--border-subtle); border-radius: var(--radius-2xl); }
        .pipeline-title { font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-6); padding-bottom: var(--space-4); border-bottom: 1px solid rgba(255,255,255,0.05); }
        .pipeline-steps { display: flex; flex-direction: column; gap: var(--space-5); }
        .pipeline-step { position: relative; display: flex; gap: var(--space-4); }
        .ps-num { width: 32px; height: 32px; flex-shrink: 0; background: var(--bg-surface-2); border: 1px solid var(--border-subtle); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; color: var(--text-muted); z-index: 2; }
        .ps-title { font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); margin-bottom: 2px; margin-top: 6px; }
        .ps-desc { font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.6; }
        .ps-connector { position: absolute; left: 15px; top: 32px; bottom: -20px; width: 2px; background: rgba(255,255,255,0.05); z-index: 1; }
        
        .stats-section { padding: var(--space-10); background: linear-gradient(135deg, rgba(99,102,241,0.05), rgba(168,85,247,0.05)); border: 1px solid var(--border-subtle); border-radius: var(--radius-2xl); }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-6); text-align: center; }
        @media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-8); } }
        @media (max-width: 480px) { .stats-grid { grid-template-columns: 1fr; } }
        .stat-card { display: flex; flex-direction: column; align-items: center; gap: var(--space-2); }
        .stat-icon { color: var(--color-primary-light); margin-bottom: var(--space-2); opacity: 0.8; }
        .stat-val { font-family: var(--font-heading); font-size: var(--text-3xl); font-weight: 900; color: var(--text-primary); letter-spacing: -1px; }
        .stat-lbl { font-size: var(--text-xs); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
      `}</style>
    </AppLayout>
  );
}
