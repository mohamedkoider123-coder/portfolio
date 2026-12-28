export default function SectionHead({ eyebrow, title, sub, id }) {
  return (
    <header className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </header>
  )
}
