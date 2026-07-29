import './Project.css'

function Project({
  title,
  technologies = [],
  startDate,
  endDate,
  featured = false,
  children,
}) {
  const dateRange = [startDate, endDate].filter(Boolean).join(' — ')

  return (
    <article className={`project ${featured ? 'project--featured' : ''}`}>
      <header className="project__header">
        <div className="project__heading">
          <h3 className="project__title">{title}</h3>
          {featured && <span className="project__badge">Key project</span>}
        </div>
        {dateRange && <p className="project__dates">{dateRange}</p>}
      </header>

      {technologies.length > 0 && (
        <ul className="project__technologies" aria-label="Technologies">
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      )}

      {children && <div className="project__content">{children}</div>}
    </article>
  )
}

export default Project
