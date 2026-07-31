import './Education.css'

function Education({
  degree,
  institution,
  location,
  startDate,
  endDate,
  children,
}) {
  const dateRange = [startDate, endDate].filter(Boolean).join(' — ')

  return (
    <article className="education">
      <header className="education__header">
        <div>
          <h3 className="education__degree">{degree}</h3>
          <p className="education__institution">{institution}</p>
        </div>

        {(dateRange || location) && (
          <div className="education__meta">
            {dateRange && <span>{dateRange}</span>}
            {location && <span>{location}</span>}
          </div>
        )}
      </header>

      {children && <div className="education__content">{children}</div>}
    </article>
  )
}

export default Education
