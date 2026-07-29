import './SkillGroup.css'

function SkillGroup({ title, skills }) {
  return (
    <section className="skill-group">
      <h3 className="skill-group__title">{title}</h3>

      <ul className="skill-group__list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

export default SkillGroup
