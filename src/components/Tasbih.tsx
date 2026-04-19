import { useState, useCallback } from 'react'

const MAX = 99

const PHASES = [
  { upTo: 33, text: 'الحمد لله', color: '#00ff88', shadow: '#00ff88' },
  { upTo: 66, text: 'سبحان الله', color: '#00ccff', shadow: '#00ccff' },
  { upTo: 99, text: 'الله أكبر', color: '#ff9900', shadow: '#ff9900' },
]

function getPhase(count: number) {
  if (count === 0) return PHASES[0]
  for (const p of PHASES) {
    if (count <= p.upTo) return p
  }
  return PHASES[2]
}

export default function Tasbih() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  const tap = useCallback(() => {
    if (done) return
    setCount((c) => {
      const next = c + 1
      if (next >= MAX) setDone(true)
      return next
    })
  }, [done])

  const reset = useCallback(() => {
    setCount(0)
    setDone(false)
  }, [])

  const phase = getPhase(count)

  return (
    <div
      dir="rtl"
      style={{
        margin: 0,
        minHeight: '100vh',
        background: '#0b0b0b',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        userSelect: 'none',
      }}
      onClick={tap}
    >
      {/* Title */}
      <h1
        style={{
          textAlign: 'center',
          marginTop: 30,
          fontSize: 26,
          transition: 'color 0.4s',
          color: phase.color,
          textShadow: `0 0 20px ${phase.shadow}`,
        }}
      >
        {done ? '✅ اكتمل!' : phase.text}
      </h1>

      {/* Counter */}
      <div
        style={{
          fontSize: 18,
          marginTop: 8,
          opacity: 0.7,
          letterSpacing: 2,
        }}
      >
        {count} / {MAX}
      </div>

      {/* Bead line */}
      <div
        style={{
          position: 'relative',
          width: '90vw',
          height: 60,
          marginTop: 'calc(50vh - 120px)',
        }}
      >
        {/* Line */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            width: '100%',
            height: 4,
            background: 'rgba(255,255,255,0.2)',
            transform: 'translateY(-50%)',
          }}
        />

        {/* Beads */}
        {Array.from({ length: MAX }, (_, i) => {
          const active = i < count
          const x = (100 / (MAX - 1)) * i
          return (
            <div
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                border: `2px solid ${active ? phase.color : 'rgba(255,255,255,0.4)'}`,
                position: 'absolute',
                left: `${x}%`,
                top: '50%',
                transform: active
                  ? 'translate(-50%, -60%)'
                  : 'translate(-50%, -50%)',
                background: active ? phase.color : 'transparent',
                boxShadow: active ? `0 0 8px ${phase.shadow}` : 'none',
                transition: 'all 0.3s ease',
              }}
            />
          )
        })}
      </div>

      {/* Reset button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          reset()
        }}
        style={{
          marginTop: 60,
          padding: '10px 30px',
          background: 'transparent',
          border: '2px solid rgba(255,255,255,0.3)',
          color: 'white',
          borderRadius: 30,
          fontSize: 16,
          cursor: 'pointer',
          transition: 'border-color 0.3s',
        }}
        onMouseEnter={(e) =>
          ((e.target as HTMLButtonElement).style.borderColor = phase.color)
        }
        onMouseLeave={(e) =>
          ((e.target as HTMLButtonElement).style.borderColor =
            'rgba(255,255,255,0.3)')
        }
      >
        إعادة
      </button>

      <p style={{ opacity: 0.3, marginTop: 20, fontSize: 13 }}>
        اضغط في أي مكان للعد
      </p>
    </div>
  )
}
