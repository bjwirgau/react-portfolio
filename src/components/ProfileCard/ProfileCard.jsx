import './ProfileCard.css'

function ProfileCard() {
  return (
    <section className="profile-card" aria-label="Profile information">
      <div className="profile-card__avatar">BW</div>
      <div className="profile-card__text">
        <h1 className="profile-card__name">Brandon Wirgau</h1>
        <p className="profile-card__role">Full Stack Developer</p>
      </div>
    </section>
  )
}

export default ProfileCard
