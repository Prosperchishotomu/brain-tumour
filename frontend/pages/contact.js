import React, { useState } from 'react';
import Head from 'next/head';
import AppLayout from '../components/AppLayout';
import {
  Mail, Phone, MapPin, MessageSquare, ChevronDown, Send, Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const faqs = [
  { q: 'What types of brain tumours can NeuroSight AI detect?', a: 'NeuroSight AI classifies MRI scans into four categories: Glioma, Meningioma, Pituitary tumour, and No Tumour (negative). Each prediction includes a confidence score and probability distribution.' },
  { q: 'What image formats are supported?', a: 'We currently support JPG, JPEG, PNG, and WEBP formats with a maximum file size of 10MB. DICOM support is planned for a future release.' },
  { q: 'Is patient data stored on your servers?', a: 'Scan images and results are stored only when you explicitly choose to save a prediction to the patient records. You can delete records at any time from the Patient Records page.' },
  { q: 'Can NeuroSight AI replace a radiologist?', a: 'No. NeuroSight AI is a clinical decision support tool designed to assist, not replace, qualified medical professionals. All AI outputs must be reviewed and validated by a certified radiologist or neurologist.' },
  { q: 'Is NeuroSight AI HIPAA compliant?', a: 'We follow HIPAA guidelines for data security and privacy. Data is encrypted in transit and at rest. We do not share patient data with third parties.' },
];

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? ' faq-open' : ''}`}>
      <button className="faq-q" onClick={() => setOpen(o => !o)}>
        <span>{item.q}</span>
        <ChevronDown size={18} className={`faq-chevron${open ? ' faq-chevron-open' : ''}`} />
      </button>
      {open && <p className="faq-a">{item.a}</p>}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Please fill in all required fields.'); return; }
    setSending(true);
    await new Promise(r => setTimeout(r, 1500));
    toast.success('Support request submitted. We will contact you shortly.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <AppLayout>
      <Head><title>Contact & Support | NeuroSight AI</title></Head>

      <div className="contact-header">
        <h1 className="contact-title">Clinical Support</h1>
        <p className="contact-subtitle">Get technical assistance or clinical workflow guidance from our expert team.</p>
      </div>

      <div className="contact-layout">
        {/* Left: Contact Info */}
        <div className="contact-info-col">
          <div className="card contact-info-card">
            <h3 className="info-card-title">Direct Channels</h3>
            <div className="contact-info-items">
              {[
                { icon: Mail, label: 'Support Email', value: 'support@msu.ac.zw', href: 'mailto:support@msu.ac.zw' },
                { icon: Phone, label: 'Emergency Hotline', value: '+263 54 2260 281', href: 'tel:+263542260281' },
                { icon: MapPin, label: 'Headquarters', value: 'Midlands State University, Senga Road, Gweru, Zimbabwe' },
                { icon: Clock, label: 'Response Target', value: '< 2 hours on business days' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="info-item">
                    <div className="info-icon"><Icon size={18} /></div>
                    <div>
                      <p className="info-label">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="info-value info-link">{item.value}</a>
                      ) : (
                        <p className="info-value">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card contact-support-card">
            <MessageSquare size={22} color="var(--color-primary-light)" />
            <h4>Priority Live Chat</h4>
            <p>Connect instantly with a clinical support agent. Available 24/7 for verified hospital administrators.</p>
            <button className="btn btn-outline btn-block" onClick={() => toast('Initializing encrypted chat session...')}>
              Connect to Agent
            </button>
          </div>
        </div>

        {/* Right: Contact Form */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card contact-form-card">
          <h3 className="form-card-title">Submit Support Ticket</h3>
          <p className="form-card-subtitle">Please provide detailed information to help us route your request to the correct department.</p>
          
          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <input className="form-control" placeholder="Dr. First Last" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <input type="email" className="form-control" placeholder="doctor@msu.ac.zw" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Inquiry Type</label>
              <select className="form-control" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
                <option value="">Select a category...</option>
                <option>Technical Issue (Model/Platform)</option>
                <option>Clinical Review Request</option>
                <option>PACS/EHR Integration</option>
                <option>Billing & Enterprise Plans</option>
                <option>Data Privacy / HIPAA</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Detailed Message <span style={{ color: 'var(--color-danger)' }}>*</span></label>
              <textarea className="form-control" rows={5} placeholder="Describe the issue or question. Do not include PHI in this form." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
            </div>
            
            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={sending}>
              {sending ? <><div className="spinner" /> Submitting Ticket...</> : <><Send size={16} /> Submit Ticket</>}
            </button>
          </form>
        </motion.div>
      </div>

      {/* FAQ */}
      <section className="faq-section">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map(f => <FaqItem key={f.q} item={f} />)}
        </div>
      </section>

      <style jsx>{`
        .contact-header { margin-bottom: var(--space-8); }
        .contact-title { font-size: var(--text-3xl); font-weight: 800; color: var(--text-primary); letter-spacing: -0.5px; }
        .contact-subtitle { font-size: var(--text-sm); color: var(--text-muted); margin-top: 4px; }
        
        .contact-layout { display: grid; grid-template-columns: 340px 1fr; gap: var(--space-6); align-items: start; margin-bottom: var(--space-12); }
        @media (max-width: 900px) { .contact-layout { grid-template-columns: 1fr; } }
        
        .contact-info-col { display: flex; flex-direction: column; gap: var(--space-5); }
        .contact-info-card { padding: var(--space-6); }
        .info-card-title { font-size: var(--text-base); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-5); }
        
        .contact-info-items { display: flex; flex-direction: column; gap: var(--space-5); }
        .info-item { display: flex; align-items: flex-start; gap: var(--space-4); }
        .info-icon { width: 38px; height: 38px; background: rgba(99,102,241,0.1); color: var(--color-primary-light); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .info-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin-bottom: 2px; }
        .info-value { font-size: var(--text-sm); color: var(--text-primary); font-weight: 500; line-height: 1.5; }
        .info-link { color: var(--color-primary-light); transition: text-decoration var(--transition-fast); }
        .info-link:hover { text-decoration: underline; }
        
        .contact-support-card { padding: var(--space-6); display: flex; flex-direction: column; gap: var(--space-3); background: linear-gradient(135deg, rgba(99,102,241,0.05), rgba(168,85,247,0.05)); border: 1px solid rgba(99,102,241,0.15); }
        .contact-support-card h4 { font-size: var(--text-base); font-weight: 700; color: var(--text-primary); }
        .contact-support-card p { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-3); }
        
        .contact-form-card { padding: var(--space-8); }
        .form-card-title { font-size: var(--text-lg); font-weight: 800; color: var(--text-primary); margin-bottom: 4px; }
        .form-card-subtitle { font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-6); }
        .contact-form { display: flex; flex-direction: column; gap: var(--space-5); }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
        @media (max-width: 640px) { .form-row { grid-template-columns: 1fr; } }
        
        .faq-section { max-width: 800px; margin: 0 auto; padding-top: var(--space-8); border-top: 1px solid var(--border-subtle); }
        .section-header { text-align: center; margin-bottom: var(--space-8); }
        .section-title { font-size: var(--text-xl); font-weight: 800; color: var(--text-primary); }
        .faq-list { display: flex; flex-direction: column; gap: var(--space-3); }
        
        .faq-item { background: var(--bg-glass); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); overflow: hidden; transition: all var(--transition-fast); }
        .faq-open { border-color: var(--color-primary); background: rgba(99,102,241,0.02); }
        .faq-q { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: var(--space-4) var(--space-5); background: none; border: none; cursor: pointer; text-align: left; gap: var(--space-4); font-size: var(--text-sm); font-weight: 600; color: var(--text-primary); }
        .faq-chevron { color: var(--text-muted); transition: transform var(--transition-fast); flex-shrink: 0; }
        .faq-chevron-open { transform: rotate(180deg); color: var(--color-primary-light); }
        .faq-a { padding: 0 var(--space-5) var(--space-4); font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.7; border-top: 1px solid rgba(255,255,255,0.05); margin-top: var(--space-3); padding-top: var(--space-3); }
      `}</style>
    </AppLayout>
  );
}
