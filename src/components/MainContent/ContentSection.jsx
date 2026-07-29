import './ContentSection.css'

function ContentSection({ id, label, index, total }) {
  const sectionNumber = String(index + 1).padStart(2, '0')
  const sectionTotal = String(total).padStart(2, '0')

  return (
    <section id={id} className={`content-section content-section--${id}`}>
      <div className="content-section__inner">
        <div className="content-section__meta" aria-hidden="true">
          <span className="content-section__meta-label">
            <span className="content-section__status-dot" />
            Section {sectionNumber}
          </span>
          <span>
            {sectionNumber} / {sectionTotal}
          </span>
        </div>

        <div className="content-section__body">
          <p className="content-section__eyebrow">Selected portfolio section</p>
          <h2 className="content-section__title">
            {label}
            <span aria-hidden="true">.</span>
          </h2>
          <p className="content-section__description">
            Content for the {label.toLowerCase()} section goes here.
          </p>
        </div>

        <div className="content-section__footer" aria-hidden="true">
          <span>Brandon Wirgau</span>
          <span>Full Stack Developer</span>
        </div>

        <span className="content-section__watermark" aria-hidden="true">
          {sectionNumber}
        </span>
      </div>
    </section>
  )
}

export default ContentSection
