import { useCallback, useEffect, useRef, useState } from 'react'
import { certifications } from '../data/content'
import SectionHead from './SectionHead'
import { asset } from '../utils/asset'

export default function Certifications() {
  const [openIndex, setOpenIndex] = useState(null)
  const closeRef = useRef(null)
  const lastTrigger = useRef(null)

  const close = useCallback(() => {
    setOpenIndex(null)
    if (lastTrigger.current) lastTrigger.current.focus()
  }, [])

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openIndex, close])

  const active = openIndex === null ? null : certifications.items[openIndex]

  return (
    <section id="certifications" className="section" aria-labelledby="certs-title">
      <div className="container">
        <SectionHead
          eyebrow={certifications.eyebrow}
          title={certifications.title}
          sub={certifications.sub}
          id="certs-title"
        />
        <div className="cert-grid">
          {certifications.items.map((c, i) => (
            <article key={c.title} className="cert-card">
              <button
                type="button"
                className="cert-thumb"
                onClick={(e) => { lastTrigger.current = e.currentTarget; setOpenIndex(i) }}
                aria-label={`Open the ${c.title} certificate full size`}
              >
                <img src={asset(`img/${c.image}`)} alt={c.alt} loading="lazy" />
                <span className="cert-zoom"><i className="fa-solid fa-expand" aria-hidden="true" /> View</span>
              </button>
              <div className="cert-body">
                <div className="cert-meta">
                  <span className="pill">{c.badge}</span>
                  <span className="cert-issuer">{c.issuer}</span>
                </div>
                <h3>{c.title}</h3>
                <p className="exp-body">{c.body}</p>
                <div className="cert-foot">
                  {c.meta.map((m) => (
                    m.href
                      ? (
                        <a key={m.text} href={m.href} target="_blank" rel="noopener noreferrer">
                          {m.label} <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                        </a>
                      )
                      : <span key={m.text}>{m.text}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${active.title} certificate`} onClick={close}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button ref={closeRef} type="button" className="lightbox-close" onClick={close} aria-label="Close certificate">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
            <img src={asset(`img/${active.image}`)} alt={active.alt} />
          </div>
        </div>
      )}
    </section>
  )
}
