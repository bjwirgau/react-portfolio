import './Project.css'

function Project({
  title,
  technologies = [],
  startDate,
  endDate,
  featured = false,
  githubUrl,
  children,
}) {
  const dateRange = [startDate, endDate].filter(Boolean).join(' — ')

  return (
    <article className={`project ${featured ? 'project--featured' : ''}`}>
      <header className="project__header">
        <div className="project__heading">
          <h3 className="project__title">{title}</h3>
          {featured && <span className="project__badge">Key project</span>}
          {githubUrl && (
            <a
              className="project__github-link"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${title} on GitHub (opens in a new tab)`}
            >
              <svg
                className="project__github-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.586 2 12.244c0 4.527 2.865 8.366 6.839 9.72.5.094.682-.222.682-.493 0-.244-.009-.888-.014-1.744-2.782.619-3.369-1.374-3.369-1.374-.455-1.184-1.11-1.499-1.11-1.499-.908-.636.069-.623.069-.623 1.004.072 1.532 1.057 1.532 1.057.892 1.565 2.341 1.113 2.91.851.091-.662.349-1.113.635-1.369-2.221-.259-4.556-1.138-4.556-5.063 0-1.118.39-2.032 1.029-2.749-.103-.259-.446-1.301.098-2.709 0 0 .84-.276 2.75 1.05A9.4 9.4 0 0 1 12 6.983a9.4 9.4 0 0 1 2.504.346c1.909-1.326 2.748-1.05 2.748-1.05.546 1.408.202 2.45.1 2.709.64.717 1.027 1.631 1.027 2.749 0 3.935-2.339 4.8-4.567 5.053.359.316.679.941.679 1.897 0 1.369-.012 2.471-.012 2.807 0 .273.18.592.688.492C19.138 20.627 22 16.79 22 12.244 22 6.586 17.523 2 12 2Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          )}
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
