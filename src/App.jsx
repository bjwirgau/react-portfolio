import PageLayout from './components/PageLayout/PageLayout.jsx'
import Sidebar from './components/Sidebar/Sidebar.jsx'
import MainContent from './components/MainContent/MainContent.jsx'
import { useActiveSection } from './hooks/useActiveSection.js'
import { sections } from './data/siteSections.js'

function App() {
  const activeSection = useActiveSection(sections)

  return (
    <PageLayout
      sidebar={<Sidebar sections={sections} activeSection={activeSection} />}
      content={<MainContent sections={sections} />}
    />
  )
}

export default App
