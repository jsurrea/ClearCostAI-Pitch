import logoUrl from '../../newlogo.png'

/**
 * Logo: SVG icon + "ClearCost AI" text on one line.
 * height = icon height in px. Text size scales with it.
 * dark = white text (for dark backgrounds).
 */
export default function Logo({ height = 52, dark = false }) {
  const textColor = dark ? '#ffffff' : '#111827'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <img
        src={logoUrl}
        height={height}
        width={height}
        style={{
          flexShrink: 0,
          display: 'block',
          borderRadius: '50%',
          objectFit: 'cover',
        }}
        alt="ClearCost AI logo"
      />
      <span style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontWeight: 600,
        fontSize: height * 0.58,
        color: textColor,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        letterSpacing: '-0.3px',
      }}>
        ClearCost{' '}
        <span style={{ color: '#4AADE8' }}>AI</span>
      </span>
    </div>
  )
}
