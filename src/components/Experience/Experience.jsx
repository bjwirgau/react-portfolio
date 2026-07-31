import './Experience.css'

function Experience({
  title,
  company,
  employmentType,
  location,
  startDate,
  endDate,
  children,
}) {
  const dateRange = [startDate, endDate].filter(Boolean).join(' — ')

  return (
    <article className="experience">
      <header className="experience__header">
        <div className="experience__position">
          <h3 className="experience__title">{title}</h3>
          <p className="experience__company">
            {company}
            {employmentType && (
              <span className="experience__employment-type">
                {employmentType}
              </span>
            )}
          </p>
        </div>

        {(dateRange || location) && (
          <div className="experience__meta">
            {dateRange && <span>{dateRange}</span>}
            {location && <span>{location}</span>}
          </div>
        )}
      </header>

      <div className="experience__content">{children}</div>
    </article>
  )
}

export default Experience
