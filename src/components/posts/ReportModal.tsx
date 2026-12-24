'use client';

import { useState } from 'react';
import { X, Flag, AlertTriangle } from 'lucide-react';

interface Props {
  postId: string;
  onClose: () => void;
}

const REASONS = [
  { value: 'ILLEGAL_CONTENT', label: 'Illegal Content' },
  { value: 'MINOR_INVOLVED', label: 'Minors Involved' },
  { value: 'NON_CONSENSUAL', label: 'Non-Consensual Content' },
  { value: 'COPYRIGHT', label: 'Copyright Violation' },
  { value: 'SPAM', label: 'Spam / Fake Content' },
  { value: 'OTHER', label: 'Other' },
];

export default function ReportModal({ postId, onClose }: Props) {
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!reason) { setError('Please select a reason'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, reason, description }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || 'Failed to submit report');
      else setSubmitted(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}>
      <div style={{ maxWidth: 460, width: '100%', borderRadius: 20, border: '1.5px solid #d4edd9', padding: 28, background: '#fff', boxShadow: '0 20px 60px rgba(100,227,161,.15)' }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Flag size={18} style={{ color: '#3ecf82' }} />
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#111' }}>Report Content</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aaa', display: 'flex' }}>
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#edfaf4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <AlertTriangle size={24} style={{ color: '#3ecf82' }} />
            </div>
            <h3 style={{ fontWeight: 700, color: '#111', marginBottom: 8 }}>Report Submitted</h3>
            <p style={{ color: '#888', fontSize: 14 }}>Our team will review this content promptly.</p>
            <button onClick={onClose} style={{ marginTop: 20, padding: '10px 24px', borderRadius: 12, fontWeight: 700, color: '#0d2a1a', fontSize: 14, background: '#64e3a1', border: 'none', cursor: 'pointer' }}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, color: '#888', display: 'block', marginBottom: 10 }}>Reason *</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {REASONS.map((r) => (
                  <label key={r.value} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '11px 14px', borderRadius: 10, cursor: 'pointer',
                    background: reason === r.value ? '#edfaf4' : '#f9fdfb',
                    border: reason === r.value ? '1.5px solid #64e3a1' : '1.5px solid #d4edd9',
                    transition: 'all .15s',
                  }}>
                    <input type="radio" name="reason" value={r.value} checked={reason === r.value} onChange={e => setReason(e.target.value)} style={{ accentColor: '#3ecf82' }} />
                    <span style={{ fontSize: 14, color: '#333' }}>{r.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: 13, color: '#888', display: 'block', marginBottom: 8 }}>Additional details (optional)</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} maxLength={1000}
                placeholder="Provide more context..."
                style={{ width: '100%', padding: '10px 13px', borderRadius: 10, fontSize: 14, color: '#111', background: '#f9fdfb', border: '1.5px solid #d4edd9', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
                onFocus={e => { e.target.style.borderColor = '#64e3a1'; }}
                onBlur={e => { e.target.style.borderColor = '#d4edd9'; }}
              />
            </div>

            {error && <p style={{ fontSize: 13, color: '#e50935', fontWeight: 600 }}>{error}</p>}

            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={onClose} style={{ flex: 1, padding: '11px', borderRadius: 10, fontSize: 14, fontWeight: 600, color: '#888', background: '#fff', border: '1.5px solid #d4edd9', cursor: 'pointer' }}>
                Cancel
              </button>
              <button type="submit" disabled={loading} style={{ flex: 1, padding: '11px', borderRadius: 10, fontSize: 14, fontWeight: 800, color: '#0d2a1a', background: loading ? '#d4edd9' : '#64e3a1', border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? 'Submitting...' : 'Submit Report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
