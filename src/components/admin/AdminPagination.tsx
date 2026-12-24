'use client';

import Link from 'next/link';

interface Props {
  page: number;
  totalPages: number;
  buildUrl: (page: number) => string;
}

export default function AdminPagination({ page, totalPages, buildUrl }: Props) {
  if (totalPages <= 1) return null;

  const pages: (number | '...')[] = [];
  if (totalPages <= 8) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 4) pages.push('...');
    const start = Math.max(2, page - 2);
    const end = Math.min(totalPages - 1, page + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    if (page < totalPages - 3) pages.push('...');
    pages.push(totalPages);
  }

  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    minWidth: 34, height: 34, padding: '0 10px',
    borderRadius: 7, fontSize: 13, fontWeight: 600,
    border: '1.5px solid #e0e0e0', background: '#fff', color: '#555',
    textDecoration: 'none',
  };

  const active: React.CSSProperties = {
    ...base, background: '#64e3a1', color: '#fff', border: '1.5px solid #64e3a1',
  };

  const disabled: React.CSSProperties = {
    ...base, color: '#ccc', border: '1.5px solid #eee', pointerEvents: 'none',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 5, marginTop: 20 }}>
      {page === 1 ? (
        <span style={disabled}>‹ Prev</span>
      ) : (
        <Link href={buildUrl(page - 1)} style={base}>‹ Prev</Link>
      )}

      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} style={{ ...base, border: 'none', background: 'none', color: '#aaa', pointerEvents: 'none' }}>…</span>
        ) : (
          <Link key={p} href={buildUrl(p as number)} style={p === page ? active : base}>{p}</Link>
        )
      )}

      {page === totalPages ? (
        <span style={disabled}>NEXT »</span>
      ) : (
        <Link href={buildUrl(page + 1)} style={{ ...base, fontWeight: 800 }}>NEXT »</Link>
      )}
    </div>
  );
}
