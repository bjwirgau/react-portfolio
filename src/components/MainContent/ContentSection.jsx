import './ContentSection.css'

function ContentSection({ id, label }) {
  return (
    <section id={id} className={`content-section content-section--${id}`}>
      <div className="content-section__inner">
        <h2>{label}</h2>
        <p>Content for the {label.toLowerCase()} section goes here.</p>
      </div>
    </section>
  )
}

export default ContentSection
