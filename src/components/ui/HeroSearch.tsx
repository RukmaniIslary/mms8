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
    <form onSubmit={handleSubmit} style={{ maxWidth: 600, margin: '0 auto', position: 'relative', zIndex: 2 }}>
      <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', border: '1.5px solid rgba(255,255,255,0.18)', borderRadius: 50, padding: '6px 6px 6px 24px', gap: 8 }}>
        {/* Search icon */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" style={{ flexShrink: 0 }}>
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>

        <input
          type="text"
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search videos, tags..."
          style={{
            flex: 1, background: 'none', border: 'none', outline: 'none',
            fontSize: 15, color: '#fff', caretColor: '#fff',
          }}
        />

        <button
          type="submit"
          style={{
            flexShrink: 0,
            background: 'linear-gradient(135deg, #EC4899, #8B5CF6)',
            color: '#fff', border: 'none', borderRadius: 50,
            padding: '11px 28px', fontSize: 14, fontWeight: 800,
            cursor: 'pointer', whiteSpace: 'nowrap',
            boxShadow: '0 4px 14px rgba(139,92,246,0.4)',
          }}
        >
          Search
        </button>
      </div>
    </form>
  );
}
