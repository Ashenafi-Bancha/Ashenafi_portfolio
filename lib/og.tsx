import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: near-black, oversized type, blue accent. */
export function renderOgImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'radial-gradient(circle at 80% 20%, rgba(59,130,246,0.35), transparent 45%), #0a0a0b',
          color: '#f4f4f5',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 24, color: '#a1a1aa', letterSpacing: 4, textTransform: 'uppercase' }}>
          <span>{eyebrow}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 14, height: 14, borderRadius: 999, background: '#3b82f6' }} />
            Addis Ababa
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: title.length > 24 ? 84 : 120, fontWeight: 600, letterSpacing: -5, lineHeight: 0.95 }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 32, color: '#a1a1aa', maxWidth: 950 }}>{subtitle}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#71717a' }}>
          <span>Ashenafi Bancha Bassa</span>
          <span>Full-Stack Software Engineer · Wolaita Translator</span>
        </div>
      </div>
    ),
    ogSize
  );
}
