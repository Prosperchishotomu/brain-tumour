import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Mail, Brain, ChevronRight, Shield, CheckCircle, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    
    // Create a dynamic user profile based on email
    const nameStr = form.email.split('@')[0];
    const formalName = nameStr.charAt(0).toUpperCase() + nameStr.slice(1);
    const userProfile = {
      name: 'Dr. ' + formalName,
      email: form.email,
      initials: formalName.substring(0, 2).toUpperCase()
    };
    localStorage.setItem('user', JSON.stringify(userProfile));
    
    toast.success('Login successful! Redirecting...');
    setTimeout(() => window.location.href = '/dashboard', 1000);
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <Head>
        <title>Sign In | NeuroSight AI</title>
        <meta name="description" content="Sign in to your NeuroSight AI clinical diagnostic account." />
      </Head>

      <div className="auth-layout">
        {/* Left panel */}
        <div className="auth-left">
          <div className="auth-left-glow" />
          <div className="auth-left-grid" />
          <div className="auth-left-content">
            <Link href="/" className="auth-logo">
              <div className="auth-logo-icon"><Brain size={22} color="white" /></div>
              <span>NeuroSight AI</span>
            </Link>
            <h1 className="auth-left-title">Empowering<br />Clinicians<br /><span className="auth-gradient-text">with AI</span></h1>
            <p className="auth-left-desc">Access the most advanced brain tumour detection platform trusted by neurologists and radiologists worldwide.</p>
            <div className="auth-trust-list">
              {['HIPAA Compliant & Secure','Clinical-Grade AI Model','24/7 Diagnostic Access','Instant MRI Analysis'].map(t => (
                <div key={t} className="auth-trust-item">
                  <CheckCircle size={15} color="var(--color-success-light)" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <div className="auth-stat-row">
              {[['98.5%','Accuracy'],['<3s','Analysis'],['10K+','Scans']].map(([v,l]) => (
                <div key={l} className="auth-stat">
                  <span className="auth-stat-val">{v}</span>
                  <span className="auth-stat-lbl">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="auth-right">
          <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.45 }} className="auth-form-card card">
            <div className="auth-form-top">
              <div className="auth-form-badge">
                <Activity size={12} />
                Secure Clinical Portal
              </div>
              <h2 className="auth-form-title">Welcome back</h2>
              <p className="auth-form-sub">Sign in to your NeuroSight account</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form" noValidate>
              <div className="form-group">
                <label className="form-label">Email Address <span>*</span></label>
                <div className="input-icon-wrap">
                  <span className="input-icon-left"><Mail size={15} /></span>
                  <input type="email" className={`form-control has-icon-left${errors.email ? ' error' : ''}`}
                    placeholder="doctor@hospital.com" value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))} autoComplete="email" />
                </div>
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" style={{display:'flex',justifyContent:'space-between'}}>
                  Password <span>*</span>
                  <Link href="#" className="auth-forgot">Forgot password?</Link>
                </label>
                <div className="input-icon-wrap">
                  <span className="input-icon-left"><Lock size={15} /></span>
                  <input type={showPw ? 'text' : 'password'}
                    className={`form-control has-icon-left has-icon-right${errors.password ? ' error' : ''}`}
                    placeholder="Enter your password" value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))} autoComplete="current-password" />
                  <button type="button" className="input-icon-right auth-pw-toggle" onClick={() => setShowPw(s => !s)}>
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>

              <label className="auth-remember">
                <input type="checkbox" className="auth-checkbox" checked={form.remember}
                  onChange={e => setForm(f => ({ ...f, remember: e.target.checked }))} />
                <span>Remember me for 30 days</span>
              </label>

              <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                {loading ? <><div className="spinner" /> Signing In...</> : <>Sign In <ChevronRight size={16} /></>}
              </button>

              <div className="auth-divider"><span>or</span></div>

              <button type="button" className="btn btn-ghost btn-block"
                onClick={() => toast('Demo mode: Enter any credentials to proceed.')}>
                <Shield size={15} /> Demo Access
              </button>
            </form>

            <p className="auth-footer">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="auth-link">Create one here</Link>
            </p>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .auth-page { min-height: 100vh; background: var(--bg-app); display: flex; }
        .auth-layout { display: grid; grid-template-columns: 1fr 1fr; width: 100%; min-height: 100vh; }
        @media (max-width:768px) { .auth-layout { grid-template-columns: 1fr; } .auth-left { display: none; } }

        /* Left */
        .auth-left {
          position: relative; overflow: hidden;
          background: linear-gradient(160deg, #050812 0%, #0d0a24 50%, #080c14 100%);
          display: flex; align-items: center; justify-content: center;
          padding: var(--space-12);
        }
        .auth-left-glow {
          position: absolute; top: 30%; left: 50%; transform: translate(-50%,-50%);
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .auth-left-grid {
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .auth-left-content { position: relative; z-index: 1; max-width: 400px; }
        .auth-logo {
          display: flex; align-items: center; gap: 12px;
          font-family: var(--font-heading); font-size: var(--text-xl); font-weight: 800; color: white;
          margin-bottom: var(--space-12);
        }
        .auth-logo-icon {
          width: 42px; height: 42px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: 12px; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 6px 20px rgba(99,102,241,0.4);
        }
        .auth-left-title {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 3vw, 3rem); font-weight: 900; color: white;
          line-height: 1.15; margin-bottom: var(--space-5); letter-spacing: -1px;
        }
        .auth-gradient-text {
          background: linear-gradient(135deg, #818cf8, #c084fc);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .auth-left-desc { font-size: var(--text-base); color: rgba(255,255,255,0.5); line-height: 1.7; margin-bottom: var(--space-8); }
        .auth-trust-list { display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-8); }
        .auth-trust-item { display: flex; align-items: center; gap: var(--space-3); font-size: var(--text-sm); color: rgba(255,255,255,0.65); font-weight: 500; }
        .auth-stat-row { display: grid; grid-template-columns: repeat(3,1fr); gap: var(--space-3); }
        .auth-stat {
          padding: var(--space-3); text-align: center;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--radius-lg);
        }
        .auth-stat-val { display: block; font-family: var(--font-heading); font-size: var(--text-xl); font-weight: 800; color: white; }
        .auth-stat-lbl { font-size: var(--text-xs); color: rgba(255,255,255,0.35); }

        /* Right */
        .auth-right { display: flex; align-items: center; justify-content: center; padding: var(--space-8); background: var(--bg-app); }
        .auth-form-card { width: 100%; max-width: 440px; padding: var(--space-8); }
        .auth-form-top { margin-bottom: var(--space-6); }
        .auth-form-badge {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: var(--text-xs); font-weight: 700;
          color: var(--color-success-light);
          background: var(--color-success-50);
          border: 1px solid rgba(16,185,129,0.2);
          padding: 4px 12px; border-radius: var(--radius-full);
          margin-bottom: var(--space-4);
        }
        .auth-form-title { font-size: var(--text-2xl); font-weight: 800; color: var(--text-primary); margin-bottom: 4px; }
        .auth-form-sub { font-size: var(--text-sm); color: var(--text-muted); }
        .auth-form { display: flex; flex-direction: column; gap: var(--space-5); }
        .auth-forgot { font-size: var(--text-xs); color: var(--color-primary-light); font-weight: 500; }
        .auth-forgot:hover { text-decoration: underline; }
        .auth-pw-toggle { background: none; border: none; cursor: pointer; color: var(--text-muted); padding: 2px; }
        .auth-pw-toggle:hover { color: var(--text-primary); }
        .auth-remember { display: flex; align-items: center; gap: var(--space-2); cursor: pointer; font-size: var(--text-sm); color: var(--text-secondary); }
        .auth-checkbox { width: 15px; height: 15px; accent-color: var(--color-primary); cursor: pointer; }
        .auth-divider { display: flex; align-items: center; gap: var(--space-3); }
        .auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: var(--border-subtle); }
        .auth-divider span { font-size: var(--text-xs); color: var(--text-muted); white-space: nowrap; }
        .auth-footer { margin-top: var(--space-5); text-align: center; font-size: var(--text-sm); color: var(--text-muted); }
        .auth-link { color: var(--color-primary-light); font-weight: 600; }
        .auth-link:hover { text-decoration: underline; }
      `}</style>
    </div>
  );
}
