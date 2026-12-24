'use client';

import { useState, useEffect } from 'react';

export default function AgeGate({ children }: { children: React.ReactNode }) {
  const [confirmed, setConfirmed] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('dvm_age_confirmed');
    if (stored !== 'true') setConfirmed(false);
  }, []);

  function handleConfirm() {
    localStorage.setItem('dvm_age_confirmed', 'true');
    setConfirmed(true);
  }

  function handleDecline() {
    window.location.href = 'https://www.google.com';
  }

  if (!confirmed) {
    return (
      <div style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 16,
      }}>
        <div style={{
          background: '#fff',
          border: '2px solid #d4edd9',
          borderRadius: 20,
          padding: '40px 32px',
          maxWidth: 440,
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(100,227,161,.18)',
        }}>
          {/* Icon */}
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'linear-gradient(135deg, #64e3a1, #3ecf82)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 8px 24px rgba(100,227,161,.35)',
          }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: '#64e3a1', color: '#0d2a1a',
            padding: '5px 16px', borderRadius: 25,
            fontSize: 13, fontWeight: 900, letterSpacing: 1,
            marginBottom: 20,
          }}>
            18+ ADULTS ONLY
          </div>

          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#111', marginBottom: 12 }}>
            Age Verification Required
          </h1>
          <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7, marginBottom: 28 }}>
            This website contains adult-oriented content intended only for individuals who are 18 years of age or older.
            By entering you confirm that you are of legal age in your jurisdiction.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button onClick={handleConfirm} style={{
              width: '100%', padding: '14px',
              borderRadius: 12, border: 'none',
              background: 'linear-gradient(135deg, #64e3a1, #3ecf82)',
              color: '#0d2a1a',
              fontSize: 15, fontWeight: 800, cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(100,227,161,.4)',
            }}>
              I am 18 or older – Enter
            </button>
            <button onClick={handleDecline} style={{
              width: '100%', padding: '14px',
              borderRadius: 12, border: '1.5px solid #d4edd9',
              background: '#fff', color: '#888',
              fontSize: 15, fontWeight: 500, cursor: 'pointer',
            }}>
              I am under 18 – Leave
            </button>
          </div>

          <p style={{ marginTop: 20, fontSize: 12, color: '#aaa' }}>
            By entering you agree to our{' '}
            <a href="/terms" style={{ textDecoration: 'underline', color: '#3ecf82' }}>Terms of Service</a>
            {' '}and{' '}
            <a href="/privacy" style={{ textDecoration: 'underline', color: '#3ecf82' }}>Privacy Policy</a>.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
