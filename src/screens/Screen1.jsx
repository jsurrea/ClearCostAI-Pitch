import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Globe from 'react-globe.gl'
import ScaleToFit from '../components/ScaleToFit'
import Logo from '../components/Logo'

const GREEN_DOTS = [
  // North America
  { lat: 40.71, lng: -74.01 }, { lat: 34.05, lng: -118.24 }, { lat: 41.88, lng: -87.63 },
  { lat: 29.76, lng: -95.37 }, { lat: 33.75, lng: -84.39 }, { lat: 47.61, lng: -122.33 },
  { lat: 45.50, lng: -73.57 }, { lat: 19.43, lng: -99.13 }, { lat: 14.64, lng: -90.51 },
  { lat: 9.93, lng: -84.08 }, { lat: 49.25, lng: -123.1 }, { lat: 43.65, lng: -79.38 },
  // South America
  { lat: -23.55, lng: -46.63 }, { lat: -34.60, lng: -58.38 }, { lat: -12.05, lng: -77.03 },
  { lat: -0.23, lng: -78.52 }, { lat: 10.48, lng: -66.88 }, { lat: -16.50, lng: -68.15 },
  { lat: -33.46, lng: -70.65 }, { lat: -25.30, lng: -57.63 }, { lat: -3.10, lng: -60.02 },
  { lat: -1.46, lng: -48.50 }, { lat: -8.05, lng: -34.88 }, { lat: -15.78, lng: -47.93 },
  // Europe
  { lat: 51.51, lng: -0.13 }, { lat: 48.85, lng: 2.35 }, { lat: 52.52, lng: 13.40 },
  { lat: 41.90, lng: 12.48 }, { lat: 40.42, lng: -3.70 }, { lat: 59.91, lng: 10.75 },
  { lat: 55.75, lng: 37.62 }, { lat: 50.45, lng: 30.52 }, { lat: 52.23, lng: 21.01 },
  { lat: 47.50, lng: 19.04 }, { lat: 45.46, lng: 9.19 }, { lat: 38.72, lng: -9.14 },
  { lat: 53.33, lng: -6.25 }, { lat: 48.21, lng: 16.37 }, { lat: 50.08, lng: 14.44 },
  // Africa
  { lat: -33.93, lng: 18.42 }, { lat: -26.20, lng: 28.04 }, { lat: -1.29, lng: 36.82 },
  { lat: 6.37, lng: 3.38 }, { lat: 33.59, lng: -7.62 }, { lat: 36.74, lng: 3.06 },
  { lat: -4.32, lng: 15.32 }, { lat: 14.69, lng: -17.44 }, { lat: -18.91, lng: 47.54 },
  // Middle East & Asia
  { lat: 25.20, lng: 55.27 }, { lat: 24.69, lng: 46.72 }, { lat: 41.01, lng: 28.95 },
  { lat: 28.61, lng: 77.21 }, { lat: 19.08, lng: 72.88 }, { lat: 31.23, lng: 121.47 },
  { lat: 39.91, lng: 116.39 }, { lat: 35.69, lng: 139.69 }, { lat: 37.57, lng: 126.98 },
  { lat: 1.35, lng: 103.82 }, { lat: 13.75, lng: 100.52 }, { lat: 3.14, lng: 101.69 },
  { lat: 22.33, lng: 114.17 }, { lat: 23.73, lng: 90.40 }, { lat: 33.34, lng: 44.40 },
  // Oceania
  { lat: -33.87, lng: 151.21 }, { lat: -37.81, lng: 144.96 }, { lat: -36.87, lng: 174.76 },
  { lat: -27.47, lng: 153.03 },
]

const AMBER_DOTS = [
  { lat: -11.22, lng: -69.33 }, { lat: 21.03, lng: -86.88 }, { lat: 9.06, lng: 7.50 },
  { lat: -26.0, lng: 28.1 }, { lat: 38.72, lng: -9.14 }, { lat: 15.55, lng: 32.53 },
  { lat: -17.73, lng: -63.60 }, { lat: 4.36, lng: 18.56 }, { lat: 6.80, lng: -5.28 },
  { lat: 34.52, lng: 69.18 },
]

