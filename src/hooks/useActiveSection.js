import { useEffect, useState } from 'react'

export function useActiveSection(sections) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const updateActiveSection = () => {
      const nextActiveSection =
        sections
          .map(({ id }) => document.getElementById(id))
          .filter(Boolean)
          .reduce((currentSection, sectionElement) => {
            const top = sectionElement.getBoundingClientRect().top
            return top <= 24 ? sectionElement.id : currentSection
          }, sections[0]?.id ?? '') ?? sections[0]?.id ?? ''

      setActiveSection(nextActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [sections])

  return activeSection
}
