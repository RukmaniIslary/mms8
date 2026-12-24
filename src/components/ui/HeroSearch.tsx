'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HeroSearch() {
  const [q, setQ] = useState('');
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <>
      <style>{`
        .hero-search-wrap {
          max-width: 600px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
          padding: 0 16px;
        }
        .hero-search-inner {
          display: flex;
          align-items: center;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(12px);
          border: 1.5px solid rgba(255,255,255,0.35);
          border-radius: 50px;
          padding: 6px 6px 6px 20px;
          gap: 8px;
        }
        .hero-search-input {
          flex: 1;
          min-width: 0;
          background: none;
          border: none;
          outline: none;
          font-size: 15px;
          color: #fff;
          caret-color: #64e3a1;
        }
        .hero-search-input::placeholder { color: rgba(255,255,255,0.55); }
        .hero-search-btn {
          flex-shrink: 0;
          background: linear-gradient(135deg, #64e3a1, #3ecf82);
          color: #0d2a1a;
          border: none;
          border-radius: 50px;
          padding: 11px 24px;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 4px 14px rgba(100,227,161,.5);
        }
        .hero-search-btn:hover { background: linear-gradient(135deg, #3ecf82, #2ab870); }
        @media (max-width: 480px) {
          .hero-search-inner {
            flex-direction: column;
            align-items: stretch;
            border-radius: 16px;
            padding: 14px 16px;
            gap: 12px;
          }
          .hero-search-icon { display: none; }
          .hero-search-input {
            font-size: 16px;
            padding: 4px 0;
            border-bottom: 1px solid rgba(255,255,255,0.3);
          }
          .hero-search-btn {
            padding: 13px;
            font-size: 15px;
            text-align: center;
          }
        }
      `}</style>

      <form onSubmit={handleSubmit} className="hero-search-wrap">
        <div className="hero-search-inner">
          <svg className="hero-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" style={{ flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search videos, tags..."
            className="hero-search-input"
          />
          <button type="submit" className="hero-search-btn">
            Search
          </button>
        </div>
      </form>
    </>
  );
}
