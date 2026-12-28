import { about } from '../data/content'
import SectionHead from './SectionHead'

export default function About() {
  return (
    <section id="about" className="section section--about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead eyebrow={about.eyebrow} title={about.title} sub={about.sub} id="about-title" />
        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="facts">
            {about.facts.map((f) => (
              <div key={f.label} className="fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
