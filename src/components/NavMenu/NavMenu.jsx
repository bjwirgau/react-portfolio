import './NavMenu.css'

function NavMenu({ sections, activeSection }) {
  return (
    <nav className="site-nav" aria-label="Section navigation">
      <div className="site-nav__eyebrow" aria-hidden="true">
        <span>Explore</span>
        <span>{String(sections.length).padStart(2, '0')} sections</span>
      </div>

      <ul className="site-nav__list">
        {sections.map(({ id, label }, index) => {
          const isActive = activeSection === id

          return (
            <li key={id} className="site-nav__item">
              <a
                className={`site-nav__link site-nav__link--${id} ${
                  isActive ? 'site-nav__link--active' : ''
                }`}
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="site-nav__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="site-nav__label">{label}</span>
                <span className="site-nav__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default NavMenu
