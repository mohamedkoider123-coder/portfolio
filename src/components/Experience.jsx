import { experience } from '../data/content'
import SectionHead from './SectionHead'
import { asset } from '../utils/asset'

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead eyebrow={experience.eyebrow} title={experience.title} sub={experience.sub} id="experience-title" />
        <div className="exp-list">
          {experience.items.map((item) => (
            <article key={item.role} className="exp-card">
              <div className={`exp-logo${item.logo ? '' : ' exp-logo--mono'}${item.brand ? ' exp-logo--brand' : ''}`}>
                {item.logo
                  ? <img src={asset(`img/${item.logo}`)} alt={item.alt} loading="lazy" width="72" height="72" />
                  : <span aria-hidden="true">{item.ghost}</span>}
              </div>
              <div className="exp-main">
                <p className="exp-tag">{item.tag}</p>
                <h3>{item.role}</h3>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
