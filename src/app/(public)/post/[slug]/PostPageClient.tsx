'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PostGrid from '@/components/posts/PostGrid';
import { formatDate } from '@/lib/utils/date';
import ReportModal from '@/components/posts/ReportModal';

interface Post {
  id: string;
  title: string;
  slug: string;
  shortId: string;
  description: string | null;
  thumbnailUrl: string;
  externalUrl: string;
  views: number;
  clicks: number;
  displayViews: number;
  isFeatured: boolean;
  publishedAt: string | null;
  createdAt: string;
  category: { id: string; name: string; slug: string };
  tags: Array<{ tag: { id: string; name: string; slug: string } }>;
}

interface RelatedPost {
  id: string;
  title: string;
  slug: string;
  thumbnailUrl: string;
  views: number;
  displayViews: number;
  isFeatured: boolean;
  publishedAt: string | null;
  createdAt: string;
  category: { name: string; slug: string };
}

// Detect embeddable URLs and return an iframe src
function getEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace('www.', '');

    // LuluStream family — luluvdo.com, lulustream.com, lplaygo.com, or any new domain
    // Detect by trying /e/ path pattern — works for any LuluStream-based host
    if (
      host.includes('luluvdo') || host.includes('lulustream') ||
      host.includes('lplaygo') || host.includes('lulu')
    ) {
      if (u.pathname.startsWith('/e/')) return url;
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://${host}/e/${id}`;
    }

    // Generic fallback: if the URL path has a single segment (file ID style),
    // try wrapping it in /e/ — works for most LuluStream clones
    const pathParts = u.pathname.split('/').filter(Boolean);
    if (pathParts.length === 1 && /^[a-z0-9]{8,}$/i.test(pathParts[0])) {
      return `https://${host}/e/${pathParts[0]}`;
    }

    // Streamtape: streamtape.com/v/xxxx → streamtape.com/e/xxxx
    if (host === 'streamtape.com' || host === 'streamtape.to') {
      if (u.pathname.startsWith('/e/')) return url;
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://streamtape.com/e/${id}/`;
    }

    // Mixdrop: mixdrop.ag/f/xxxx → mixdrop.ag/e/xxxx
    if (host.includes('mixdrop')) {
      if (u.pathname.startsWith('/e/')) return url;
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://mixdrop.ag/e/${id}`;
    }

    // Doodstream: dood.watch/d/xxxx → dood.watch/e/xxxx
    if (host.includes('dood') || host === 'ds2play.com') {
      if (u.pathname.startsWith('/e/')) return url;
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id) return `${u.origin}/e/${id}`;
    }

    // Filemoon: filemoon.sx/e/xxxx
    if (host.includes('filemoon') || host.includes('moonfiles')) {
      if (u.pathname.startsWith('/e/')) return url;
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://filemoon.sx/e/${id}`;
    }

    // Voe: voe.sx/e/xxxx
    if (host === 'voe.sx') {
      if (u.pathname.startsWith('/e/')) return url;
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://voe.sx/e/${id}`;
    }

    // If the URL already looks like an embed (has /e/ in path)
    if (u.pathname.startsWith('/e/')) return url;

    return null;
  } catch {
    return null;
  }
}

function ShareButtons({ url, shortId }: { url: string; shortId: string }) {
  const [copied, setCopied] = useState(false);

  function copyLink() {
    // Build short URL from current origin + /p/shortId
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const shortUrl = `${origin}/p/${shortId}`;
    navigator.clipboard.writeText(shortUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 20 }}>
      <span style={{ fontSize: 13, fontWeight: 700, color: '#888' }}>Share:</span>
      <button onClick={copyLink}
        style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 16px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: copied ? '#64e3a1' : '#f4fdf8', color: copied ? '#0d2a1a' : '#555', border: '1.5px solid #d4edd9' }}>
        {copied ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Copied!
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            Copy Link
          </>
        )}
      </button>
    </div>
  );
}

