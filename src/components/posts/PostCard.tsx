'use client';

import Link from 'next/link';
import { formatDistanceToNow } from '@/lib/utils/date';

interface Props {
  post: {
    id: string; title: string; slug: string; thumbnailUrl: string;
    views: number; displayViews: number; isFeatured: boolean;
    publishedAt: Date | string | null; createdAt: Date | string;
    category: { name: string; slug: string };
  };
}

function formatViews(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

export default function PostCard({ post }: Props) {
  const date = post.publishedAt || post.createdAt;

  return (
    <Link href={`/post/${post.slug}`} className="post-card" style={{ textDecoration: 'none', display: 'block' }}>

      {/* Thumbnail */}
      <div style={{ position: 'relative', background: '#e8f8f0', overflow: 'hidden' }}>
        <img
          src={post.thumbnailUrl}
          alt={post.title}
          loading="lazy"
          style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block', transition: 'transform .3s' }}
          onError={e => {
            (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23e8f8f0' width='400' height='300'/%3E%3Ctext fill='%2364e3a1' font-family='sans-serif' font-size='13' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E";
          }}
        />

        {/* Category pill */}
        <span style={{
          position: 'absolute', bottom: 8, left: 8, zIndex: 2,
          background: 'rgba(13,42,26,0.78)', backdropFilter: 'blur(4px)',
          color: '#64e3a1', fontSize: 10, fontWeight: 700,
          padding: '3px 9px', borderRadius: 25,
          letterSpacing: 0.3, maxWidth: '65%',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {post.category.name}
        </span>

        {/* View count badge */}
        <span style={{
          position: 'absolute', bottom: 8, right: 8, zIndex: 2,
          background: 'rgba(13,42,26,0.78)', backdropFilter: 'blur(4px)',
          color: '#64e3a1', fontSize: 10, fontWeight: 700,
          padding: '3px 8px', borderRadius: 25,
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          {formatViews(post.displayViews)}
        </span>

        {/* Featured badge */}
        {post.isFeatured && (
          <span style={{
            position: 'absolute', top: 8, left: 8, zIndex: 2,
            background: 'linear-gradient(135deg, #64e3a1, #3ecf82)',
            color: '#0d2a1a', fontSize: 10, fontWeight: 800,
            padding: '3px 9px', borderRadius: 25, letterSpacing: 0.5,
          }}>
            ⭐ Featured
          </span>
        )}

        {/* Play icon overlay */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0)', transition: 'background .2s',
        }} className="card-overlay">
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(100,227,161,0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0, transition: 'opacity .2s, transform .2s',
            transform: 'scale(0.8)',
          }} className="card-play">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#0d2a1a" style={{ marginLeft: 2 }}>
              <polygon points="5,3 19,12 5,21"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px 12px' }}>
        <h3 style={{
          fontSize: 13, fontWeight: 700, color: '#111',
          lineHeight: 1.45, margin: '0 0 6px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {post.title}
        </h3>
        <div style={{ fontSize: 11, color: '#aaa' }}>
          {formatDistanceToNow(new Date(date))}
        </div>
      </div>

      <style>{`
        .post-card:hover .card-overlay { background: rgba(0,0,0,0.2) !important; }
        .post-card:hover .card-play { opacity: 1 !important; transform: scale(1) !important; }
        .post-card:hover img { transform: scale(1.04); }
      `}</style>
    </Link>
  );
}
