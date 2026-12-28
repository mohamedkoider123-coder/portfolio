import { education } from '../data/content'
import SectionHead from './SectionHead'

export default function Education() {
  return (
    <section id="timeline" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHead eyebrow={education.eyebrow} title={education.title} sub={education.sub} id="education-title" />
        <ol className="timeline">
          {education.items.map((item) => (
            <li key={item.title} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true">
                <i className={item.icon} />
              </span>
              <div className="timeline-card">
                <p className="exp-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p className="exp-body">{item.body}</p>
                <dl className="specs">
                  {item.specs.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