export default function PostPageClient({ post, related }: { post: Post; related: RelatedPost[] }) {
  const [reportOpen, setReportOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageUrl, setPageUrl] = useState('');

  useEffect(() => {
    setPageUrl(window.location.href);
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'view', postId: post.id }),
    }).catch(() => {});
  }, [post.id]);

  async function handleVisit() {
    setLoading(true);
    try {
      const res = await fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'click', postId: post.id }),
      });
      const data = await res.json();
      window.open(data.redirectUrl || post.externalUrl, '_blank', 'noopener,noreferrer');
    } catch {
      window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setLoading(false);
    }
  }

  const date = post.publishedAt || post.createdAt;
  const embedUrl = getEmbedUrl(post.externalUrl);

  return (
    <div style={{ background: '#f4fdf8', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 16px 60px' }}>

        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#999', marginBottom: 20, flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: '#1a9f5a', fontWeight: 600 }}>Home</Link>
          <span>›</span>
          <Link href={`/category/${post.category.slug}`} style={{ color: '#1a9f5a', fontWeight: 600 }}>{post.category.name}</Link>
          <span>›</span>
          <span style={{ color: '#666' }}>{post.title.substring(0, 55)}{post.title.length > 55 ? '…' : ''}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }}>

          {/* Main card */}
          <div style={{ background: '#fff', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 20px rgba(100,227,161,.10)', border: '1.5px solid #d4edd9' }}>

            {/* Video / Thumbnail area */}
            <div style={{ background: '#e8f8f0', position: 'relative' }}>
              {embedUrl ? (
                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                  <iframe src={embedUrl} allowFullScreen scrolling="no" frameBorder="0"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                    allow="autoplay; fullscreen" />
                </div>
              ) : (
                <div style={{ position: 'relative', cursor: 'pointer' }} onClick={handleVisit}>
                  <img src={post.thumbnailUrl} alt={post.title}
                    style={{ width: '100%', maxHeight: 540, objectFit: 'contain', display: 'block', background: '#e8f8f0' }}
                    onError={e => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect fill='%23e8f8f0' width='800' height='450'/%3E%3Ctext fill='%2364e3a1' font-family='sans-serif' font-size='18' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3EClick to Watch%3C/text%3E%3C/svg%3E"; }}
                  />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.2)', transition: 'background .2s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.38)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.2)'; }}>
                    <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #64e3a1, #3ecf82)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(100,227,161,.5)', transition: 'transform .2s' }}>
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="#0d2a1a" style={{ marginLeft: 4 }}>
                        <polygon points="5,3 19,12 5,21"/>
                      </svg>
                    </div>
                  </div>
                  {loading && (
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: '#fff', fontSize: 16, fontWeight: 600 }}>Loading…</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ padding: '24px 28px 32px' }}>

              {/* Category pill + Featured badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                <Link href={`/category/${post.category.slug}`}
                  style={{ display: 'inline-block', background: '#edfaf4', color: '#1a9f5a', fontSize: 12, fontWeight: 700, padding: '4px 13px', borderRadius: 20, textDecoration: 'none', border: '1px solid #d4edd9' }}>
                  {post.category.name}
                </Link>
                {post.isFeatured && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#edfaf4', color: '#1a9f5a', fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 20, border: '1px solid #d4edd9' }}>
                    ⭐ Featured
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 style={{ fontSize: 'clamp(18px, 2.8vw, 26px)', fontWeight: 900, color: '#111', marginBottom: 16, lineHeight: 1.3 }}>
                {post.title}
              </h1>

              {/* Stats bar */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 13, color: '#888', marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #e8f8f0' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  {post.displayViews.toLocaleString()} views
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  {formatDate(date)}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  {post.clicks.toLocaleString()} plays
                </span>
              </div>

              {/* Watch button (no embed) */}
              {!embedUrl && (
                <div style={{ background: 'linear-gradient(135deg, #edfaf4, #d4f5e4)', borderRadius: 16, padding: '24px 20px', textAlign: 'center', marginBottom: 24, border: '1.5px solid #b8edd0' }}>
                  <p style={{ color: '#1a9f5a', fontSize: 14, marginBottom: 16, fontWeight: 600 }}>Click to watch the full video</p>
                  <button onClick={handleVisit} disabled={loading}
                    style={{ background: 'linear-gradient(135deg, #64e3a1, #3ecf82)', color: '#0d2a1a', border: 'none', borderRadius: 50, padding: '16px 48px', fontSize: 20, fontWeight: 900, cursor: 'pointer', letterSpacing: 0.5, display: 'inline-flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 24px rgba(100,227,161,.4)' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
                    <span style={{ width: 36, height: 36, background: 'rgba(13,42,26,0.12)', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#0d2a1a"><polygon points="5,3 19,12 5,21"/></svg>
                    </span>
                    {loading ? 'Opening…' : 'Watch Full Video'}
                  </button>
                  <p style={{ color: '#7aad90', fontSize: 12, marginTop: 10 }}>Opens in a new tab • Free</p>
                </div>
              )}

              {/* Description */}
              {post.description && (
                <div style={{ background: '#f4fdf8', borderRadius: 12, padding: '18px 20px', marginBottom: 20, borderLeft: '4px solid #64e3a1' }}>
                  <h3 style={{ fontSize: 12, fontWeight: 700, color: '#3ecf82', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Description</h3>
                  <p style={{ fontSize: 14, color: '#444', lineHeight: 1.75, margin: 0 }}>{post.description}</p>
                </div>
              )}

              {/* Tags */}
              {post.tags.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <h3 style={{ fontSize: 12, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Tags</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                    {post.tags.map(({ tag }) => (
                      <Link key={tag.id} href={`/search?q=${encodeURIComponent(tag.name)}`}
                        style={{ padding: '5px 13px', borderRadius: 20, background: '#edfaf4', color: '#1a9f5a', fontSize: 13, fontWeight: 600, textDecoration: 'none', border: '1px solid #d4edd9' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#64e3a1'; e.currentTarget.style.color = '#0d2a1a'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = '#edfaf4'; e.currentTarget.style.color = '#1a9f5a'; }}>
                        #{tag.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Share buttons */}
              {pageUrl && <ShareButtons url={pageUrl} shortId={post.shortId} />}

              {/* Bottom action bar */}
              <div style={{ display: 'flex', gap: 10, paddingTop: 20, marginTop: 20, borderTop: '1px solid #e8f8f0', flexWrap: 'wrap' }}>
                <button onClick={handleVisit} disabled={loading}
                  style={{ flex: 1, minWidth: 160, background: 'linear-gradient(135deg, #64e3a1, #3ecf82)', color: '#0d2a1a', border: 'none', borderRadius: 10, padding: '12px 20px', fontSize: 15, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 14px rgba(100,227,161,.3)' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#0d2a1a"><polygon points="5,3 19,12 5,21"/></svg>
                  {loading ? 'Opening…' : 'Watch Full Video'}
                </button>
                <button onClick={() => setReportOpen(true)}
                  style={{ padding: '12px 18px', borderRadius: 10, border: '1.5px solid #d4edd9', background: '#fff', color: '#888', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>
                  🚩 Report
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <div style={{ marginTop: 44 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 4, height: 24, background: '#64e3a1', borderRadius: 2 }} />
              <h2 style={{ fontSize: 20, fontWeight: 900, color: '#111' }}>More Like This</h2>
              <Link href={`/category/${post.category.slug}`}
                style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 700, color: '#1a9f5a', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                View all in {post.category.name}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </Link>
            </div>
            <PostGrid posts={related} columns={4} />
          </div>
        )}

      </div>

      {reportOpen && <ReportModal postId={post.id} onClose={() => setReportOpen(false)} />}
    </div>
  );
}
