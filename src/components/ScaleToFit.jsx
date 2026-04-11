import { useEffect, useState } from 'react'

const DESIGN_W = 1920
const DESIGN_H = 1080

export default function ScaleToFit({ children, bg = '#000' }) {
  const [transform, setTransform] = useState({ scale: 1, tx: 0, ty: 0, safeX: 0 })

  useEffect(() => {
    const update = () => {
      const scale = window.innerHeight / DESIGN_H
      const tx = (window.innerWidth - DESIGN_W * scale) / 2
      const ty = (window.innerHeight - DESIGN_H * scale) / 2
      const safeX = Math.max(0, -tx / scale)
      setTransform({ scale, tx, ty, safeX })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: bg, position: 'relative' }}>
      <div style={{
        width: DESIGN_W,
        height: DESIGN_H,
        position: 'absolute',
        top: 0,
        left: 0,
        transform: `translate(${transform.tx}px, ${transform.ty}px) scale(${transform.scale})`,
        transformOrigin: 'top left',
        '--safe-x': `${transform.safeX}px`,
      }}>
        {children}
      </div>
    </div>
  )
}
