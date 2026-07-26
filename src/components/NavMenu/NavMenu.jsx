import './NavMenu.css'

function NavMenu({ sections, activeSection }) {
  return (
    <nav className="site-nav" aria-label="Section navigation">
      <ul className="site-nav__list">
        {sections.map(({ id, label }) => {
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
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default NavMenu
