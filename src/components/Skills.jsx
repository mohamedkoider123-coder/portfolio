import { skills } from '../data/content'
import SectionHead from './SectionHead'

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead eyebrow={skills.eyebrow} title={skills.title} sub={skills.sub} id="skills-title" />
        <div className="skill-grid">
          {skills.groups.map((group, i) => (
            <article key={group.title} className="skill-card">
              <div className="skill-card-head">
                <span className="index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{group.title}</h3>
              </div>
              <ul className="chips">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
