import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScaleToFit from '../components/ScaleToFit'
import Logo from '../components/Logo'

// ─── Agent node ────────────────────────────────────────────────────────────────
// Icon circle is placed with left = x-R, top = y-R so center is EXACTLY (x, y).
// Label is placed separately below. Glow rings use top/left 50% + translate(-50%,-50%)
// inside the 80×80 icon box → always concentric.

const AGENT_SIZE = 80
const AGENT_RADIUS = AGENT_SIZE / 2
const AGENT_RING_SIZE = 124
const AGENT_RING_RADIUS = AGENT_RING_SIZE / 2

function edgePoint(cx, cy, tx, ty, r = AGENT_RADIUS) {
  const dx = tx - cx
  const dy = ty - cy
  const len = Math.hypot(dx, dy) || 1
  return {
    x: cx + (dx / len) * r,
    y: cy + (dy / len) * r,
  }
}

function AgentNode({ icon, label, color, visible, x, y }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 30 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.38, 0, 0.38] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                left: -AGENT_RING_RADIUS,
                top: -AGENT_RING_RADIUS,
                width: AGENT_RING_SIZE,
                height: AGENT_RING_SIZE,
                borderRadius: '50%',
                border: `2px solid ${color}`,
              }}
            />
            <motion.div
              animate={{ scale: [1, 1.85, 1], opacity: [0.18, 0, 0.18] }}
              transition={{ duration: 2.2, delay: 0.65, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                left: -AGENT_RING_RADIUS,
                top: -AGENT_RING_RADIUS,
                width: AGENT_RING_SIZE,
                height: AGENT_RING_SIZE,
                borderRadius: '50%',
                border: `1.5px solid ${color}`,
              }}
            />
            <div style={{
              position: 'absolute',
              left: -AGENT_RADIUS,
              top: -AGENT_RADIUS,
              width: AGENT_SIZE,
              height: AGENT_SIZE,
              borderRadius: '50%',
              background: `${color}18`,
              border: `3px solid ${color}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 22px ${color}55, 0 0 44px ${color}1a`,
            }}>
              <span style={{ fontSize: 34, lineHeight: '34px' }}>{icon}</span>
            </div>
          </motion.div>

          {/* ── Label: horizontally centered at x, below icon ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{
              position: 'absolute',
              left: x,
              top: y + AGENT_RADIUS + 12,
              transform: 'translateX(-50%)',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: 15,
              color: color,
              background: `${color}14`,
              padding: '5px 16px',
              borderRadius: 20,
              border: `1.5px solid ${color}44`,
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Particle path ─────────────────────────────────────────────────────────────

function ParticlePath({ id, d, color, visible }) {
  const N = 6
  return (
    <AnimatePresence>
      {visible && (
        <svg
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 20 }}
        >
          <motion.path
            id={`p-${id}`}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
            strokeDasharray="8 6"
            opacity={0.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
          {Array.from({ length: N }, (_, i) => (
            <circle key={i} r={5} fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }}>
              <animateMotion dur="2s" begin={`${i * 0.33}s`} repeatCount="indefinite">
                <mpath href={`#p-${id}`} />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur="2s" begin={`${i * 0.33}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </svg>
      )}
    </AnimatePresence>
  )
}

// ─── Step detail components ────────────────────────────────────────────────────

function ContractFiles() {
  const files = [
    { name: 'Contract_Terms.pdf',         size: '45 KB',  icon: '📄' },
    { name: 'Technical_Requirements.pdf', size: '128 KB', icon: '📋' },
    { name: 'Budget_Proposal.pdf',        size: '62 KB',  icon: '💰' },
    { name: 'Vendor_Specifications.pdf',  size: '93 KB',  icon: '🏭' },
    { name: 'Compliance_Checklist.pdf',   size: '31 KB',  icon: '✅' },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 8 }}>
      {files.map((f, i) => (
        <motion.div key={f.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07 }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px',
            background: 'rgba(59,130,246,0.07)', borderRadius: 7, border: '1px solid rgba(59,130,246,0.12)' }}>
          <span style={{ fontSize: 13 }}>{f.icon}</span>
          <span style={{ flex: 1, fontFamily: 'Inter', fontSize: 11, color: '#374151' }}>{f.name}</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#9CA3AF' }}>{f.size}</span>
        </motion.div>
      ))}
    </div>
  )
}

function MarketResults() {
  const results = [
    { store: 'Amazon',   color: '#E07B00', bg: '#FFF7ED', model: 'Dell Inspiron 15 3525',  price: '$469/unit' },
    { store: 'eBay',     color: '#0064D2', bg: '#EBF5FF', model: 'Lenovo IdeaPad 3i 15"',  price: '$412/unit' },
    { store: 'Newegg',   color: '#E3001B', bg: '#FFF0F0', model: 'HP Pavilion 15-eh2',     price: '$459/unit' },
    { store: 'Best Buy', color: '#003087', bg: '#EBF0FF', model: 'Acer Aspire 5 A515',     price: '$449/unit' },
    { store: 'Apple',    color: '#555555', bg: '#F5F5F5', model: 'MacBook Air (refurb)',    price: '$899/unit', excl: true },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 8 }}>
      {results.map((r, i) => (
        <motion.div key={r.store} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px',
            background: r.excl ? '#F9F9F9' : r.bg, borderRadius: 7,
            border: `1px solid ${r.color}28`, opacity: r.excl ? 0.5 : 1 }}>
          <div style={{ minWidth: 46, height: 18, borderRadius: 4, background: r.bg,
            border: `1px solid ${r.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 8, color: r.color }}>{r.store}</span>
          </div>
          <span style={{ flex: 1, fontFamily: 'Inter', fontSize: 11, color: '#374151' }}>{r.model}</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 600, color: r.excl ? '#9CA3AF' : '#059669' }}>{r.price}</span>
          {r.excl && <span style={{ fontSize: 9, color: '#9CA3AF', fontStyle: 'italic' }}>excl.</span>}
        </motion.div>
      ))}
    </div>
  )
}

function OptimalWindowDetail() {
  const lines = [
    { icon: '⏳', text: 'Estimating optimal acquisition window...' },
    { icon: '📊', text: 'Analyzing 24-month price history for this category' },
    { icon: '🎯', text: 'Black Friday pricing window detected — 6 days away' },
    { icon: '📉', text: 'Projected market dip: −32% from current rate' },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 8 }}>
      {lines.map((l, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12 }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px',
            background: 'rgba(245,158,11,0.07)', borderRadius: 7, border: '1px solid rgba(245,158,11,0.15)' }}>
          <span style={{ fontSize: 13 }}>{l.icon}</span>
          <span style={{ fontFamily: 'Inter', fontSize: 11, color: '#374151' }}>{l.text}</span>
        </motion.div>
      ))}
    </div>
  )
}

// ─── App inside MacBook ────────────────────────────────────────────────────────

const STEP_CONFIG = [
  { bg: '#EFF6FF', color: '#3B82F6', header: '✓ Contract received — validating structure...', Detail: ContractFiles },
  { bg: '#F5F3FF', color: '#8B5CF6', header: '✓ Market price found: $487/unit · 3 verified suppliers', Detail: MarketResults },
  { bg: '#FFFBEB', color: '#F59E0B', header: '✓ Optimal purchase window detected', Detail: OptimalWindowDetail },
]

function AppScreen({ step, contracted, showModal }) {
  return (
    <div style={{ width: '100%', height: '100%', background: '#F8FAFC', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ height: 48, background: '#fff', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
        <Logo height={28} dark={false} />
        <div style={{ display: 'flex', gap: 20 }}>
          {['Global Monitor', 'Contract Analysis', 'Reports', 'Anonymous Tip'].map(t => (
            <span key={t} style={{ fontSize: 12, color: t === 'Contract Analysis' ? '#059669' : '#9CA3AF', fontWeight: t === 'Contract Analysis' ? 600 : 400, borderBottom: t === 'Contract Analysis' ? '1.5px solid #059669' : 'none', paddingBottom: 2 }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, padding: 20, position: 'relative', overflow: 'hidden' }}>
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E5E7EB', padding: 20, marginBottom: 12 }}>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 15, color: '#111827', marginBottom: 5 }}>
            Contract #4891 — Ministry of Education, Colombia
          </div>
          <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 3 }}>1,000 laptops</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#DC2626', marginBottom: 12 }}>Submitted price: $1,500/unit</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {STEP_CONFIG.map((cfg, i) => (
              <AnimatePresence key={i}>
                {step > i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{ padding: '10px 13px', background: cfg.bg, borderRadius: 9, overflow: 'hidden' }}
                  >
                    <div style={{ fontSize: 12, color: cfg.color, fontWeight: 600 }}>{cfg.header}</div>
                    <AnimatePresence>
                      {!contracted[i] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <cfg.Detail />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {showModal && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute', inset: 10,
                background: 'rgba(255,255,255,0.97)',
                backdropFilter: 'blur(12px)',
                borderRadius: 16, border: '1px solid #E5E7EB',
                boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
                padding: 26, display: 'flex', flexDirection: 'column', gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 15, fontWeight: 700, flexShrink: 0 }}>✓</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 17, color: '#059669' }}>OPTIMIZATION COMPLETE</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 5 }}>Contract: 1,000 laptops</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <span style={{ fontSize: 12, color: '#6B7280' }}>Optimal price:</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 24, color: '#059669' }}>$487 /unit</span>
                </div>
              </div>
              <div style={{ padding: '18px', background: 'rgba(5,150,105,0.06)', border: '2.5px solid #059669', borderRadius: 14 }}>
                <div style={{ fontSize: 10, color: '#059669', fontWeight: 700, letterSpacing: 1.5, marginBottom: 9 }}>🏷 RECOMMENDATION</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 18, color: '#111827', marginBottom: 9 }}>
                  Buy in 6 days — Black Friday pricing
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 30, color: '#059669', marginBottom: 7 }}>
                  Projected savings: $1,013,000
                </div>
                <div style={{ fontSize: 12, color: '#6B7280' }}>⏰ Window closes in 6d 14h</div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button style={{ flex: 1, padding: '11px 0', background: '#059669', color: 'white', border: 'none', borderRadius: 10, fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, cursor: 'default' }}>
                  Accept recommendation
                </button>
                <button style={{ padding: '11px 16px', background: '#F9FAFB', color: '#6B7280', border: '1px solid #E5E7EB', borderRadius: 10, fontFamily: 'Inter, sans-serif', fontSize: 13, cursor: 'default' }}>
                  View full report
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ─── MacBook frame ─────────────────────────────────────────────────────────────

function MacBook({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{
        width: 860, height: 540,
        background: 'linear-gradient(160deg, #d8d8d8, #aaa)',
        borderRadius: '16px 16px 0 0',
        padding: '18px 18px 10px',
        boxShadow: '0 0 0 1.5px rgba(255,255,255,0.2), 0 30px 70px rgba(0,0,0,0.22)',
        position: 'relative',
      }}>
        <div style={{ position: 'absolute', top: 7, left: '50%', transform: 'translateX(-50%)', width: 8, height: 8, borderRadius: '50%', background: '#666' }} />
        <div style={{ width: '100%', height: '100%', background: '#fff', borderRadius: 8, overflow: 'hidden', border: '1px solid #ddd' }}>
          {children}
        </div>
      </div>
      <div style={{ width: 920, height: 22, background: 'linear-gradient(180deg, #c0c0c0, #a0a0a0)', borderRadius: '0 0 8px 8px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
        <div style={{ margin: '0 auto', marginTop: 8, width: 72, height: 5, background: '#999', borderRadius: 3 }} />
      </div>
      <div style={{ width: 920, height: 3, background: '#888', borderRadius: '0 0 3px 3px' }} />
    </div>
  )
}

// ─── Layout constants ─────────────────────────────────────────────────────────
// MacBook body: 860×540, centered at (960, 540)
// Body left: 960-430=530, right: 960+430=1390
// Body top: 540-(540+22+3)/2=540-282.5=257.5, bottom: 257.5+540=797.5
// Display center y: 257.5+270=527.5
//
// Agent circle centers (x, y). Path starts are offset to the edge of each node
// so the flow visually originates from the circle, not its center.

const AGENTS = [
  { key: 'auditor',   icon: '🛡️', label: 'Auditor',        color: '#3B82F6', x: 260,  y: 540 },
  { key: 'analyst',   icon: '📊', label: 'Market Analyst', color: '#8B5CF6', x: 1640, y: 210 },
  { key: 'optimizer', icon: '⚡', label: 'Optimizer',      color: '#F59E0B', x: 1640, y: 850 },
]

const AUDITOR_TARGET = { x: 530, y: 528 }
const ANALYST_TARGET = { x: 1390, y: 345 }
const OPTIMIZER_TARGET = { x: 1390, y: 720 }

const auditorStart = edgePoint(AGENTS[0].x, AGENTS[0].y, AUDITOR_TARGET.x, AUDITOR_TARGET.y)
const analystStart = edgePoint(AGENTS[1].x, AGENTS[1].y, ANALYST_TARGET.x, ANALYST_TARGET.y)
const optimizerStart = edgePoint(AGENTS[2].x, AGENTS[2].y, OPTIMIZER_TARGET.x, OPTIMIZER_TARGET.y)

const PATHS = [
  { id: 'auditor',   color: '#3B82F6', d: `M ${auditorStart.x} ${auditorStart.y} C 390 538, 455 532, ${AUDITOR_TARGET.x} ${AUDITOR_TARGET.y}` },
  { id: 'analyst',   color: '#8B5CF6', d: `M ${analystStart.x} ${analystStart.y} C 1540 210, 1500 285, ${ANALYST_TARGET.x} ${ANALYST_TARGET.y}` },
  { id: 'optimizer', color: '#F59E0B', d: `M ${optimizerStart.x} ${optimizerStart.y} C 1540 850, 1500 780, ${OPTIMIZER_TARGET.x} ${OPTIMIZER_TARGET.y}` },
]

export default function Screen2() {
  const [visible,    setVisible]    = useState({ auditor: false, analyst: false, optimizer: false })
  const [paths,      setPaths]      = useState({ auditor: false, analyst: false, optimizer: false })
  const [step,       setStep]       = useState(0)
  const [contracted, setContracted] = useState({ 0: false, 1: false, 2: false })
  const [showModal,  setShowModal]  = useState(false)

  useEffect(() => {
    const contract = (i) => setContracted(p => ({ ...p, [i]: true }))

    const T = [
      // Auditor: step 1 expands (file list visible ~1.6s)
      [400,  () => { setVisible(v => ({ ...v, auditor:   true })); setPaths(p => ({ ...p, auditor:   true })); setStep(1) }],
      [2000, () => contract(0)],
      // Analyst: step 2 expands (market results visible ~1.7s)
      [2200, () => { setVisible(v => ({ ...v, analyst:   true })); setPaths(p => ({ ...p, analyst:   true })); setStep(2) }],
      [3900, () => contract(1)],
      // Optimizer: step 3 expands (optimal window visible ~1.8s)
      [4100, () => { setVisible(v => ({ ...v, optimizer: true })); setPaths(p => ({ ...p, optimizer: true })); setStep(3) }],
      [5900, () => contract(2)],
      // Modal
      [6300, () => setShowModal(true)],
    ]
    const ids = T.map(([ms, fn]) => setTimeout(fn, ms))
    return () => ids.forEach(clearTimeout)
  }, [])

  return (
    <ScaleToFit bg="#F1F5F9">
      <div style={{ width: 1920, height: 1080, position: 'relative', background: 'linear-gradient(135deg, #F0F4FF 0%, #F8FAFC 50%, #F0FDF4 100%)', overflow: 'hidden' }}>

        {/* Dot grid */}
        <svg style={{ position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none' }} width={1920} height={1080}>
          <defs>
            <pattern id="dots" width={32} height={32} patternUnits="userSpaceOnUse">
              <circle cx={16} cy={16} r={1} fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        {/* Radial glow */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 1100, height: 800, background: 'radial-gradient(ellipse, rgba(5,150,105,0.06) 0%, transparent 65%)', pointerEvents: 'none' }} />

        {/* Particle paths */}
        {PATHS.map(p => (
          <ParticlePath key={p.id} id={p.id} d={p.d} color={p.color} visible={paths[p.id]} />
        ))}

        {/* MacBook */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 10 }}>
          <MacBook>
            <AppScreen step={step} contracted={contracted} showModal={showModal} />
          </MacBook>
        </div>

        {/* Agent nodes — each circle center exactly at (x, y) */}
        {AGENTS.map(a => (
          <AgentNode key={a.key} icon={a.icon} label={a.label} color={a.color} visible={visible[a.key]} x={a.x} y={a.y} />
        ))}

        <div style={{ position: 'absolute', bottom: 34, left: '50%', transform: 'translateX(-50%)', fontFamily: 'Space Grotesk, sans-serif', fontSize: 13, color: '#94A3B8', letterSpacing: 2, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          AI Agent Network · Contract Analysis
        </div>
      </div>
    </ScaleToFit>
  )
}
