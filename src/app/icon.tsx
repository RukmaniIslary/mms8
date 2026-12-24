import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: 'linear-gradient(135deg, #64e3a1 0%, #3ecf82 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Lock shackle */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0,
        }}>
          <div style={{
            width: 10,
            height: 7,
            borderRadius: '5px 5px 0 0',
            border: '2px solid white',
            borderBottom: 'none',
            marginBottom: -1,
          }} />
          <div style={{
            width: 14,
            height: 10,
            borderRadius: 3,
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{ width: 3, height: 5, background: '#3ecf82', borderRadius: 1 }} />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
