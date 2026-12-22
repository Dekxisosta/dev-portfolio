import { useEffect, useState } from 'react'
import { WORK, COLLAB, SHOWCASE } from '../data.js'

const LEVEL = WORK.length + COLLAB.length + SHOWCASE.length
const SLIDE_MS = 5000

const GEAR_PATH = 'M84.6 44.5 L95.8 45.7 L95.8 54.3 L84.6 55.5 L78.3 70.6 L85.4 79.3 L79.3 85.4 L70.6 78.3 L55.5 84.6 L54.3 95.8 L45.7 95.8 L44.5 84.6 L29.4 78.3 L20.7 85.4 L14.6 79.3 L21.7 70.6 L15.4 55.5 L4.2 54.3 L4.2 45.7 L15.4 44.5 L21.7 29.4 L14.6 20.7 L20.7 14.6 L29.4 21.7 L44.5 15.4 L45.7 4.2 L54.3 4.2 L55.5 15.4 L70.6 21.7 L79.3 14.6 L85.4 20.7 L78.3 29.4 Z M50 36 A14 14 0 1 0 50 64 A14 14 0 1 0 50 36 Z'

/** Desktop header: status card, gear, and a banner that rotates through the showcase sites. */
export default function PlayerCard() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setSlide((i) => (i + 1) % SHOWCASE.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [paused])

  const current = SHOWCASE[slide]

  return (
    <div className="status-row">
      <div className="status-row__glass" aria-hidden="true"><i /><i /><i /></div>

      <div className="status">
        <div className="status__frame"><img src="/images/profile/profile.webp" alt="" draggable={false} /></div>
        <div className="status__main">
          <div className="status__title-wrap">
            <span className="status__title" lang="ja" role="img" aria-label="Dekxi" data-text="デキシ">デキシ</span>
          </div>
          <span className="status__tag">Status</span>
          <span className="status__lv" title="Level = number of projects"><small>LV.</small>{LEVEL}</span>
        </div>
      </div>

      <div className="gear-slot" aria-hidden="true">
        <span className="gear">
          <svg viewBox="0 0 100 100">
            <defs>
              <linearGradient id="gear-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f6f8fb" /><stop offset="0.35" stopColor="#a7adb8" />
                <stop offset="0.55" stopColor="#e9ecf1" /><stop offset="1" stopColor="#6d7380" />
              </linearGradient>
            </defs>
            <path d={GEAR_PATH} fill="url(#gear-metal)" fillRule="evenodd" stroke="#3a3845" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <a
        className="banner"
        href={current.live}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${current.name}, live site`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {SHOWCASE.map((s, i) => (
          <img key={s.no} className={i === slide ? 'is-active' : ''} src={`/images/work/${s.img}.jpg`} alt="" draggable={false} />
        ))}
        <span className="banner__dots">{SHOWCASE.map((s, i) => <i key={s.no} className={i === slide ? 'is-active' : ''} />)}</span>
      </a>
    </div>
  )
}
