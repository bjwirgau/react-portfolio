import './MainContent.css'
import ContentSection from './ContentSection.jsx'

function MainContent({ sections }) {
  return (
    <main className="content" aria-label="Main content">
      {sections.map(({ id, label }, index) => (
        <ContentSection
          key={id}
          id={id}
          label={label}
          index={index}
          total={sections.length}
        />
      ))}
    </main>
  )
}

export default MainContent
