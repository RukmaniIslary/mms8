'use client';

import { useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

function buildUrl(pathname: string, searchParams: URLSearchParams, page: number) {
  const params = new URLSearchParams(searchParams.toString());
  params.set('page', String(page));
  return `${pathname}?${params.toString()}`;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  // Build page number list: always show 1–6 then NEXT, or smart window
  const pages: (number | '...')[] = [];
  if (totalPages <= 8) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 4) pages.push('...');
    const start = Math.max(2, currentPage - 2);
    const end = Math.min(totalPages - 1, currentPage + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    if (currentPage < totalPages - 3) pages.push('...');
    pages.push(totalPages);
  }

  const btnBase: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    minWidth: 36, height: 36, padding: '0 10px',
    borderRadius: 6, fontSize: 13, fontWeight: 700,
    border: '1.5px solid #e0e0e0', background: '#fff', color: '#444',
    textDecoration: 'none', cursor: 'pointer',
    transition: 'all .15s',
  };

  const activeBtn: React.CSSProperties = {
    ...btnBase,
    background: '#e50935', color: '#fff', border: '1.5px solid #e50935',
  };

  const disabledBtn: React.CSSProperties = {
    ...btnBase,
    color: '#ccc', border: '1.5px solid #eee', pointerEvents: 'none', cursor: 'default',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 5, marginTop: 36 }}>
      {/* Prev */}
      {currentPage === 1 ? (
        <span style={disabledBtn}>‹ Prev</span>
      ) : (
        <Link href={buildUrl(pathname, searchParams, currentPage - 1)} style={btnBase}>‹ Prev</Link>
      )}

      {/* Page numbers */}
      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} style={{ ...btnBase, border: 'none', background: 'none', color: '#aaa', cursor: 'default' }}>…</span>
        ) : (
          <Link
            key={p}
            href={buildUrl(pathname, searchParams, p as number)}
            style={p === currentPage ? activeBtn : btnBase}
          >
            {p}
          </Link>
        )
      )}

      {/* Next */}
      {currentPage === totalPages ? (
        <span style={disabledBtn}>Next ›</span>
      ) : (
        <Link href={buildUrl(pathname, searchParams, currentPage + 1)} style={{ ...btnBase, fontWeight: 800 }}>
          NEXT <span style={{ fontSize: 15 }}>»</span>
        </Link>
      )}
    </div>
  );
}
