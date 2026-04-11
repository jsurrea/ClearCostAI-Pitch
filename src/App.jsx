import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Screen1 from './screens/Screen1'
import Screen2 from './screens/Screen2'
import Screen3 from './screens/Screen3'

function HomeMenu() {
  const links = [
    { to: 'screen1', label: 'Open Screen 1' },
    { to: 'screen2', label: 'Open Screen 2' },
    { to: 'screen3', label: 'Open Screen 3' },
  ]

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top, #1f2937 0%, #0f172a 55%, #020617 100%)',
      padding: 24,
      fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{
        width: 'min(560px, 100%)',
        borderRadius: 18,
        border: '1px solid rgba(255,255,255,0.16)',
        background: 'rgba(15,23,42,0.72)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
        padding: 28,
      }}>
        <h1 style={{ color: '#F8FAFC', fontSize: 30, marginBottom: 8 }}>ClearCost AI Demo</h1>
        <p style={{ color: '#94A3B8', marginBottom: 20 }}>Choose a screen to preview:</p>
        <div style={{ display: 'grid', gap: 10 }}>
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={{
                color: '#E2E8F0',
                textDecoration: 'none',
                padding: '12px 14px',
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.16)',
                background: 'rgba(30,41,59,0.8)',
                fontWeight: 600,
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeMenu />} />
      <Route path="screen1" element={<Screen1 />} />
      <Route path="screen2" element={<Screen2 />} />
      <Route path="screen3" element={<Screen3 />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
