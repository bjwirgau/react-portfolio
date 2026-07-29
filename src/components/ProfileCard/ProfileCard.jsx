import './ProfileCard.css'

function ProfileCard() {
  return (
    <section className="profile-card" aria-label="Profile information">
      <div className="profile-card__eyebrow" aria-hidden="true">
        <span className="profile-card__status-dot" />
        <span>Portfolio / 2026</span>
      </div>

      <div className="profile-card__identity">
        <h1 className="profile-card__name">
          <span>Brandon</span>
          <span>Wirgau</span>
        </h1>
        <p className="profile-card__role">Full Stack Developer</p>
      </div>

      <p className="profile-card__statement">
        <span aria-hidden="true">↳</span>
        <span>Building thoughtful digital experiences from front to back.</span>
      </p>
    </section>
  )
}

export default ProfileCard
