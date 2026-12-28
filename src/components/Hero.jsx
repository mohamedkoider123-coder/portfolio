import { hero } from '../data/content'
import TechStrip from './TechStrip'

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-name">
            <span>{hero.name}</span>
          </h1>
          <p className="hero-role">{hero.role}</p>
          <p className="hero-lede">{hero.copy}</p>
          <div className="hero-actions">
            {hero.actions.map((a) => (
              <a key={a.href} className={`btn ${a.variant}`} href={a.href}>{a.label}</a>
            ))}
          </div>
          <ul className="hero-stats">
            <li><b>4</b><span>projects built</span></li>
            <li><b>2</b><span>certifications</span></li>
            <li><b>React 19</b><span>current stack</span></li>
          </ul>
        </div>

        <div className="hero-card" aria-label="Profile summary">
          <div className="hero-card-bar" aria-hidden="true">
            <i /><i /><i />
            <span>profile.js</span>
          </div>
          <pre className="code" aria-hidden="true">
{`const developer = {
  name: `}<span className="c-str">'Mohamed Khodeir'</span>{`,
  role: `}<span className="c-str">'React Front-End Developer'</span>{`,
  studying: `}<span className="c-str">'CS &amp; AI - 2nd year'</span>{`,
  stack: [`}<span className="c-str">'React 19'</span>{`, `}<span className="c-str">'Vite'</span>{`,
          `}<span className="c-str">'Router'</span>{`, `}<span className="c-str">'Context'</span>{`],
  building: [`}<span className="c-str">'private ERP'</span>{`, `}<span className="c-str">'FreshCart'</span>{`],
  open_to: `}<span className="c-key">'internships'</span>{`,
}`}
          </pre>
          <div className="hero-card-foot">
            <span className="dot-live" aria-hidden="true" />
            Building with React &amp; Vite
          </div>
        </div>
      </div>

      <TechStrip />
    </section>
  )
}
