import Logo from './Logo'

export default function Navbar({ activeTab }) {
  const tabs = ['Global Monitor', 'Contract Analysis', 'Reports', 'Anonymous Tip']

  return (
    <nav style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 48px',
      height: 72,
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid #E5E7EB',
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Logo scale={0.2} />
      </div>

      <div style={{ display: 'flex', gap: 40 }}>
        {tabs.map(tab => (
          <span
            key={tab}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: activeTab === tab ? 600 : 400,
              fontSize: 16,
              color: activeTab === tab ? '#059669' : '#6B7280',
              cursor: 'default',
              paddingBottom: 4,
              borderBottom: activeTab === tab ? '2px solid #059669' : '2px solid transparent',
              transition: 'all 0.3s',
            }}
          >
            {tab}
          </span>
        ))}
      </div>
    </nav>
  )
}
