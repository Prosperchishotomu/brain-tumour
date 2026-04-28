import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Eye, EyeOff, Lock, Mail, User, Brain, ChevronRight, CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const ROLES = [
  { value: 'doctor', label: 'Doctor / Physician' },
  { value: 'radiologist', label: 'Radiologist' },
  { value: 'technician', label: 'Lab Technician' },
  { value: 'admin', label: 'System Administrator' },
  { value: 'researcher', label: 'Medical Researcher' },
];

const pwStrength = (pw) => {
  if (!pw) return { score: 0, label: '', color: '' };
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const config = [
    { label: '', color: '' },
    { label: 'Weak', color: 'var(--color-danger)' },
    { label: 'Fair', color: 'var(--color-warning)' },
    { label: 'Good', color: 'var(--color-secondary)' },
    { label: 'Strong', color: 'var(--color-success)' },
  ];
  return { score: s, ...config[s] };
};

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength = pwStrength(form.password);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.role) e.role = 'Please select your role';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    toast.success('Account created successfully! Welcome to NeuroSight AI.');
    setTimeout(() => window.location.href = '/dashboard', 1200);
    setLoading(false);
  };

  const setField = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="auth-page">
      <Navbar />
      <div className="auth-layout" style={{ paddingTop: 'var(--navbar-height)' }}>
        <div className="auth-left-reg">
          <div className="auth-left-content-reg">
            <div className="auth-brand-reg">
              <div className="ab-icon"><Brain size={24} color="white" /></div>
              <span>NeuroSight AI</span>
            </div>
            <h2 className="al-title">Join the next generation of medical diagnostics</h2>
            <p className="al-desc">Create your account and start using AI-powered brain tumour detection in minutes.</p>
            <div className="al-steps">
              {['Create your account', 'Upload your first scan', 'Receive AI diagnosis'].map((s, i) => (
                <div key={s} className="al-step">
                  <div className="al-step-num">{i + 1}</div>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="auth-right-reg">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="card reg-form-card"
          >
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Create Account</h2>
              <p style={{ color: 'var(--color-gray-500)', fontSize: 'var(--text-sm)', marginTop: 4 }}>Fill in your details to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="reg-form" noValidate>
              <div className="form-group">
                <label className="form-label">Full Name <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <User size={16} className="field-icon" />
                  <input className={`form-control fi${errors.name ? ' error' : ''}`} placeholder="Dr. John Doe" value={form.name} onChange={setField('name')} />
                </div>
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Email Address <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} className="field-icon" />
                  <input type="email" className={`form-control fi${errors.email ? ' error' : ''}`} placeholder="doctor@hospital.com" value={form.email} onChange={setField('email')} />
                </div>
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Role / Profession <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <select className={`form-control${errors.role ? ' error' : ''}`} value={form.role} onChange={setField('role')}>
                  <option value="">Select your role...</option>
                  {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
                {errors.role && <p className="form-error">{errors.role}</p>}
              </div>

              <div className="pw-row">
                <div className="form-group">
                  <label className="form-label">Password <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={16} className="field-icon" />
                    <input type={showPw ? 'text' : 'password'} className={`form-control fi fir${errors.password ? ' error' : ''}`} placeholder="Min. 8 characters" value={form.password} onChange={setField('password')} />
                    <button type="button" className="pw-toggle" onClick={() => setShowPw(s => !s)}>
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {form.password && (
                    <div className="pw-strength">
                      <div className="pw-strength-bars">
                        {[1,2,3,4].map(n => (
                          <div key={n} className="pw-bar" style={{ background: n <= strength.score ? strength.color : 'var(--color-gray-200)' }} />
                        ))}
                      </div>
                      <span style={{ color: strength.color, fontSize: 'var(--text-xs)', fontWeight: 600 }}>{strength.label}</span>
                    </div>
                  )}
                  {errors.password && <p className="form-error">{errors.password}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label">Confirm Password <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={16} className="field-icon" />
                    <input type={showPw ? 'text' : 'password'} className={`form-control fi${errors.confirm ? ' error' : ''}`} placeholder="Re-enter password" value={form.confirm} onChange={setField('confirm')} />
                  </div>
                  {form.confirm && form.confirm === form.password && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                      <CheckCircle size={13} color="var(--color-success)" />
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-success)', fontWeight: 600 }}>Passwords match</span>
                    </div>
                  )}
                  {errors.confirm && <p className="form-error">{errors.confirm}</p>}
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer' }}>
                  <input type="checkbox" required style={{ marginTop: 2, accentColor: 'var(--color-primary)' }} />
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
                    I agree to the <a href="#" style={{ color: 'var(--color-primary)' }}>Terms of Service</a> and{' '}
                    <a href="#" style={{ color: 'var(--color-primary)' }}>Privacy Policy</a>. I understand this tool is for clinical decision support only.
                  </span>
                </label>
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                {loading ? <><div className="spinner" /> Creating Account...</> : <>Create Account <ChevronRight size={16} /></>}
              </button>
            </form>

            <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', marginTop: 'var(--space-5)' }}>
              Already have an account? <Link href="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Sign in</Link>
            </p>
          </motion.div>
        </div>
      </div>
      <Footer />

      <style jsx>{`
        .auth-page { min-height: 100vh; background: var(--bg-app); }
        .auth-layout { display: grid; grid-template-columns: 1fr 1.4fr; min-height: 100vh; }
        @media (max-width: 768px) { .auth-layout { grid-template-columns: 1fr; } .auth-left-reg { display: none; } }
        .auth-left-reg { background: linear-gradient(135deg, #0f172a, #1e1b4b 60%, #312e81); display: flex; align-items: center; justify-content: center; padding: var(--space-12); }
        .auth-left-content-reg { max-width: 360px; }
        .auth-brand-reg { display: flex; align-items: center; gap: 10px; font-family: var(--font-heading); font-size: var(--text-xl); font-weight: 800; color: white; margin-bottom: var(--space-8); }
        .ab-icon { width: 40px; height: 40px; background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        .al-title { font-family: var(--font-heading); font-size: var(--text-3xl); font-weight: 800; color: white; line-height: 1.3; margin-bottom: var(--space-4); }
        .al-desc { font-size: var(--text-base); color: rgba(255,255,255,0.6); line-height: 1.7; margin-bottom: var(--space-8); }
        .al-steps { display: flex; flex-direction: column; gap: var(--space-4); }
        .al-step { display: flex; align-items: center; gap: var(--space-3); font-size: var(--text-sm); color: rgba(255,255,255,0.8); font-weight: 500; }
        .al-step-num { width: 28px; height: 28px; background: rgba(99,102,241,0.3); border: 1px solid rgba(99,102,241,0.5); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: var(--text-xs); font-weight: 700; color: #a5b4fc; flex-shrink: 0; }
        .auth-right-reg { display: flex; align-items: center; justify-content: center; padding: var(--space-8); }
        .reg-form-card { width: 100%; max-width: 520px; padding: var(--space-8); }
        .reg-form { display: flex; flex-direction: column; gap: var(--space-4); }
        .pw-row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
        @media (max-width: 560px) { .pw-row { grid-template-columns: 1fr; } }
        .field-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--color-gray-400); pointer-events: none; }
        .fi { padding-left: 38px !important; }
        .fir { padding-right: 42px !important; }
        .pw-toggle { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: var(--color-gray-400); }
        .pw-toggle:hover { color: var(--color-primary); }
        .pw-strength { display: flex; align-items: center; gap: var(--space-2); margin-top: var(--space-2); }
        .pw-strength-bars { display: flex; gap: 3px; }
        .pw-bar { width: 30px; height: 4px; border-radius: var(--radius-full); transition: background 0.3s; }
        .checkbox-group { }
      `}</style>
    </div>
  );
}
