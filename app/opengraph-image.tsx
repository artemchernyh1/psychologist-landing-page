import { ImageResponse } from 'next/og'
import { therapist } from '@/content/therapist'

export const runtime = 'edge'
export const alt = therapist.name
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#FFFCF8',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '80px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p
            style={{
              fontSize: '32px',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: '#B08968',
              margin: 0,
            }}
          >
            {therapist.role}
          </p>
          <h1
            style={{
              fontSize: '120px',
              fontFamily: 'serif',
              fontWeight: 400,
              color: '#1A1815',
              lineHeight: 1,
              letterSpacing: '-0.02em',
              margin: 0,
              maxWidth: '900px',
            }}
          >
            {therapist.name}
          </h1>
          <p
            style={{
              fontSize: '40px',
              color: '#4A453F',
              marginTop: '40px',
              maxWidth: '800px',
              lineHeight: 1.4,
            }}
          >
            {therapist.hero.description}
          </p>
        </div>
        
        {/* Decorative elements */}
        <div
          style={{
            position: 'absolute',
            bottom: '80px',
            left: '80px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', gap: '24px' }}>
            <span style={{ fontSize: '32px', color: '#1A1815' }}>Онлайн и Очно</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
