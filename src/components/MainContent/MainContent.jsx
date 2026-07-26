import './MainContent.css'
import ContentSection from './ContentSection.jsx'

function MainContent({ sections }) {
  return (
    <main className="content" aria-label="Main content">
      {sections.map(({ id, label }) => (
        <ContentSection key={id} id={id} label={label} />
      ))}
    </main>
  )
}

export default MainContent
