import { useEffect, useRef, useState } from 'react'
import { DIALOGUE, FULL_NAME } from '../data.js'

const TYPE_SPEED_MS = 28
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// a hop with a little squash and stretch, on top of the idle float
const HOP = [
  { transform: 'translateY(0) scale(1, 1)' },
  { transform: 'translateY(0) scale(1.03, 0.94)', offset: 0.2 },
  { transform: 'translateY(-14px) scale(0.98, 1.04)', offset: 0.5 },
  { transform: 'translateY(0) scale(1.02, 0.96)', offset: 0.8 },
  { transform: 'translateY(0) scale(1, 1)' },
]

/** The portrait as a visual-novel stage: each click moves to the next line. */
export default function Stage() {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const art = useRef(null)
  const line = DIALOGUE[index]
  const done = typed >= line.length

  useEffect(() => {
    if (reducedMotion()) {
      setTyped(line.length)
      return
    }
    setTyped(0)
    const id = setInterval(() => setTyped((n) => {
      if (n >= line.length) clearInterval(id)
      return Math.min(n + 1, line.length)
    }), TYPE_SPEED_MS)
    return () => clearInterval(id)
  }, [line])

  const talk = () => {
    if (!reducedMotion()) art.current?.animate(HOP, { duration: 480, easing: 'ease-out' })
    if (done) setIndex((i) => (i + 1) % DIALOGUE.length)
    else setTyped(line.length)
  }

  return (
    <div className="stage">
      <div className="stage__name" aria-hidden="true"><span>Nel</span><span>Xedrik</span><span>Ariscon</span></div>
      <img ref={art} className="stage__art" src="/images/profile/portrait.webp" alt={`Portrait of ${FULL_NAME}`} draggable={false} />
      <div className="dialogue">
        <span className="dialogue__tag">Nel</span>
        <p aria-hidden="true">{line.slice(0, typed)}{done && <span className="dialogue__caret">▼</span>}</p>
        <p className="sr-only" aria-live="polite">{line}</p>
      </div>
      <button type="button" className="stage__hit" onClick={talk} aria-label="Next line" />
    </div>
  )
}
