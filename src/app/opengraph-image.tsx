import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'MMS – Trending Adult Media Directory';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0d2a1a 0%, #0f3d24 50%, #0d2a1a 100%)',
          position: 'relative',
        }}
      >
        {/* Background grid pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(100,227,161,0.15) 1px, transparent 0)',
          backgroundSize: '48px 48px',
          display: 'flex',
        }} />

        {/* Glow */}
        <div style={{
          position: 'absolute',
          width: 600, height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(100,227,161,0.3) 0%, transparent 70%)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
        }} />

        {/* Logo text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, zIndex: 1 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: 'linear-gradient(135deg, #64e3a1, #3ecf82)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 36, fontWeight: 900, color: '#fff',
          }}>M</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 64, fontWeight: 900, color: '#fff', lineHeight: 1, display: 'flex' }}>
              <span style={{ color: '#64e3a1' }}>MMS</span>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div style={{
          fontSize: 28, color: 'rgba(255,255,255,0.7)',
          fontWeight: 500, zIndex: 1, letterSpacing: 1,
          display: 'flex',
        }}>
          Trending Adult Media Directory
        </div>

        {/* Bottom tag */}
        <div style={{
          position: 'absolute', bottom: 40,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            padding: '8px 24px', borderRadius: 50,
            border: '1.5px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.5)', fontSize: 18,
            display: 'flex',
          }}>
            18+ Adults Only
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
