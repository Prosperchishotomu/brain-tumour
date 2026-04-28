import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Brain, Upload, Shield, Zap, BarChart2, Clock, Award, ChevronRight, CheckCircle, Activity, Star, ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: Brain,    title: 'AI-Powered Detection',   desc: 'Deep learning CNN trained on thousands of MRI scans for precise tumour classification across 4 categories.', color: '#6366f1' },
  { icon: Clock,    title: 'Instant Results',         desc: 'Get diagnostic insights in seconds. Sub-second inference through optimised neural network layers.',            color: '#06b6d4' },
  { icon: Shield,   title: 'HIPAA Compliant',         desc: 'End-to-end encrypted data handling. Patient data privacy and clinical security are our highest priority.',    color: '#10b981' },
  { icon: BarChart2,title: 'Detailed Analytics',      desc: 'Comprehensive confidence scores, probability distributions, and longitudinal trend analytics over time.',       color: '#a855f7' },
  { icon: Zap,      title: 'Seamless Integration',    desc: 'REST API-ready platform that integrates with existing hospital management and PACS systems.',                  color: '#f59e0b' },
  { icon: Award,    title: 'Clinical-Grade Accuracy', desc: 'Validated against certified radiologist interpretations with industry-leading performance metrics.',           color: '#14b8a6' },
];

const testimonials = [
  { name: 'Dr. Yeukai Mutemachimwe',    role: 'Chief Neurologist, Gweru Provincial Hospital',          text: 'NeuroSight AI has dramatically reduced our time-to-diagnosis. The confidence scores help us prioritise urgent cases instantly.', rating: 5 },
  { name: 'Dr. Chishotomu',role: 'Senior Radiologist, Parirenyatwa Hospital',        text: 'The interface is clean, intuitive, and works exactly as advertised. An essential part of our neuroradiology workflow.', rating: 5 },
  { name: 'Prof. M . Mugaviri',  role: 'Head of Medical Imaging, Midlands State University',     text: 'As a researcher, I appreciate the transparency of model outputs. The probability distribution is clinically invaluable.', rating: 5 },
];

const fu = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

