import { WORK, COLLAB, AFFILIATIONS, INTERESTS, STACK, LINKS, SHOWCASE, BACKGROUND, EMAIL } from '../data.js'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

const Head = ({ title, children }) => (
  <div className="head">
    <h2>{title}</h2>
    <p>{children}</p>
  </div>
)

const Block = ({ title, children }) => (
  <section className="block">
    <h3>{title}</h3>
    {children}
  </section>
)

const Tags = ({ items }) => <div className="tags">{items.map((x) => <span key={x}>{x}</span>)}</div>

const Ledger = ({ items }) => (
  <ul className="ledger">
    {items.map(([title, detail], i) => <li key={i}><b>{title}</b><span>{detail}</span></li>)}
  </ul>
)

export function Work() {
  return (
    <>
      <Head title="Selected Work">
        Four showcase websites designed and built as concept projects for local-business categories — each open source on GitHub.
      </Head>
      <div className="cards cards--wide">
        {SHOWCASE.map((s) => (
          <article className="card" key={s.no}>
            <a className="card__cover" href={s.live} {...ext}>
              <img src={`/images/work/${s.img}.jpg`} alt={`${s.name} website screenshot`} width="1000" height="488" />
            </a>
            <div className="card__head"><h3>{s.name}</h3><span className="card__type">{s.label}</span></div>
            <p>{s.blurb}</p>
            <Tags items={s.tags} />
            <div className="card__links">
              <a href={s.gh} {...ext}>repo →</a>
              <a className="is-live" href={s.live} {...ext}>live →</a>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

export function Projects() {
  return (
    <>
      <Head title="The Index">Team products, community sites and personal builds.</Head>
      <div className="cards">
        {[...WORK, ...COLLAB].map((x) => (
          <article className="card" key={x.n}>
            <div className="card__head"><h3>{x.n}</h3><span className="card__type">{x.t}</span></div>
            <p>{x.role}</p>
            <Tags items={x.stack.split(', ')} />
            <div className="card__meta">
              {x.st.map(([Icon, label]) => <span key={label}><Icon size={12} aria-hidden="true" />{label}</span>)}
            </div>
            {x.url && <div className="card__links"><a className="is-live" href={x.url} {...ext}>live →</a></div>}
          </article>
        ))}
      </div>
    </>
  )
}

// logos too dark for the tiles as drawn
const ICON_FIX = { nextjs: 'is-inverted', vercel: 'is-inverted', mysql: 'is-lifted' }

export function Stack() {
  return (
    <>
      <Head title="The Arsenal">Full-stack web, with roots in game development and design tooling.</Head>
      {STACK.map(([group, items]) => (
        <Block key={group} title={group}>
          <ul className="stack">
            {items.map(([name, icon]) => (
              <li key={name}>
                {icon
                  ? <img src={`/images/stack/${icon}.svg`} alt="" className={ICON_FIX[icon]} />
                  : <i aria-hidden="true">{name[0]}</i>}
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </Block>
      ))}
    </>
  )
}

export function About() {
  return (
    <>
      <Head title="Profile">BS Computer Science · University of Cabuyao</Head>
      <div className="prose">
        <p>I’m a third-year BS Computer Science student at the University of Cabuyao, based in the Philippines. I build web apps, bots and the occasional game, and I’m comfortable leading a small team from planning through deployment.</p>
        <p>Open to freelance web development, art and collaborations. Replies can be slower during school weeks, but I answer everything.</p>
      </div>
      <Block title="Short background"><Ledger items={BACKGROUND} /></Block>
      <Block title="Current interests">
        <div className="pills">{INTERESTS.map((x) => <span key={x}>#{x}</span>)}</div>
      </Block>
    </>
  )
}

export function Affiliations() {
  return (
    <>
      <Head title="Affiliations">Leadership roles and the groups I build with.</Head>
      <Ledger items={AFFILIATIONS.map(([role, org]) => [role, org || 'Freelance'])} />
    </>
  )
}

export function Contact() {
  const formId = import.meta.env.VITE_FORMSPREE_FORM_ID || 'YOUR_FORM_ID'
  return (
    <>
      <Head title="Contact">Have a website, a bot or a team project in mind? Send a message and I’ll get back to you.</Head>
      <Block title="Reach out">
        <div className="reach">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={LINKS.github} {...ext}>GitHub</a>
          <a href={LINKS.linkedin} {...ext}>LinkedIn</a>
        </div>
      </Block>
      <Block title="Send a message">
        <form className="form" action={`https://formspree.io/f/${formId}`} method="POST">
          <label>Your name<input type="text" name="name" autoComplete="name" required /></label>
          <label>Your email<input type="email" name="email" autoComplete="email" required /></label>
          <label className="form__wide">Your message<textarea name="message" rows="7" required /></label>
          <button type="submit" className="btn-primary btn-primary--gold">
            <span className="btn-primary__label">Send</span>
            <span className="btn-primary__sub">message</span>
          </button>
        </form>
      </Block>
    </>
  )
}
