import { useCallback, useEffect, useState } from 'react'
import HomePort from './components/HomePort.jsx'
import PlayerCard from './components/PlayerCard.jsx'
import { Work, Projects, Stack, About, Affiliations, Contact } from './components/Tabs.jsx'
import { ArrowLeft } from 'lucide-react'
import { FULL_NAME } from './data.js'

const TABS = {
  work: ['Work', Work],
  projects: ['Index', Projects],
  stack: ['Stack', Stack],
  about: ['Profile', About],
  affiliations: ['Affiliations', Affiliations],
  contact: ['Contact', Contact],
}

const readHash = () => {
  const id = window.location.hash.slice(1)
  return Object.hasOwn(TABS, id) ? id : null
}

const TEXTURE = Array.from({ length: 10 }, () => 'NEL ARISCON').join('  ✦  ')

/** Outlined name drifting along the empty sides of the centered tablet home page. */
const SideTexture = () => (
  <div className="side-texture" aria-hidden="true">
    {['left', 'right'].map((side) => (
      <div key={side} className={`side-texture__side side-texture__side--${side}`}>
        <div className="side-texture__field">
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} className="side-texture__row"><div><span>{TEXTURE}</span><span>{TEXTURE}</span></div></div>
          ))}
        </div>
      </div>
    ))}
  </div>
)

/**
 * The open tab lives in the URL hash, so links and the browser's back button work.
 * Desktop shows the home port and the tab side by side. At 1048px and below they are
 * separate pages: no hash = home port, a hash = that tab with a back bar (see atelier.css).
 */
export default function App() {
  const [hash, setHash] = useState(readHash)

  useEffect(() => {
    const onHash = () => setHash(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // a newly opened tab starts at its top
  useEffect(() => { window.scrollTo(0, 0) }, [hash])

  const goHome = useCallback((e) => {
    e.preventDefault()
    window.history.pushState(null, '', window.location.pathname + window.location.search)
    setHash(null)
  }, [])

  const tab = hash ?? 'work'
  const [title, Tab] = TABS[tab]

  return (
    <div className="shell" data-mode={hash ? 'content' : 'home'}>
      <SideTexture />
      <HomePort tab={tab} />
      <main className="center">
        <PlayerCard />
        <div className="tab-nav">
          <a className="tab-nav__back" href="./" onClick={goHome}>
            <span><ArrowLeft size={14} strokeWidth={3} aria-hidden="true" />Back</span>
          </a>
          <span className="tab-nav__tag">{title}</span>
          <img src="/images/profile/profile.webp" alt={FULL_NAME} />
        </div>
        {/* keyed so a new tab starts scrolled to its top and replays its entrance */}
        <div className="tab-panel" key={tab} tabIndex={-1}><Tab /></div>
      </main>
    </div>
  )
}
