import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Muhammad Ayan Khan - Backend Software Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0a0a0c 0%, #121216 45%, #0a0a0c 100%)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(79, 209, 139, 0.14) 0%, transparent 70%)',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '20px',
          }}
        >
          <span
            style={{
              fontSize: '20px',
              color: '#4fd18b',
              fontWeight: 600,
            }}
          >
            Software Engineer
          </span>
        </div>

        <div
          style={{
            fontSize: '70px',
            fontWeight: 700,
            color: '#f4f4f6',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            marginBottom: '24px',
            display: 'flex',
          }}
        >
          Muhammad Ayan Khan
        </div>

        <div
          style={{
            fontSize: '23px',
            color: '#a1a1aa',
            maxWidth: '780px',
            lineHeight: 1.5,
            display: 'flex',
          }}
        >
          Java, Spring Boot, Groovy/Grails, and SOAP/REST backend services, with Flutter mobile and applied ML experience. Open to remote roles (PKT, UTC+5).
        </div>

        <div
          style={{
            display: 'flex',
            gap: '12px',
            marginTop: '40px',
            flexWrap: 'wrap',
          }}
        >
          {['Java 21', 'Spring Boot', 'Groovy / Grails', 'SOAP / REST', 'MySQL', 'Flutter'].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#d4d4d8',
                  fontSize: '15px',
                  fontWeight: 500,
                  display: 'flex',
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, transparent, #4fd18b, transparent)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            bottom: '30px',
            right: '80px',
            fontSize: '15px',
            color: '#94949f',
            fontWeight: 500,
            display: 'flex',
          }}
        >
          muhammad-ayan-khan.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
