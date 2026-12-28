import { projects, projectMedia } from '../data/content'
import SectionHead from './SectionHead'
import { asset } from '../utils/asset'

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead eyebrow={projects.eyebrow} title={projects.title} sub={projects.sub} id="projects-title" />
        <div className="project-grid">
          {projects.items.map((p, i) => {
            const media = projectMedia[p.name]
            return (
              <article key={p.name} className="project">
                <div className="project-media">
                  <img
                    src={asset(`img/${media.src}`)}
                    alt={media.alt}
                    loading="lazy"
                    width="1200"
                    height="750"
                  />
                  <span className="project-badge">{p.badge}</span>
                  <span className="project-note">{media.note}</span>
                </div>
                <div className="project-body">
                  <div className="project-top">
                    <span className="index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <p className="project-state">{p.state}</p>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="project-kicker">{p.kicker}</p>
                  <p className="project-copy">{p.copy}</p>
                  <ul className="project-points">
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <ul className="chips chips--sm">
                    {p.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                  {p.links && (
                    <div className="project-links">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label} <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
