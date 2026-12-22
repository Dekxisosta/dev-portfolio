import { useEffect, useState } from 'react'
import { Code, Mail, Github, Linkedin, Palette } from 'lucide-react'
import Stage from './Stage.jsx'
import { EMAIL, FULL_NAME, LINKS, STATS } from '../data.js'

const THEMES = [['azurlane', 'Azur Lane'], ['ishmael', 'Limbus Ishmael']]

const timeFormat = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Manila',
})

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="tile clock" title="My local time">
      <span className="clock__place">Philippines</span>
      <span className="clock__row"><time>{timeFormat.format(now)}</time><small>GMT +8</small></span>
    </div>
  )
}

const Primary = ({ id, tab, tone, icon: Icon, label, sub }) => (
  <a className={`btn-primary btn-primary--${tone}`} href={`#${id}`} aria-current={tab === id ? 'page' : undefined}>
    <Icon aria-hidden="true" />
    <span className="btn-primary__label">{label}</span>
    <span className="btn-primary__sub">{sub}</span>
  </a>
)

const Plate = ({ id, tab, label, sub }) => (
  <a className="plate" href={`#${id}`} aria-current={tab === id ? 'page' : undefined}>
    <b>{label}</b>
    <small>{sub}</small>
  </a>
)

const Folder = ({ href, icon: Icon, label, gold }) => (
  <a
    className={`folder${gold ? ' folder--gold' : ''}`}
    href={href}
    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
  >
    <Icon size={20} aria-hidden="true" />
    <span>{label}</span>
  </a>
)

export default function HomePort({ tab }) {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme'))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch (e) { /* storage unavailable */ }
  }, [theme])

  return (
    <header className="port">
      <div className="port__bar">
        <h1>{FULL_NAME}</h1>
        <span>Web developer &amp; designer</span>
      </div>

      <div className="port__row">
        <Plate id="stack" tab={tab} label="Arsenal" sub="tech stack" />
        <a className="tile mail" href={`mailto:${EMAIL}`}>
          <span className="mail__icon"><Mail size={16} aria-hidden="true" /></span>
          <span className="mail__body"><b>Email</b><small>{EMAIL}</small></span>
        </a>
        <Clock />
      </div>

      <Stage />

      <div className="port__menu">
        <nav aria-label="Site navigation">
          <div className="port__primary">
            <Primary id="work" tab={tab} tone="blue" icon={Code} label="Work" sub="selected" />
            <Primary id="contact" tab={tab} tone="gold" icon={Mail} label="Contact" sub="get in touch" />
          </div>
          <div className="port__plates">
            <Plate id="about" tab={tab} label="Profile" sub="introduction" />
            <Plate id="projects" tab={tab} label="Index" sub="all projects" />
            <Plate id="affiliations" tab={tab} label="Affiliations" sub="leadership" />
          </div>
        </nav>

        <div className="port__utility">
          <div className="themes" role="group" aria-label="Theme">
            {THEMES.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={theme === key} aria-label={label} title={label} onClick={() => setTheme(key)}>
                <span className={`swatch swatch--${key}`} />
              </button>
            ))}
          </div>
          <Folder href={LINKS.github} icon={Github} label="GitHub" />
          <Folder href={LINKS.linkedin} icon={Linkedin} label="LinkedIn" />
          <Folder href={`mailto:${EMAIL}`} icon={Mail} label="Email" />
          <Folder href={LINKS.site} icon={Palette} label="Atelier" gold />
        </div>

        <dl className="stats">
          {STATS.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </header>
  )
}