export default function LandingPage() {
  return (
    <div className="lp">
      <Head>
        <title>NeuroSight AI | Deep Learning Brain Tumor Diagnosis</title>
        <meta name="description" content="Clinical-grade brain tumor detection in seconds using advanced DeepLearning4J CNN architecture." />
      </Head>
      <Navbar />

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-mesh" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        
        <div className="container hero-inner">
          <motion.div initial="hidden" animate="show" variants={stagger} className="hero-left">
            <motion.div variants={fu} className="hero-pill">
              <span className="hero-pill-dot" /><Activity size={12} /> Next-Generation Medical AI
            </motion.div>
            <motion.h1 variants={fu} className="hero-h1">
              Brain Tumour<br />
              Detection<span className="hero-accent"> Reimagined</span><br />
              with AI
            </motion.h1>
            <motion.p variants={fu} className="hero-sub">
              Upload MRI scans and receive precise AI-powered analysis in seconds.
              Built for hospitals, radiologists, and diagnostic centres globally.
            </motion.p>
            <motion.div variants={fu} className="hero-ctas">
              <Link href="/scan" className="btn btn-primary btn-xl" style={{ padding: '1rem 2rem' }}>
                <Upload size={17} /> Analyse a Scan
              </Link>
              <Link href="/dashboard" className="hero-outline-btn">
                <Play size={16} /> View Dashboard
              </Link>
            </motion.div>
            <motion.div variants={fu} className="hero-stats">
              {[['98.5%','Accuracy'],['<3s','Analysis Time'],['10K+','Scans'],['4','Tumour Types']].map(([v,l]) => (
                <div key={l} className="hero-stat">
                  <span className="hero-stat-val">{v}</span>
                  <span className="hero-stat-lbl">{l}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity:0, scale:0.88, y:20 }} animate={{ opacity:1, scale:1, y:0 }} transition={{ duration:0.7, delay:0.2 }} className="hero-right">
            <div className="hero-card">
              <div className="hero-card-bar">
                <div className="hcb-dots">
                  <span className="hcb-dot hcb-red"/><span className="hcb-dot hcb-yellow"/><span className="hcb-dot hcb-green"/>
                </div>
                <span className="hcb-title">Diagnostic Analysis</span>
              </div>
              <div className="hero-card-body">
                <div className="hero-mri-box">
                  <Brain size={52} color="rgba(99,102,241,0.3)" />
                  <div className="hero-scan-bar" />
                  <p>MRI Scan Analysis</p>
                </div>
                <div className="hero-results">
                  <div className="hero-result-row"><span>Status</span><span className="hr-danger">Glioma Detected</span></div>
                  <div className="hero-result-row"><span>Confidence</span><span>94.7%</span></div>
                  <div className="hero-conf-track"><div className="hero-conf-fill" style={{width:'94.7%'}} /></div>
                  <div className="hero-result-row"><span>Risk Level</span><span className="badge badge-danger" style={{ fontSize: '0.65rem' }}>High Risk</span></div>
                  <div className="hero-result-row"><span>Action</span><span className="hr-warn">Urgent Referral</span></div>
                </div>
              </div>
            </div>
            <div className="hero-float hf-1"><CheckCircle size={14} color="var(--color-success-light)" /><span>Model Online</span></div>
            <div className="hero-float hf-2"><Shield size={14} color="var(--color-primary-light)" /><span>HIPAA Compliant</span></div>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <div className="trust-bar">
        <div className="container trust-inner">
          <p className="trust-lbl">Trusted by leading institutions</p>
          <div className="trust-logos">
            {['Midlands State University','Gweru Provincial Hospital','Parirenyatwa Group of Hospitals','Mpilo Central Hospital','MSU Innovation Hub'].map(n => (
              <span key={n} className="trust-item">{n}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="section features-section">
        <div className="container">
          <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={stagger} className="sec-hdr">
            <motion.p variants={fu} className="section-eyebrow">Core Capabilities</motion.p>
            <motion.h2 variants={fu} className="section-title">Everything for AI-assisted diagnosis</motion.h2>
            <motion.p variants={fu} className="section-subtitle">A complete diagnostic platform built for clinical environments with performance, security, and clarity in mind.</motion.p>
          </motion.div>
          <div className="features-grid">
            {features.map((f,i) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.title} initial="hidden" whileInView="show" viewport={{once:true}}
                  variants={{hidden:{opacity:0,y:28},show:{opacity:1,y:0,transition:{delay:i*0.08}}}}
                  className="feat-card card">
                  <div className="feat-icon" style={{background:`${f.color}18`, boxShadow:`0 0 20px ${f.color}22`}}>
                    <Icon size={22} color={f.color} />
                  </div>
                  <h3 className="feat-title">{f.title}</h3>
                  <p className="feat-desc">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section how-section">
        <div className="container">
          <div className="sec-hdr">
            <p className="section-eyebrow">Simple Workflow</p>
            <h2 className="section-title">How it works</h2>
            <p className="section-subtitle">Three steps from scan upload to comprehensive diagnostic report.</p>
          </div>
          <div className="steps-grid">
            {[
              {n:'01',title:'Upload MRI Scan',    desc:"Drag and drop your patient's MRI image. Supports JPG, PNG, and JPEG formats up to 10MB."},
              {n:'02',title:'AI Analysis',         desc:'Our CNN processes the scan through convolutional layers for multi-class tumour classification.'},
              {n:'03',title:'Review Results',      desc:'Receive a full diagnostic report with tumour type, confidence score, risk level, and next steps.'},
            ].map((s,i) => (
              <motion.div key={s.n} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.12}} className="step-card card">
                <div className="step-num">{s.n}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
                <ArrowRight size={18} className="step-arrow" />
              </motion.div>
            ))}
          </div>
          <div className="how-cta">
            <Link href="/scan" className="btn btn-primary btn-lg" style={{ padding: '0.8rem 2rem' }}>Start Analysing Now <ChevronRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="sec-hdr">
            <p className="section-eyebrow">Testimonials</p>
            <h2 className="section-title">Trusted by medical professionals</h2>
          </div>
          <div className="testi-grid">
            {testimonials.map(t => (
              <div key={t.name} className="testi-card card">
                <div className="testi-stars">{Array.from({length:t.rating}).map((_,i) => <Star key={i} size={14} fill="var(--color-warning)" color="var(--color-warning)" />)}</div>
                <p className="testi-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                  <div><p className="testi-name">{t.name}</p><p className="testi-role">{t.role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-glow" />
        <div className="container cta-inner">
          <div className="cta-content-left">
            <h2 className="cta-title">Ready to transform your diagnostic workflow?</h2>
            <p className="cta-sub">Join medical teams worldwide using NeuroSight AI for faster, more confident diagnoses.</p>
          </div>
          <div className="cta-actions">
            <Link href="/register" className="btn btn-primary btn-lg" style={{ padding: '0.8rem 2rem' }}>Get Started Free</Link>
            <Link href="/contact" className="cta-ghost-btn">Contact Sales</Link>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        .lp { background: var(--bg-app); min-height: 100vh; display: flex; flex-direction: column; }

        /* HERO */
        .hero {
          position: relative; 
          min-height: calc(100vh - var(--navbar-height));
          display: flex; align-items: center;
          overflow: hidden; 
          padding: 8rem 0 6rem;
          background: linear-gradient(160deg, #050812 0%, #08091a 40%, #0d0a1e 100%);
        }
        .hero-bg-mesh {
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .hero-orb { position: absolute; border-radius: 50%; pointer-events: none; }
        .hero-orb-1 { width: 600px; height: 600px; top: -200px; right: -100px; background: radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%); }
        .hero-orb-2 { width: 400px; height: 400px; bottom: -100px; left: -100px; background: radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%); }
        
        .hero-inner {
          position: relative; 
          display: grid;
          grid-template-columns: 1.1fr 0.9fr; 
          gap: 4rem; 
          align-items: center;
          z-index: 10;
        }
        @media (max-width:968px) { .hero-inner { grid-template-columns: 1fr; gap: 3rem; } .hero-right { display: none; } }
        
        .hero-left { display: flex; flex-direction: column; align-items: flex-start; }
        .hero-pill {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: var(--text-xs); font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.12em;
          color: var(--color-primary-light);
          background: rgba(99,102,241,0.1);
          border: 1px solid rgba(99,102,241,0.25);
          padding: 6px 16px; border-radius: var(--radius-full);
          margin-bottom: var(--space-5);
        }
        .hero-pill-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--color-primary-light); animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }
        
        .hero-h1 {
          font-family: var(--font-heading);
          font-size: clamp(2.4rem, 4.5vw, 4.2rem);
          font-weight: 900; color: white;
          line-height: 1.1; margin-bottom: var(--space-5);
          letter-spacing: -1.5px;
        }
        .hero-accent {
          background: linear-gradient(135deg, #818cf8, #c084fc);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hero-sub { 
          font-size: var(--text-lg); color: rgba(255,255,255,0.65); 
          line-height: 1.7; margin-bottom: var(--space-8); max-width: 540px; 
        }
        .hero-ctas { display: flex; gap: var(--space-4); flex-wrap: wrap; margin-bottom: var(--space-10); }
        .hero-outline-btn {
          display: inline-flex; align-items: center; gap: var(--space-2);
          padding: 1rem 2rem;
          font-size: var(--text-base); font-weight: 600;
          border-radius: var(--radius-lg);
          background: rgba(255,255,255,0.06);
          border: 1.5px solid rgba(255,255,255,0.15);
          color: white; cursor: pointer; transition: all var(--transition-base);
        }
        .hero-outline-btn:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.3); }
        
        .hero-stats { display: grid; grid-template-columns: repeat(4,1fr); gap: var(--space-4); width: 100%; max-width: 540px; }
        @media (max-width:640px) { .hero-stats { grid-template-columns: repeat(2,1fr); } }
        .hero-stat {
          text-align: center; padding: var(--space-3);
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: var(--radius-lg);
        }
        .hero-stat-val { display: block; font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: 800; color: white; }
        .hero-stat-lbl { font-size: var(--text-xs); color: rgba(255,255,255,0.4); margin-top: 2px; display: block; }

        /* Hero Card - Rebuilt for stability */
        .hero-right { position: relative; display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
        .hero-card { 
          width: 100%; max-width: 380px; 
          background: rgba(13,17,23,0.85); 
          border: 1px solid rgba(255,255,255,0.12); 
          border-radius: var(--radius-2xl); 
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05);
          backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          overflow: hidden;
          position: relative;
          z-index: 2;
        }
        .hero-card-bar { 
          display: flex; align-items: center; justify-content: space-between; 
          padding: 14px 20px; 
          background: rgba(0,0,0,0.3);
          border-bottom: 1px solid rgba(255,255,255,0.07); 
        }
        .hcb-dots { display: flex; gap: 6px; }
        .hcb-dot { width: 12px; height: 12px; border-radius: 50%; }
        .hcb-red { background: #ef4444; } .hcb-yellow { background: #eab308; } .hcb-green { background: #22c55e; }
        .hcb-title { font-size: var(--text-xs); font-weight: 600; color: rgba(255,255,255,0.5); }
        
        .hero-card-body { padding: var(--space-6); display: flex; flex-direction: column; gap: var(--space-5); }
        .hero-mri-box {
          background: rgba(0,0,0,0.4); border-radius: var(--radius-lg);
          padding: var(--space-6) var(--space-4); display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: var(--space-3);
          border: 1px dashed rgba(99,102,241,0.3);
          position: relative; overflow: hidden;
        }
        .hero-mri-box p { font-size: var(--text-xs); font-weight: 600; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.05em; }
        .hero-scan-bar {
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.8), transparent);
          animation: scanLine 2s linear infinite;
        }
        @keyframes scanLine { 0%{top:0%} 100%{top:100%} }
        
        .hero-results { display: flex; flex-direction: column; gap: var(--space-3); }
        .hero-result-row { display: flex; justify-content: space-between; align-items: center; font-size: var(--text-sm); }
        .hero-result-row span:first-child { color: rgba(255,255,255,0.5); }
        .hero-result-row span:last-child { font-weight: 700; color: white; }
        .hr-danger { color: var(--color-danger-light) !important; }
        .hr-warn { color: var(--color-warning) !important; }
        
        .hero-conf-track { height: 6px; background: rgba(255,255,255,0.1); border-radius: var(--radius-full); overflow: hidden; margin: 2px 0; }
        .hero-conf-fill { height: 100%; background: linear-gradient(90deg, var(--color-primary-light), var(--color-accent-light)); border-radius: var(--radius-full); }
        
        .hero-float {
          position: absolute; display: flex; align-items: center; gap: 8px;
          padding: 10px 16px; border-radius: var(--radius-full);
          font-size: var(--text-xs); font-weight: 700; color: white;
          background: rgba(13,17,23,0.9);
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 10px 25px rgba(0,0,0,0.5);
          backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
          z-index: 3;
        }
        .hf-1 { top: 20px; left: -30px; animation: floatObj 6s ease-in-out infinite; }
        .hf-2 { bottom: 30px; right: -20px; animation: floatObj 5s ease-in-out infinite reverse; }
        @keyframes floatObj { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

        /* TRUST */
        .trust-bar { background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); padding: var(--space-5) 0; }
        .trust-inner { display: flex; align-items: center; gap: var(--space-6); flex-wrap: wrap; justify-content: center; }
        .trust-lbl { font-size: var(--text-xs); font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-faint); white-space: nowrap; margin-bottom: 0; }
        .trust-logos { display: flex; gap: var(--space-8); flex-wrap: wrap; justify-content: center; }
        .trust-item { font-size: var(--text-sm); font-weight: 700; color: var(--text-muted); white-space: nowrap; }
        @media (max-width:768px) { .trust-inner { flex-direction: column; gap: var(--space-4); } .trust-logos { gap: var(--space-4); } }

        /* SECTIONS */
        .section { padding: var(--space-20) 0; }
        .sec-hdr { text-align: center; margin-bottom: var(--space-12); max-width: 700px; margin-left: auto; margin-right: auto; }
        .features-section { background: var(--bg-app); }
        .features-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: var(--space-5); }
        @media (max-width:1024px) { .features-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width:640px) { .features-grid { grid-template-columns: 1fr; } }
        .feat-card { padding: var(--space-6); display: flex; flex-direction: column; align-items: flex-start; }
        .feat-icon { width: 52px; height: 52px; border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center; margin-bottom: var(--space-4); }
        .feat-title { font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-2); color: var(--text-primary); }
        .feat-desc { font-size: var(--text-sm); color: var(--text-muted); line-height: 1.7; }

        /* HOW */
        .how-section { background: var(--bg-surface); }
        .steps-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: var(--space-6); margin-bottom: var(--space-10); }
        @media (max-width:768px) { .steps-grid { grid-template-columns: 1fr; } }
        .step-card { padding: var(--space-8) var(--space-6); position: relative; }
        .step-num { font-family: var(--font-heading); font-size: 3.5rem; font-weight: 900; color: rgba(99,102,241,0.1); line-height: 1; margin-bottom: var(--space-4); letter-spacing: -2px; }
        .step-title { font-size: var(--text-xl); font-weight: 700; margin-bottom: var(--space-3); color: var(--text-primary); }
        .step-desc { font-size: var(--text-sm); color: var(--text-muted); line-height: 1.7; }
        .step-arrow { color: var(--color-primary-light); margin-top: var(--space-4); }
        .how-cta { text-align: center; }

        /* TESTIMONIALS */
        .testimonials-section { background: var(--bg-app); }
        .testi-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: var(--space-6); }
        @media (max-width:1024px) { .testi-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width:640px) { .testi-grid { grid-template-columns: 1fr; } }
        .testi-card { padding: var(--space-8) var(--space-6); display: flex; flex-direction: column; justify-content: space-between; }
        .testi-stars { display: flex; gap: 4px; margin-bottom: var(--space-5); }
        .testi-text { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.8; font-style: italic; margin-bottom: var(--space-6); flex-grow: 1; }
        .testi-author { display: flex; align-items: center; gap: var(--space-3); }
        .testi-avatar {
          width: 44px; height: 44px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 800; color: white; flex-shrink: 0;
        }
        .testi-name { font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); }
        .testi-role { font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px; }

        /* CTA */
        .cta-section {
          padding: var(--space-16) 0; position: relative; overflow: hidden;
          background: linear-gradient(135deg, #0d0a1e 0%, #151136 50%, #0d0a1e 100%);
          border-top: 1px solid var(--border-subtle);
        }
        .cta-glow {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
          width: 800px; height: 400px;
          background: radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-inner { 
          position: relative; display: flex; align-items: center; justify-content: space-between; 
          gap: var(--space-8); flex-wrap: wrap; z-index: 2;
          background: rgba(13,17,23,0.6); border: 1px solid rgba(255,255,255,0.1);
          padding: var(--space-10); border-radius: var(--radius-2xl);
          backdrop-filter: blur(10px);
        }
        @media (max-width:968px) { .cta-inner { flex-direction: column; text-align: center; justify-content: center; } }
        .cta-content-left { max-width: 500px; }
        @media (max-width:968px) { .cta-content-left { margin: 0 auto; } }
        .cta-title { font-family: var(--font-heading); font-size: var(--text-3xl); font-weight: 800; color: white; margin-bottom: var(--space-3); line-height: 1.2; letter-spacing: -0.5px; }
        .cta-sub { font-size: var(--text-lg); color: rgba(255,255,255,0.6); line-height: 1.6; }
        .cta-actions { display: flex; gap: var(--space-4); flex-wrap: wrap; justify-content: center; }
        .cta-ghost-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
          padding: 0.8rem 2rem;
          font-size: var(--text-base); font-weight: 600;
          border-radius: var(--radius-lg);
          background: rgba(255,255,255,0.08);
          border: 1.5px solid rgba(255,255,255,0.15);
          color: white; cursor: pointer; transition: all var(--transition-base);
        }
        .cta-ghost-btn:hover { background: rgba(255,255,255,0.15); border-color: rgba(255,255,255,0.3); }
      `}</style>
    </div>
  );
}
