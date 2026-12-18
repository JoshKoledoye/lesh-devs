
import { useEffect, useRef, useState } from 'react'

export default function MinecraftSteveWidget() {
  const ref = useRef(null)
  const [look, setLook] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) / 140
      const dy = (e.clientY - (r.top + r.height / 2)) / 140
      setLook({
        x: Math.max(-1, Math.min(1, dx)),
        y: Math.max(-1, Math.min(1, dy)),
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const px = Math.round(look.x * 3)
  const py = Math.round(look.y * 2)

  return (
    <div ref={ref} className="mc-pair" aria-hidden="true">
      {/* Grass Block */}
      <svg viewBox="0 0 32 32" className="mc-box">
        <rect width="32" height="32" fill="#6b4423" />
        <rect width="32" height="11" fill="#5cb85c" />
        <path fill="#5cb85c" d="M4 11h5v5H4zm16 0h6v4h-6z" />
      </svg>

      {/* Steve Head (pointer-tracking eyes) */}
      <svg
        viewBox="0 0 32 32"
        className="mc-box mc-steve"
        style={{ transform: `rotateY(${look.x * 12}deg) rotateX(${-look.y * 10}deg)` }}
      >
        <rect width="32" height="32" fill="#c6865c" />
        {/* Hair */}
        <path fill="#3b2314" d="M0 0h32v8H0zm0 8h5v6H0zm27 0h5v6h-5z" />
        {/* Eyes */}
        <g transform={`translate(${px}, ${py})`}>
          <rect x="6" y="13" width="6" height="4" fill="#fff" />
          <rect x="20" y="13" width="6" height="4" fill="#fff" />
          <rect x="8" y="13" width="4" height="4" fill="#3a2885" />
          <rect x="20" y="13" width="4" height="4" fill="#3a2885" />
        </g>
        {/* Nose & Mouth */}
        <rect x="13" y="17" width="6" height="4" fill="#9c6244" />
        <rect x="10" y="22" width="12" height="4" fill="#7d4a32" />
      </svg>
    </div>
  )
}
