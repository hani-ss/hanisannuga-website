import { ImageResponse } from 'next/og'

export const alt = 'Hani Sannuga — Computer Science Student | AI & Software Engineering'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0f1012',
          color: '#f4f4f2',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, color: '#9a9a96' }}>
          <div
            style={{
              display: 'flex',
              width: 56,
              height: 56,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
              background: '#f4f4f2',
              color: '#0f1012',
              fontWeight: 700,
            }}
          >
            HS
          </div>
          University of Nottingham · Class of 2027
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4 }}>Hani Sannuga</div>
          <div style={{ fontSize: 40, color: '#b8b8b4' }}>Computer Science Student | AI & Software Engineering</div>
        </div>
      </div>
    ),
    size,
  )
}