const COLOMBIA = { lat: 4.71, lng: -74.07 }

const NAV_TABS = ['Global Monitor', 'Contract Analysis', 'Reports', 'Anonymous Tip']

export default function Screen1() {
  const globeRef = useRef(null)
  const [alertCount, setAlertCount] = useState(142)
  const [showRedDot, setShowRedDot] = useState(false)
  const [showPanel, setShowPanel] = useState(false)
  const [activeTab, setActiveTab] = useState(false)
  const timers = useRef([])

  const addTimer = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay)
    timers.current.push(id)
    return id
  }, [])

  useEffect(() => {
    const globe = globeRef.current
    if (!globe) return

    globe.pointOfView({ lat: 2, lng: -62, altitude: 1.8 }, 0)

    // Sharper canvas rendering
    const setDPR = () => {
      const r = globe.renderer?.()
      if (r) r.setPixelRatio(Math.min(window.devicePixelRatio * 1.5, 3))
    }
    setDPR()
    addTimer(setDPR, 600)

    addTimer(() => {
      setShowRedDot(true)
      setAlertCount(143)
    }, 3000)

    addTimer(() => {
      setActiveTab(true)
      globe.pointOfView({ lat: 4.71, lng: -74.07, altitude: 0.5 }, 1800)
    }, 3500)

    addTimer(() => {
      setShowPanel(true)
    }, 5200)

    return () => timers.current.forEach(clearTimeout)
  }, [addTimer])

  // FIX 1: pointAltitude={0} → flat circles on surface, no cylinder stretching on zoom
  const allDots = [
    ...GREEN_DOTS.map(d => ({ ...d, color: '#10B981', size: 0.36 })),
    ...AMBER_DOTS.map(d => ({ ...d, color: '#D97706', size: 0.42 })),
    // Red dot stays in pointsData so it's on the globe surface, always aligned
    ...(showRedDot ? [{ ...COLOMBIA, color: '#DC2626', size: 0.85 }] : []),
  ]

  // FIX 2 & 3: Ripple rings rendered by Globe at exact lat/lng — always visible, never misaligned
  const ringsData = showRedDot ? [COLOMBIA] : []

  return (
    <ScaleToFit bg="#0a0e1a">
      <div style={{ width: 1920, height: 1080, position: 'relative', background: '#0a0e1a', overflow: 'hidden' }}>

        {/* Globe */}
        <motion.div
          style={{ position: 'absolute', inset: 0 }}
          animate={{ right: showPanel ? '35%' : 0 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
        >
          <Globe
            ref={globeRef}
            width={1920}
            height={1080}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
            backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
            // FIX 1: altitude=0 → flat dots, no distortion during zoom
            pointsData={allDots}
            pointColor="color"
            pointRadius="size"
            pointAltitude={0}
            pointResolution={16}
            // FIX 2+3: Globe-native rings at exact Colombia coordinates
            ringsData={ringsData}
            ringColor={() => 'rgba(255,40,40,1)'}
            ringMaxRadius={7}
            ringPropagationSpeed={3}
            ringRepeatPeriod={700}
            ringAltitude={0.002}
            atmosphereColor="#2a6fbf"
            atmosphereAltitude={0.18}
            enablePointerInteraction={false}
          />
        </motion.div>

        {/* ── Top bar ──────────────────────────────────────────────────────────
            FIX 4: 3-column grid. Nav tabs are ALWAYS in the DOM (no AnimatePresence),
            just opacity 0→1. This means the layout never reflows → no violent shift.
        ──────────────────────────────────────────────────────────────────────── */}
        <div style={{
          position: 'absolute', top: 0, left: 'var(--safe-x)', right: 'var(--safe-x)', height: 80,
          background: 'rgba(10,14,26,0.82)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'grid',
          gridTemplateColumns: '320px 1fr 580px',
          alignItems: 'center',
          padding: '0 42px',
          zIndex: 60,
          gap: 0,
        }}>
          {/* Col 1: Logo */}
          <div>
            <Logo height={52} dark />
          </div>

          {/* Col 2: Stats — centered, never moves */}
          <div style={{ display: 'flex', gap: 48, alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 17, color: '#10B981', fontWeight: 500, whiteSpace: 'nowrap' }}>
              $2.3B in contracts monitored today
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 21, color: '#DC2626', fontWeight: 600, whiteSpace: 'nowrap' }}>
              <motion.span
                key={alertCount}
                initial={{ scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {alertCount}
              </motion.span>
              {' '}alerts active
            </div>
          </div>

          {/* Col 3: Nav tabs — always in DOM, opacity fades in smoothly */}
          <motion.div
            animate={{ opacity: activeTab ? 1 : 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ display: 'flex', gap: 32, justifyContent: 'flex-end', alignItems: 'center' }}
          >
            {NAV_TABS.map(tab => (
              <span key={tab} style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                fontWeight: tab === 'Global Monitor' ? 600 : 400,
                color: tab === 'Global Monitor' ? '#059669' : 'rgba(255,255,255,0.55)',
                paddingBottom: 4,
                borderBottom: tab === 'Global Monitor' ? '2px solid #059669' : '2px solid transparent',
                cursor: 'default',
                whiteSpace: 'nowrap',
              }}>
                {tab}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Alert detail panel */}
        <AnimatePresence>
          {showPanel && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute', right: 'var(--safe-x)', top: 80, bottom: 0, width: '32%',
                background: '#ffffff',
                borderLeft: '5px solid #DC2626',
                padding: '38px 36px',
                display: 'flex', flexDirection: 'column', gap: 26,
                overflowY: 'auto',
                zIndex: 50,
              }}
            >
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 22px', background: '#FEF2F2', borderRadius: 14, border: '1px solid #FECACA' }}>
                  <span style={{ fontSize: 28 }}>⚠️</span>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 20, color: '#DC2626' }}>
                    ALERT — Overpricing detected
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <div style={{ fontFamily: 'Inter', color: '#9CA3AF', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>Entity</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 22, color: '#111827' }}>Ministry of Education — Colombia</div>
                <div style={{ fontFamily: 'Inter', color: '#6B7280', fontSize: 16, marginTop: 6 }}>Contract: 1,000 laptops</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: '#FEF2F2', borderRadius: 10 }}>
                  <span style={{ fontFamily: 'Inter', color: '#6B7280', fontSize: 15 }}>Invoiced price</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, fontSize: 24, color: '#DC2626' }}>$1,500 /unit</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: '#F0FDF4', borderRadius: 10 }}>
                  <span style={{ fontFamily: 'Inter', color: '#6B7280', fontSize: 15 }}>Market reference</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, fontSize: 24, color: '#059669' }}>$487 /unit</span>
                </div>
                <div style={{ fontFamily: 'Inter', color: '#9CA3AF', fontSize: 13, paddingLeft: 4 }}>Source: 3 verified suppliers</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                <div style={{ padding: '28px', background: '#FEF2F2', borderRadius: 14, border: '1px solid #FECACA', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Inter', color: '#9CA3AF', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 }}>Overpricing</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 64, color: '#DC2626', lineHeight: 1 }}>+208%</div>
                  <div style={{ marginTop: 18, fontFamily: 'Inter', color: '#9CA3AF', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>Total overspend</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 32, color: '#DC2626', marginTop: 6 }}>$1,013,000</div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', background: '#F9FAFB', borderRadius: 10, border: '1px solid #E5E7EB' }}>
                  <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#DC2626', animation: 'blink 1.4s ease-in-out infinite', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: 17, color: '#111827' }}>Flagged for review</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.25; }
          }
        `}</style>
      </div>
    </ScaleToFit>
  )
}
