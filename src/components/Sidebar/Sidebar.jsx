import './Sidebar.css'
import NavMenu from '../NavMenu/NavMenu.jsx'
import ProfileCard from '../ProfileCard/ProfileCard.jsx'

function Sidebar({ sections, activeSection }) {
  return (
    <aside className="sidebar">
      <ProfileCard />
      <NavMenu sections={sections} activeSection={activeSection} />
    </aside>
  )
}

export default Sidebar
