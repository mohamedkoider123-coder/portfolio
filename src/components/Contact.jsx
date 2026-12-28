import { contact } from '../data/content'
import SectionHead from './SectionHead'

export default function Contact() {
  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead eyebrow={contact.eyebrow} title={contact.title} sub={contact.sub} id="contact-title" />
        <div className="contact-grid">
          {contact.items.map((item) => (
            <a
              key={item.label}
              className="contact-card"
              href={item.href}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="contact-icon"><i className={item.icon} aria-hidden="true" /></span>
              <span className="contact-text">
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </span>
              <i className="fa-solid fa-arrow-right contact-arrow" aria-hidden="true" />
              {item.external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
