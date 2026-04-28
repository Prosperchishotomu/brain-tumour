import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import AppLayout from '../components/AppLayout';
import {
  User, Mail, Lock, Bell, Palette, Shield, Save, Eye, EyeOff,
  ChevronRight, CheckCircle, LogOut, Camera, Building, Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const TABS = ['Profile', 'Security', 'Notifications', 'Preferences'];

export default function ProfilePage() {
  const [tab, setTab] = useState('Profile');
  const [profile, setProfile] = useState({
    name: 'Dr. Chishotomu', email: 'chishotomup@msu.ac.zw',
    role: 'Neuroradiologist', department: 'Radiology', institution: 'Midlands State University',
    phone: '+263 77 587 6012', bio: 'Board-certified neuroradiologist with 12 years of experience in brain imaging and tumour diagnostics.'
  });
  const [showPw, setShowPw] = useState(false);
  const [notifications, setNotifications] = useState({ scanComplete: true, highRisk: true, weekly: false, email: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      const parsed = JSON.parse(saved);
      setProfile(p => ({ ...p, name: parsed.name, email: parsed.email }));
    }
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success('Profile updated successfully!');
    setSaving(false);
  };

  return (
    <AppLayout>
      <Head><title>Profile & Settings | NeuroSight AI</title></Head>

      <div className="profile-header">
        <h1 className="profile-page-title">Account Settings</h1>
        <p className="profile-page-sub">Manage your clinical profile, security, and preferences</p>
      </div>

      <div className="card profile-hero">
        <div className="profile-hero-bg" />
        <div className="profile-hero-content">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              <span className="profile-init">{profile.name ? profile.name.replace('Dr. ', '').substring(0, 2).toUpperCase() : 'DC'}</span>
              <div className="profile-avatar-ring" />
            </div>
            <button className="avatar-camera-btn" title="Change photo"><Camera size={14} /></button>
          </div>
          <div className="profile-identity">
            <h2 className="profile-name">{profile.name}</h2>
            <p className="profile-role">{profile.role} &bull; {profile.institution}</p>
            <div className="profile-badges">
              <span className="badge badge-success"><CheckCircle size={11} /> Verified Clinician</span>
              <span className="badge badge-primary"><Shield size={11} /> HIPAA Trained</span>
            </div>
          </div>
          <button className="btn btn-outline btn-sm logout-btn" onClick={() => toast('Secure sign out initiated.')}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs-wrapper">
        <div className="profile-tabs">
          {TABS.map(t => (
            <button key={t} className={`profile-tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)}>
              {tab === t && <motion.div layoutId="profileTab" className="profile-tab-indicator" transition={{ type:'spring', bounce:0.2, duration:0.6 }} />}
              <span style={{ position: 'relative', zIndex: 2 }}>{t}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="profile-content-area">
        <AnimatePresence mode="wait">
          {/* Profile Tab */}
          {tab === 'Profile' && (
            <motion.div key="Profile" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="card profile-card">
              <h3 className="profile-section-title">Personal Information</h3>
              <div className="profile-form-grid">
                {[
                  { key:'name', label:'Full Name', icon:User, placeholder:'Dr. Full Name' },
                  { key:'email', label:'Email Address', icon:Mail, placeholder:'email@msu.ac.zw' },
                  { key:'role', label:'Role / Title', icon:User, placeholder:'e.g. Radiologist' },
                  { key:'department', label:'Department', icon:Building, placeholder:'e.g. Radiology' },
                  { key:'institution', label:'Institution', icon:Building, placeholder:'Hospital / Clinic name' },
                  { key:'phone', label:'Phone Number', icon:Phone, placeholder:'+1 (xxx) xxx-xxxx' },
                ].map(f => {
                  const Icon = f.icon || User;
                  return (
                    <div key={f.key} className="form-group">
                      <label className="form-label">{f.label}</label>
                      <div className="input-wrap">
                        <Icon size={16} className="input-icon" />
                        <input className="form-control" style={{paddingLeft:40}} value={profile[f.key]} onChange={e => setProfile(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} />
                      </div>
                    </div>
                  );
                })}
                <div className="form-group form-full">
                  <label className="form-label">Professional Bio</label>
                  <textarea className="form-control" rows={3} value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
                </div>
              </div>
              <div className="profile-save-row">
                <button className="btn btn-primary btn-lg" onClick={handleSave} disabled={saving}>
                  {saving ? <><div className="spinner" /> Saving...</> : <><Save size={16} /> Save Changes</>}
                </button>
              </div>
            </motion.div>
          )}

          {/* Security Tab */}
          {tab === 'Security' && (
            <motion.div key="Security" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="card profile-card">
              <h3 className="profile-section-title">Change Password</h3>
              <div className="profile-form-grid">
                {['Current Password', 'New Password', 'Confirm New Password'].map(lbl => (
                  <div key={lbl} className="form-group">
                    <label className="form-label">{lbl}</label>
                    <div className="input-wrap">
                      <Lock size={16} className="input-icon" />
                      <input type={showPw ? 'text' : 'password'} className="form-control" style={{paddingLeft:40, paddingRight:40}} placeholder="••••••••" />
                      <button type="button" className="pw-toggle-btn" onClick={() => setShowPw(s => !s)}>
                        {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="alert alert-info" style={{ marginTop: 'var(--space-5)', maxWidth: 600 }}>
                <Shield size={16} />
                <span>Your password should be at least 12 characters with a mix of uppercase, lowercase, numbers, and symbols.</span>
              </div>
              <div className="profile-save-row">
                <button className="btn btn-primary" onClick={() => toast.success('Password updated successfully!')}>Update Password</button>
              </div>
            </motion.div>
          )}

          {/* Notifications Tab */}
          {tab === 'Notifications' && (
            <motion.div key="Notifications" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="card profile-card">
              <h3 className="profile-section-title">Notification Preferences</h3>
              <div className="notif-toggles">
                {[
                  { key: 'scanComplete', label: 'Scan Complete', desc: 'Notify when an AI analysis finishes' },
                  { key: 'highRisk', label: 'High Risk Alerts', desc: 'Immediate alert for high-risk detections' },
                  { key: 'weekly', label: 'Weekly Summary', desc: 'Weekly diagnostic activity report' },
                  { key: 'email', label: 'Email Notifications', desc: 'Receive alerts via email instead of just in-app' },
                ].map(n => (
                  <div key={n.key} className="notif-row">
                    <div className="notif-info">
                      <div className="notif-icon"><Bell size={16} /></div>
                      <div>
                        <p className="notif-label">{n.label}</p>
                        <p className="notif-desc">{n.desc}</p>
                      </div>
                    </div>
                    <button className={`toggle-btn${notifications[n.key] ? ' toggle-on' : ''}`} onClick={() => setNotifications(o => ({ ...o, [n.key]: !o[n.key] }))}>
                      <span className="toggle-knob" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="profile-save-row">
                <button className="btn btn-primary" onClick={() => toast.success('Notification preferences saved!')}>Save Preferences</button>
              </div>
            </motion.div>
          )}

          {/* Preferences Tab */}
          {tab === 'Preferences' && (
            <motion.div key="Preferences" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="card profile-card">
              <h3 className="profile-section-title">Display & Appearance</h3>
              <div className="pref-section">
                <p className="pref-label">Interface Theme</p>
                <div className="theme-grid">
                  {['Clinical Dark', 'Light Mode', 'System Sync'].map(t => (
                    <button key={t} className={`theme-option${t === 'Clinical Dark' ? ' theme-option-active' : ''}`}>
                      <Palette size={18} />
                      {t}
                      {t === 'Clinical Dark' && <CheckCircle size={14} className="theme-check" />}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pref-section">
                <p className="pref-label">Language</p>
                <select className="form-control" style={{ maxWidth: 300 }}>
                  <option>English (US)</option>
                  <option>English (UK)</option>
                  <option>French (Français)</option>
                  <option>German (Deutsch)</option>
                </select>
              </div>
              <div className="profile-save-row">
                <button className="btn btn-primary" onClick={() => toast.success('Preferences saved!')}>Save Preferences</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .profile-header { margin-bottom: var(--space-6); }
        .profile-page-title { font-size: var(--text-3xl); font-weight: 800; color: var(--text-primary); letter-spacing: -0.5px; }
        .profile-page-sub { font-size: var(--text-sm); color: var(--text-muted); margin-top: 4px; }
        
        .profile-hero { position: relative; overflow: hidden; margin-bottom: var(--space-6); padding: 0; border: 1px solid var(--border-subtle); }
        .profile-hero-bg {
          position: absolute; top: 0; left: 0; right: 0; height: 80px;
          background: linear-gradient(90deg, rgba(99,102,241,0.15), rgba(168,85,247,0.15));
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .profile-hero-content {
          position: relative; padding: var(--space-6) var(--space-8);
          display: flex; align-items: center; gap: var(--space-6);
          margin-top: 20px;
        }
        @media (max-width: 640px) { .profile-hero-content { flex-direction: column; text-align: center; margin-top: 40px; } }
        
        .profile-avatar-wrapper { position: relative; flex-shrink: 0; }
        .profile-avatar {
          width: 84px; height: 84px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-heading); font-size: var(--text-3xl); font-weight: 800; color: white;
          border: 4px solid var(--bg-surface);
          position: relative; z-index: 2;
        }
        .profile-avatar-ring {
          position: absolute; inset: -4px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.2); z-index: 1;
        }
        .avatar-camera-btn {
          position: absolute; bottom: 0; right: 0; z-index: 3;
          width: 28px; height: 28px;
          background: var(--bg-surface-2); border: 1px solid var(--border-subtle);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: var(--text-primary); transition: all var(--transition-fast);
        }
        .avatar-camera-btn:hover { background: var(--color-primary); color: white; border-color: var(--color-primary); }
        
        .profile-identity { flex: 1; }
        .profile-name { font-size: var(--text-2xl); font-weight: 800; color: var(--text-primary); margin-bottom: 2px; }
        .profile-role { font-size: var(--text-sm); color: var(--text-secondary); margin-bottom: var(--space-3); }
        .profile-badges { display: flex; gap: var(--space-2); flex-wrap: wrap; }
        @media (max-width: 640px) { .profile-badges { justify-content: center; } }
        .logout-btn { flex-shrink: 0; }
        
        .profile-tabs-wrapper { margin-bottom: var(--space-6); overflow-x: auto; padding-bottom: 4px; }
        .profile-tabs {
          display: flex; gap: 4px; width: max-content;
          background: var(--bg-glass); border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg); padding: 4px;
        }
        .profile-tab {
          position: relative; padding: 10px 24px; font-size: var(--text-sm); font-weight: 600;
          color: var(--text-muted); background: none; border: none; border-radius: var(--radius-md);
          cursor: pointer; transition: color var(--transition-fast);
        }
        .profile-tab:hover { color: var(--text-primary); }
        .profile-tab.active { color: white; }
        .profile-tab-indicator { position: absolute; inset: 0; background: var(--color-primary); border-radius: var(--radius-md); z-index: 0; box-shadow: 0 4px 12px rgba(99,102,241,0.3); }
        
        .profile-content-area { position: relative; min-height: 400px; }
        .profile-card { padding: var(--space-8); max-width: 800px; border: 1px solid var(--border-subtle); }
        .profile-section-title { font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-6); padding-bottom: var(--space-4); border-bottom: 1px solid var(--border-subtle); }
        
        .profile-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-5); }
        @media (max-width: 640px) { .profile-form-grid { grid-template-columns: 1fr; } }
        .form-full { grid-column: 1 / -1; }
        .input-wrap { position: relative; }
        .input-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-muted); pointer-events: none; }
        .pw-toggle-btn { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 4px; }
        .pw-toggle-btn:hover { color: var(--text-primary); }
        
        .profile-save-row { margin-top: var(--space-8); padding-top: var(--space-5); border-top: 1px solid var(--border-subtle); display: flex; justify-content: flex-end; }
        
        .notif-toggles { display: flex; flex-direction: column; gap: var(--space-4); }
        .notif-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: var(--space-4) var(--space-5);
          background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);
          border-radius: var(--radius-lg); transition: background var(--transition-fast);
        }
        .notif-row:hover { background: rgba(255,255,255,0.04); }
        .notif-info { display: flex; align-items: center; gap: var(--space-4); }
        .notif-icon { width: 36px; height: 36px; background: rgba(99,102,241,0.1); color: var(--color-primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .notif-label { font-size: var(--text-sm); font-weight: 700; color: var(--text-primary); }
        .notif-desc { font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px; }
        
        .toggle-btn {
          position: relative; width: 44px; height: 24px; border-radius: var(--radius-full);
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.1);
          cursor: pointer; transition: all 0.3s; flex-shrink: 0;
        }
        .toggle-on { background: var(--color-primary); border-color: var(--color-primary); }
        .toggle-knob {
          position: absolute; top: 1px; left: 1px; width: 20px; height: 20px;
          background: white; border-radius: 50%; transition: transform 0.3s cubic-bezier(0.16,1,0.3,1);
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .toggle-on .toggle-knob { transform: translateX(20px); }
        
        .pref-section { margin-bottom: var(--space-6); }
        .pref-label { font-size: var(--text-sm); font-weight: 700; color: var(--text-secondary); margin-bottom: var(--space-3); }
        .theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); }
        @media (max-width: 640px) { .theme-grid { grid-template-columns: 1fr; } }
        .theme-option {
          position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px;
          padding: var(--space-5) var(--space-4);
          background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.1);
          border-radius: var(--radius-lg); cursor: pointer;
          font-size: var(--text-sm); font-weight: 600; color: var(--text-muted);
          transition: all var(--transition-fast);
        }
        .theme-option:hover { background: rgba(255,255,255,0.05); color: var(--text-primary); }
        .theme-option-active {
          background: rgba(99,102,241,0.08); border-color: var(--color-primary);
          color: var(--color-primary-light); box-shadow: 0 0 0 1px var(--color-primary);
        }
        .theme-check { position: absolute; top: 10px; right: 10px; color: var(--color-primary-light); }
      `}</style>
    </AppLayout>
  );
}
